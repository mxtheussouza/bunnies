// @vitest-environment node
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { createServer, type Server } from "node:https";
import type { RequestListener } from "node:http";
import type { AddressInfo } from "node:net";
import { once } from "node:events";
import {
  createTlsFixture,
  type TlsFixture,
} from "../../../tools/testing/tls-fixture.cjs";
import {
  readManagement,
  parseManagementBody,
  ManagementFailure,
} from "./httpsRead";
let fixture: TlsFixture;
const servers: Server[] = [];
beforeAll(async () => {
  fixture = await createTlsFixture();
}, 20000);
afterAll(async () => {
  for (const s of servers) {
    s.closeAllConnections();
    await new Promise<void>(r => s.close(() => r()));
  }
  await fixture.cleanup();
});
async function server(handler: RequestListener, cert?: string) {
  const s = createServer(
    { key: fixture.key, cert: cert ?? fixture.cert },
    handler,
  );
  servers.push(s);
  s.listen(0, "127.0.0.1");
  await once(s, "listening");
  return {
    httpsUrl: `https://127.0.0.1:${(s.address() as AddressInfo).port}`,
    username: "synthetic",
    password: "SYNTHETIC-ADMIN-ONLY",
    trust: { mode: "custom" as const, pem: fixture.ca },
  };
}
const query = { kind: "vhosts" as const, vhost: "/" };
const signal = () => new AbortController().signal;
describe("bounded management reads", () => {
  it("preserves exact names, strips extensions, accepts 200 and refuses 201 without truncation", () => {
    const names = [
      "/",
      ".",
      "..",
      "área pedidos",
      "literal%2F",
      "equipe/pedidos",
      ...Array.from({ length: 194 }, (_, i) => String(i)),
    ];
    const result = parseManagementBody(
      names.map(name => ({ name, password: "synthetic extra" })),
      query,
    );
    expect(result).toEqual({
      kind: "vhosts",
      names,
      currentVhost: "/",
      currentVisible: true,
    });
    expect(() =>
      parseManagementBody(
        [...names, "extra"].map(name => ({ name })),
        query,
      ),
    ).toThrowError(new ManagementFailure("LIMIT"));
    expect(parseManagementBody([], query)).toMatchObject({
      names: [],
      currentVisible: false,
    });
  });
  it("rejects incompatible shapes, duplicate names, invalid UTF-8 names and excess depth", () => {
    for (const value of [
      { items: [] },
      [{ name: "same" }, { name: "same" }],
      [{ name: "" }],
      [{ name: "\ud800" }],
      [{ name: "x\u0000" }],
      [{ name: "é".repeat(128) }],
      [{ name: "/", deep: JSON.parse("[".repeat(17) + "0" + "]".repeat(17)) }],
    ])
      expect(() => parseManagementBody(value, query)).toThrowError(
        new ManagementFailure("RESPONSE"),
      );
  });
  it("distinguishes unknown and outside-reference versions without inferring capabilities", () => {
    expect(parseManagementBody({}, { kind: "broker" })).toEqual({
      kind: "broker",
      matrix: "unknown",
    });
    for (const version of ["4.3.6", "4.4.0", "5.0.0", "4.4.0-rc.1"])
      expect(
        parseManagementBody({ rabbitmq_version: version }, { kind: "broker" }),
      ).toMatchObject({
        matrix:
          version === "4.3.6" || version === "4.4.0" ? "reference" : "outside",
      });
    expect(() =>
      parseManagementBody({ rabbitmq_version: 44 }, { kind: "broker" }),
    ).toThrow();
  });
  it.each([
    [401, "AUTH"],
    [403, "DENIED"],
    [404, "NOT_FOUND"],
    [429, "RATE_LIMIT"],
    [500, "SERVER"],
    [302, "REDIRECT"],
  ])("maps status %s without retry or response echo", async (status, code) => {
    let calls = 0;
    const input = await server((_req, res) => {
      calls++;
      res.writeHead(status as number, {
        "Content-Type": "application/json",
        Location: "https://unreachable.invalid",
      });
      res.end('{"reason":"SYNTHETIC-UNTRUSTED"}');
    });
    await expect(readManagement(input, query, signal())).rejects.toMatchObject({
      code,
      message: code,
    });
    expect(calls).toBe(1);
  });
  it("recognizes tag denial under 401, sends only the fixed allowlist and validates TLS", async () => {
    const paths: string[] = [];
    const input = await server((req, res) => {
      paths.push(req.url!);
      res.writeHead(401, { "Content-Type": "application/json" });
      res.end('{"reason":"Not management user"}');
    });
    await expect(
      readManagement(
        { ...input, httpsUrl: input.httpsUrl + "/prefix/" },
        { kind: "broker" },
        signal(),
      ),
    ).rejects.toMatchObject({ code: "DENIED" });
    expect(paths).toEqual([
      "/prefix/api/overview?columns=rabbitmq_version,management_version",
    ]);
    await expect(
      readManagement({ ...input, trust: { mode: "default" } }, query, signal()),
    ).rejects.toMatchObject({ code: "TLS" });
    for (const cert of [fixture.wrongCert, fixture.expiredCert])
      await expect(
        readManagement(
          await server((_req, res) => res.end("[]"), cert),
          query,
          signal(),
        ),
      ).rejects.toMatchObject({ code: "TLS" });
    expect(paths).toHaveLength(1);
  });
  it("enforces content, encoding, size, UTF-8 and header limits", async () => {
    for (const data of [
      { body: "[]", headers: { "Content-Encoding": "gzip" }, code: "RESPONSE" },
      {
        body: "[]",
        headers: { "Content-Type": "text/html" },
        code: "RESPONSE",
      },
      { body: "x".repeat(256 * 1024 + 1), code: "LIMIT" },
      {
        body: "[]",
        headers: { "X-Huge": "x".repeat(16 * 1024) },
        code: "LIMIT",
      },
      { body: Buffer.from([0xff]), code: "RESPONSE" },
      { body: "{", code: "RESPONSE" },
    ]) {
      const input = await server((_req, res) => {
        res.writeHead(200, {
          "Content-Type": "application/json",
          ...data.headers,
        });
        res.write(data.body);
        res.end();
      });
      await expect(
        readManagement(input, query, signal()),
      ).rejects.toMatchObject({ code: data.code });
    }
  });
  it("honors pre-cancel and aborts stalled responses without retries", async () => {
    let calls = 0;
    const controller = new AbortController();
    const input = await server((_req, res) => {
      calls++;
      res.setHeader("Content-Type", "application/json");
      res.write("[");
      controller.abort();
    });
    await expect(
      readManagement(input, query, AbortSignal.abort()),
    ).rejects.toMatchObject({ code: "CANCELLED" });
    expect(calls).toBe(0);
    await expect(
      readManagement(input, query, controller.signal),
    ).rejects.toMatchObject({ code: "CANCELLED" });
    expect(calls).toBe(1);
  });
  it("applies its own total deadline even when the peer never completes", async () => {
    const input = await server(() => undefined);
    const started = Date.now();
    await expect(readManagement(input, query, signal())).rejects.toMatchObject({
      code: "TIMEOUT",
    });
    expect(Date.now() - started).toBeLessThan(12000);
  }, 15000);
});

