const assert = require("node:assert/strict");
const { connect } = require("amqplib");

const specialVhost = "literal%2F";
const vhosts = ["overview-one", "overview-100", "overview-101"];
const queues = [
  ...Array.from({ length: 1 }, (_, index) => queue("overview-one", index)),
  ...Array.from({ length: 100 }, (_, index) => queue("overview-100", index)),
  ...Array.from({ length: 101 }, (_, index) => queue("overview-101", index)),
  queue(specialVhost, 0),
  queue("equipe/pedidos", 0),
];

function queue(vhost, index) {
  return {
    vhost,
    name: `overview-${String(index).padStart(3, "0")}`,
    durable: true,
    auto_delete: false,
    arguments: {},
  };
}

async function runOverviewGate({
  adapter,
  fixture,
  httpsPort,
  amqpsPort,
  managementPrefix,
  username,
  password,
  observerPassword,
  checks,
  observations,
  api,
  noConnections,
}) {
  const input = {
    httpsUrl: `https://127.0.0.1:${httpsPort}${managementPrefix}`,
    username,
    password,
    trust: { mode: "custom", pem: fixture.ca },
  };
  const failures = [];
  const read = vhost =>
    adapter.readManagement(
      { ...input },
      { kind: "queueOverview", vhost },
      new globalThis.AbortController().signal,
    );
  const check = async (label, task) => {
    try {
      await task();
      checks.push(label);
    } catch (error) {
      failures.push({
        check: label,
        code: error.code ?? error.name,
        diagnostic: String(error.message)
          .replaceAll(password, "[REDACTED]")
          .replaceAll(observerPassword, "[REDACTED]"),
      });
    }
  };
  const { summarizeQueueOverview } = adapter;

  await check("overview-one-request-page-one-projection", async () => {
    const first = await read("overview-one");
    const raw = await api(
      "queues/overview-one?pagination=true&page_size=100&page=1&sort=name&use_regex=false&columns=name%2Cvhost%2Cmessages_ready%2Cmessages_unacknowledged%2Cconsumers&disable_stats=true&enable_queue_totals=true",
    );
    observations.unprojectedKeys = Object.keys(
      (await api("queues/overview-one"))[0] ?? {},
    ).sort();
    observations.rawQueueKeys = Object.keys(raw.items[0] ?? {}).sort();
    assert.equal(first.kind, "queueOverview");
    assert.equal(first.page, 1);
    assert.equal(first.pageCount, 1);
    assert.equal(first.totalCount, 1);
    assert.deepEqual(
      Object.keys(first.items[0]).sort(),
      ["consumers", "name", "ready", "unacknowledged"].sort(),
    );
    assert.deepEqual(summarizeQueueOverview(first).ready, {
      value: 0,
      availableRows: 1,
    });
  });
  await check("overview-empty-and-exact-full-coverage", async () => {
    const empty = summarizeQueueOverview(await read("/"));
    assert.equal(empty.totalQueues, 0);
    assert.deepEqual(empty.ready, { value: null, availableRows: 0 });
    const hundred = summarizeQueueOverview(await read("overview-100"));
    assert.equal(hundred.totalQueues, 100);
    assert.equal(hundred.coverage.complete, true);
    assert.equal(hundred.ready.value, 0);
  });
  await check(
    "overview-disabled-stats-preserve-only-reported-metrics",
    async () => {
      const raw = await api(
        "queues/overview-one?disable_stats=true&enable_queue_totals=true&columns=name%2Cvhost%2Cmessages_ready%2Cmessages_unacknowledged%2Cconsumers",
      );
      assert.equal(raw[0].messages_ready, 0);
      assert.equal(raw[0].messages_unacknowledged, 0);
      assert.equal(raw[0].consumers, undefined);
      const disabled = summarizeQueueOverview({
        kind: "queueOverview",
        vhost: "overview-one",
        page: 1,
        pageCount: 1,
        totalCount: 1,
        filteredCount: 1,
        items: [
          {
            name: raw[0].name,
            ready: raw[0].messages_ready,
            unacknowledged: raw[0].messages_unacknowledged,
          },
        ],
      });
      assert.deepEqual(disabled.ready, { value: 0, availableRows: 1 });
      assert.deepEqual(disabled.consumers, { value: null, availableRows: 0 });
    },
  );
  await check(
    "overview-101-partial-coverage-and-first-page-ranking",
    async () => {
      const connection = await connect(
        {
          protocol: "amqps",
          hostname: "127.0.0.1",
          port: amqpsPort,
          username: "bunnies-observer",
          password: observerPassword,
          vhost: "overview-101",
        },
        { ca: fixture.ca, rejectUnauthorized: true, timeout: 5000 },
      );
      try {
        const channel = await connection.createChannel();
        for (const [name, count] of [
          ["overview-000", 7],
          ["overview-001", 7],
          ["overview-100", 50],
        ])
          for (let index = 0; index < count; index++)
            channel.sendToQueue(name, Buffer.from("x"), { persistent: true });
        await new Promise(resolve => setTimeout(resolve, 5500));
        await channel.close();
      } finally {
        await connection.close();
      }
      const result = summarizeQueueOverview(await read("overview-101"));
      assert.equal(
        (await api("queues/overview-101/overview-100")).messages_ready,
        50,
      );
      assert.equal(result.totalQueues, 101);
      assert.equal(result.coverage.returnedRows, 100);
      assert.equal(result.coverage.complete, false);
      assert.equal(result.ready.value, null);
      assert.deepEqual(
        result.priorityQueues.map(row => row.name),
        ["overview-000", "overview-001"],
      );
      observations.partial = result.coverage;
    },
  );
  await check("overview-special-vhost-and-preflight-routes", async () => {
    const page = await read(specialVhost);
    assert.equal(page.vhost, specialVhost);
    const sameName = await read("equipe/pedidos");
    assert.equal(page.items[0].name, sameName.items[0].name);
    assert.notEqual(page.vhost, sameName.vhost);
    for (const vhost of [".", "..", "detailed"])
      await assert.rejects(read(vhost), error =>
        ["QUEUE_SEGMENT", "QUEUE_LIST_ROUTE"].includes(error.code),
      );
  });
  await check("overview-denied-vhost-and-broker-cleanup", async () => {
    await assert.rejects(
      adapter.readManagement(
        { ...input, username: "bunnies-no-tag" },
        { kind: "queueOverview", vhost: "/" },
        new globalThis.AbortController().signal,
      ),
      { code: "DENIED" },
    );
    await noConnections();
    assert.equal((await api("consumers")).length, 0);
  });
  return failures;
}

module.exports = { queues, vhosts, runOverviewGate };