it("rejects duplicate or foreign queues and incoherent pagination from the HTTPS endpoint", async () => {
  const request = { kind: "queuePage" as const, page: 1, vhost: "literal%2F" };
  const item = { name: "fila", vhost: request.vhost };
  const envelope = {
    page: 1,
    page_size: 100,
    page_count: 1,
    filtered_count: 2,
    total_count: 2,
    item_count: 2,
    items: [item, { ...item, name: "outra" }],
  };
  let body: unknown = envelope;
  const input = await server((_req, res) => {
    res.setHeader("Content-Type", "application/json");
    res.end(JSON.stringify(body));
  });
  await expect(readManagement(input, request, signal())).resolves.toMatchObject(
    {
      vhost: request.vhost,
      items: [{ name: "fila" }, { name: "outra" }],
    },
  );
  for (const invalid of [
    { ...envelope, page_size: 200 },
    { ...envelope, item_count: 1 },
    { ...envelope, page_count: 2 },
    { ...envelope, items: [item, item] },
    { ...envelope, items: [item, { name: "outra", vhost: "literal/" }] },
    { ...envelope, items: [item, { ...item, name: "outra", consumers: -1 }] },
  ]) {
    body = invalid;
    await expect(
      readManagement(input, request, signal()),
    ).rejects.toMatchObject({
      code: "RESPONSE",
    });
  }
});

describe("vhost overview queue reads", () => {
  const overviewQuery = { kind: "queueOverview", vhost: "literal%2F" } as const;
  const envelope = {
    page: 1,
    page_size: 100,
    page_count: 1,
    total_count: 1,
    filtered_count: 1,
    item_count: 1,
    items: [
      {
        name: "same-name",
        vhost: "literal%2F",
        messages_ready: 3,
        messages_unacknowledged: 2,
        consumers: 1,
      },
    ],
  };

  it("accepts only a complete first page with exact vhost and unique names", () => {
    expect(parseManagementBody(envelope, overviewQuery)).toMatchObject({
      kind: "queueOverview",
      vhost: "literal%2F",
      page: 1,
      totalCount: 1,
      filteredCount: 1,
      items: [{ name: "same-name", ready: 3, unacknowledged: 2, consumers: 1 }],
    });
    for (const body of [
      { ...envelope, filtered_count: 0 },
      { ...envelope, items: [{ ...envelope.items[0], vhost: "/" }] },
      {
        ...envelope,
        items: [envelope.items[0], envelope.items[0]],
        item_count: 2,
      },
      { ...envelope, items: [{ ...envelope.items[0], consumers: -1 }] },
    ])
      expect(() => parseManagementBody(body, overviewQuery)).toThrow(
        "Invalid queue response",
      );
  });

  it("uses a fixed reduced projection and rejects ambiguous segments before I/O", async () => {
    let route = "";
    const input = await server((request, response) => {
      route = request.url ?? "";
      response.setHeader("Content-Type", "application/json");
      response.end(JSON.stringify(envelope));
    });
    await readManagement(input, overviewQuery, signal());
    expect(route).toBe(
      "/api/queues/literal%252F?pagination=true&page_size=100&page=1&sort=name&use_regex=false&columns=name%2Cvhost%2Cmessages_ready%2Cmessages_unacknowledged%2Cconsumers",
    );
    for (const vhost of [".", "..", "detailed"])
      await expect(
        readManagement(input, { kind: "queueOverview", vhost }, signal()),
      ).rejects.toMatchObject({
        code: vhost === "detailed" ? "QUEUE_LIST_ROUTE" : "QUEUE_SEGMENT",
      });
  });
});

describe("scoped exchange reads", () => {
  const summary = {
    name: "exchange/%2F",
    vhost: "detailed",
    type: "x-plugin",
    durable: true,
    auto_delete: false,
    internal: true,
  };
  const detail = {
    kind: "exchangeDetail",
    name: summary.name,
    vhost: summary.vhost,
  } as const;
  it("projects exact exchange fields and distinguishes absent, empty and unsafe arguments", () => {
    expect(parseManagementBody({ ...summary, ignored: "raw" }, detail)).toEqual(
      {
        kind: detail.kind,
        vhost: detail.vhost,
        exchange: {
          name: detail.name,
          type: "x-plugin",
          durable: true,
          autoDelete: false,
          internal: true,
        },
      },
    );
    expect(
      parseManagementBody({ ...summary, arguments: {} }, detail),
    ).toMatchObject({
      exchange: { argumentsJson: "{}" },
    });
    for (const value of [Number.MAX_SAFE_INTEGER + 1, Infinity])
      expect(
        parseManagementBody(
          { ...summary, arguments: { nest: [value] } },
          detail,
        ),
      ).toMatchObject({
        exchange: { argumentsJson: null },
      });
    for (const row of [
      { ...summary, name: "homonym" },
      { ...summary, vhost: "/" },
      { ...summary, arguments: [] },
      {
        ...summary,
        arguments: { deep: JSON.parse("[".repeat(17) + "0" + "]".repeat(17)) },
      },
    ])
      expect(() => parseManagementBody(row, detail)).toThrow("RESPONSE");
  });

  it("requires a valid exchange page with unique names in the requested vhost", () => {
    const query = {
      kind: "exchangePage",
      vhost: summary.vhost,
      page: 1,
    } as const;
    const envelope = {
      page: 1,
      page_size: 100,
      total_count: 2,
      filtered_count: 2,
      page_count: 1,
      item_count: 2,
    };
    for (const body of [
      [summary],
      { ...envelope, items: [summary, summary] },
      {
        ...envelope,
        items: [summary, { ...summary, name: "other", vhost: "/" }],
      },
      { ...envelope, page: 2, items: [summary, { ...summary, name: "other" }] },
    ])
      expect(() => parseManagementBody(body, query)).toThrow("RESPONSE");
  });

  it("rejects wrong binding destinations and duplicate opaque identities", () => {
    const query = {
      ...detail,
      kind: "exchangeBindings",
      direction: "incoming",
    } as const;
    const row = {
      source: "upstream",
      destination: query.name,
      destination_type: "exchange",
      routing_key: "\u0000",
      properties_key: "~opaque",
      vhost: query.vhost,
    };
    expect(parseManagementBody([row], query)).toMatchObject({
      items: [{ routingKey: "\u0000", propertiesKey: "~opaque" }],
    });
    for (const items of [
      [row, { ...row, arguments: { x: 2 } }],
      [{ ...row, destination_type: "queue" }],
      [{ ...row, vhost: "/" }],
      [{ ...row, properties_key: "x".repeat(1025) }],
    ])
      expect(() => parseManagementBody(items, query)).toThrow("RESPONSE");
  });

  it("rejects alias misuse and dot segments before I/O and never follows exchange redirects", async () => {
    const requests: string[] = [];
    const input = await server((req, res) => {
      requests.push(req.url!);
      res.writeHead(302, { Location: "https://example.invalid" });
      res.end();
    });
    await expect(
      readManagement(input, { ...detail, name: "amq.default" }, signal()),
    ).rejects.toMatchObject({ code: "EXCHANGE_SEGMENT" });
    await expect(
      readManagement(input, { ...detail, vhost: ".." }, signal()),
    ).rejects.toMatchObject({ code: "EXCHANGE_SEGMENT" });
    await expect(
      readManagement(
        input,
        {
          ...detail,
          kind: "exchangeBindings",
          name: "",
          direction: "outgoing",
        },
        signal(),
      ),
    ).rejects.toMatchObject({ code: "EXCHANGE_DEFAULT_BINDINGS" });
    await expect(readManagement(input, detail, signal())).rejects.toMatchObject(
      { code: "REDIRECT" },
    );
    expect(requests).toHaveLength(1);
    expect(requests[0]).toMatch(
      /^\/api\/exchanges\/detailed\/exchange%2F%252F\?/,
    );
  });
});

describe("binding write transport", () => {
  const target = {
    vhost: "/",
    source: "source",
    destination: "destination",
    destinationType: "exchange" as const,
    routingKey: ".",
    arguments: { enabled: false },
  };
  it("blocks an untrusted TLS endpoint before receiving any HTTP requests", async () => {
    const { bindingBody, createBinding } = await import("./bindingCreate");
    const methods: string[] = [];
    const profile = await server((req, res) => {
      methods.push(req.method ?? "");
      res.end();
    });
    await expect(
      createBinding(
        { ...profile, trust: { mode: "default" } },
        target,
        bindingBody(target),
        signal(),
        async () => undefined,
        () => undefined,
        () => 10000,
      ),
    ).rejects.toMatchObject({ code: "TLS" });
    expect(methods).toEqual([]);
  });
  it("cancels on send authorization without transmitting the POST", async () => {
    const { bindingBody, createBinding } = await import("./bindingCreate");
    const methods: string[] = [];
    const profile = await server((req, res) => {
      methods.push(req.method ?? "");
      const name = req.url?.includes("/source?") ? "source" : "destination";
      res.setHeader("Content-Type", "application/json");
      res.end(
        JSON.stringify({
          name,
          vhost: "/",
          type: "direct",
          internal: false,
          durable: true,
          auto_delete: false,
          arguments: {},
        }),
      );
    });
    const abort = new AbortController();
    let authorizations = 0;
    const phases: string[] = [];
    await expect(
      createBinding(
        profile,
        target,
        bindingBody(target),
        abort.signal,
        async () => {
          if (++authorizations === 4) abort.abort();
        },
        phase => phases.push(phase),
        () => 10000,
      ),
    ).rejects.toMatchObject({ code: "CANCELLED" });
    expect(authorizations).toBe(4);
    expect(methods).toEqual(["GET", "GET"]);
    expect(phases).toEqual([]);
  });
});
