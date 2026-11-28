const assert = require("node:assert/strict");
const { randomUUID } = require("node:crypto");
const net = require("node:net");
const { connect } = require("amqplib");
const { setTimeout: wait } = require("node:timers/promises");

const vhosts = ["/", "detailed", "literal%2F"];
const exchange = "bunnies-publish-exchange /á%2F";
const denied = "denied-write";
const queue = "bunnies-receiver á%2F";
const limited = "bunnies-publish-limited";
const partial = "bunnies-publish-partial";
const key = "chave á%2F";
const overflowKey = "overflow";
const definitions = {
  exchanges: vhosts.flatMap(vhost =>
    [exchange, denied].map(name => ({
      name,
      vhost,
      type: "direct",
      durable: true,
      auto_delete: false,
      internal: false,
      arguments: {},
    })),
  ),
  queues: vhosts.flatMap(vhost =>
    [queue, limited, partial].map(name => ({
      name,
      vhost,
      durable: true,
      auto_delete: false,
      arguments:
        name === limited
          ? { "x-max-length": 1, "x-overflow": "reject-publish" }
          : {},
    })),
  ),
  bindings: vhosts.flatMap(vhost =>
    [
      [queue, key],
      [queue, ""],
      [limited, overflowKey],
      [partial, overflowKey],
    ].map(([destination, routing_key]) => ({
      vhost,
      source: exchange,
      destination,
      routing_key,
      destination_type: "queue",
      arguments: {},
    })),
  ),
};
const permissions = vhosts.map(vhost => ({
  user: "bunnies-observer",
  vhost,
  configure: "^$",
  write: "^$",
  read: ".*",
}));

async function relay(port, task) {
  const sockets = new Set();
  const server = net.createServer(downstream => {
    const upstream = net.connect(port, "127.0.0.1");
    sockets.add(upstream);
    sockets.add(downstream);
    upstream.on("error", () => downstream.destroy());
    downstream.on("error", () => upstream.destroy());
    upstream.on("close", () => downstream.destroy());
    downstream.on("close", () => upstream.destroy());
    downstream.pipe(upstream);
    upstream.pipe(downstream);
  });
  await new Promise((resolve, reject) =>
    server.once("error", reject).listen(0, "127.0.0.1", resolve),
  );
  const transfer = enabled => {
    const [upstream, downstream] = sockets;
    if (enabled) upstream.pipe(downstream);
    else {
      upstream.unpipe(downstream);
      upstream.pause();
    }
  };
  try {
    return await task({
      port: server.address().port,
      pause: () => transfer(false),
      resume: () => transfer(true),
      cut: () => {
        for (const socket of sockets) socket.destroy();
      },
    });
  } finally {
    for (const socket of sockets) socket.destroy();
    await new Promise(resolve => server.close(resolve));
  }
}

async function run({
  adapter,
  validation,
  fixture,
  amqpsPort,
  username,
  password,
  observerPassword,
  checks,
  noConnections,
  api,
  setMemoryAlarm,
}) {
  const failures = [];
  function input(vhost, port = amqpsPort) {
    return {
      amqpsUrl: "amqps://127.0.0.1:" + port + "/" + encodeURIComponent(vhost),
      username,
      password,
      trust: { mode: "custom", pem: fixture.ca },
    };
  }
  async function check(label, task) {
    try {
      await task();
      checks.push(label);
    } catch (error) {
      failures.push({
        check: label,
        diagnostic: String(error.message)
          .replaceAll(password, "[REDACTED]")
          .replaceAll(observerPassword, "[REDACTED]"),
      });
    }
  }
  async function withConnection(vhost, callback, port) {
    const controller = new globalThis.AbortController();
    const alarm = setTimeout(() => controller.abort(), 15000);
    let connection;
    try {
      connection = await adapter.openAmqpsConnection(
        input(vhost, port),
        controller.signal,
      );
      clearTimeout(alarm);
      return await callback(connection);
    } finally {
      clearTimeout(alarm);
      if (connection) await connection.close();
    }
  }
  async function observe(vhost, task) {
    const connection = await connect(
      {
        protocol: "amqps",
        hostname: "127.0.0.1",
        port: amqpsPort,
        username: "bunnies-observer",
        password: observerPassword,
        vhost: encodeURIComponent(vhost),
        heartbeat: 10,
        frameMax: 131072,
      },
      {
        ca: fixture.ca,
        rejectUnauthorized: true,
        minVersion: "TLSv1.2",
        timeout: 5000,
      },
    );
    connection.on("error", () => undefined);
    try {
      const channel = await connection.createChannel();
      channel.on("error", () => undefined);
      try {
        return await task(channel);
      } finally {
        await channel.close();
      }
    } finally {
      await connection.close();
    }
  }
  const message = (fields = {}) => ({
    exchange,
    routingKey: key,
    format: "text",
    body: "  conteúdo \n",
    contentType: "text/plain",
    persistent: true,
    headers: [],
    ...fields,
  });
  const submit = (
    connection,
    fields,
    signal = new globalThis.AbortController().signal,
    canSend = () => true,
  ) => connection.publishOnce(message(fields), signal, canSend);
  const openAfterClose = async (connection, fields) => {
    for (let attempt = 0; attempt < 40; attempt++) {
      const result = await submit(connection, fields);
      if (result.code !== "BUSY" && result.code !== "CHANNEL_PENDING")
        return result;
      await wait(20);
    }
    throw new Error("Confirm channel did not close");
  };

  await check(
    "exact-vhost-literal-target-text-json-properties-and-no-cross-delivery",
    async () => {
      for (const vhost of vhosts) {
        const body = '  { "vhost": ' + JSON.stringify(vhost) + " } \n";
        const headers = [
          { name: "text", value: "á" },
          { name: "flag", value: true },
          { name: "decimal", value: 1.25 },
          { name: "integer", value: 42 },
        ];
        await withConnection(vhost, async connection => {
          assert.equal(connection.vhost, vhost);
          assert.deepEqual(
            await submit(connection, {
              routingKey: "",
              body,
              format: "json",
              contentType: "application/json",
              headers,
              messageId: "teste-á",
              correlationId: "correlation",
            }),
            { status: "confirmed", code: "ACK" },
          );
          assert.deepEqual(
            await openAfterClose(connection, {
              exchange: "",
              routingKey: queue,
              body: "texto literal",
              persistent: false,
            }),
            { status: "confirmed", code: "ACK" },
          );
        });
        await observe(vhost, async channel => {
          const first = await channel.get(queue, { noAck: true });
          assert.ok(first);
          assert.ok(first.content.equals(Buffer.from(body)));
          assert.equal(first.fields.routingKey, "");
          assert.equal(first.properties.contentType, "application/json");
          assert.equal(first.properties.deliveryMode, 2);
          assert.equal(first.properties.messageId, "teste-á");
          assert.equal(first.properties.correlationId, "correlation");
          assert.deepEqual(
            Object.fromEntries(Object.entries(first.properties.headers)),
            Object.fromEntries(headers.map(({ name, value }) => [name, value])),
          );
          const second = await channel.get(queue, { noAck: true });
          assert.ok(second);
          assert.equal(second.content.toString(), "texto literal");
          assert.equal(second.properties.deliveryMode, 1);
          assert.equal(await channel.get(queue), false);
        });
      }
    },
  );

  await check(
    "mandatory-return-precedes-confirm-even-at-max-payload",
    async () => {
      await withConnection("/", async connection => {
        const body = "á".repeat(validation.MAX_PUBLISH_BYTES / 2);
        assert.deepEqual(
          await submit(connection, { routingKey: "missing", body }),
          { status: "unroutable", code: "NO_ROUTE" },
        );
      });
    },
  );

  await check(
    "broker-rejection-denied-vs-missing-and-next-channel",
    async () => {
      await withConnection("/", async connection => {
        assert.deepEqual(await submit(connection, { exchange: denied }), {
          status: "rejected",
          code: "DENIED",
        });
        assert.deepEqual(
          await openAfterClose(connection, {
            exchange: "bunnies-publish-missing",
          }),
          { status: "rejected", code: "EXCHANGE_MISSING" },
        );
        assert.deepEqual(
          await openAfterClose(connection, { routingKey: "missing" }),
          { status: "unroutable", code: "NO_ROUTE" },
        );
      });
    },
  );

  await check("real-nack-with-observed-partial-delivery", async () => {
    await withConnection("/", async connection => {
      assert.equal(
        (await submit(connection, { routingKey: overflowKey, body: "fill" }))
          .status,
        "confirmed",
      );
      assert.deepEqual(
        await openAfterClose(connection, {
          routingKey: overflowKey,
          body: "partial",
        }),
        { status: "rejected", code: "NACK" },
      );
    });
    await observe("/", async channel => {
      assert.equal(
        (await channel.get(limited, { noAck: true })).content.toString(),
        "fill",
      );
      assert.equal(await channel.get(limited), false);
      assert.equal(
        (await channel.get(partial, { noAck: true })).content.toString(),
        "fill",
      );
      assert.equal(
        (await channel.get(partial, { noAck: true })).content.toString(),
        "partial",
      );
      assert.equal(await channel.get(partial), false);
    });
  });

  await check(
    "real-property-frame-boundary-and-invalid-message-guards",
    async () => {
      const base = {
        sessionId: randomUUID(),
        generation: 1,
        operationId: randomUUID(),
      };
      const field = fields =>
        validation.validatePublishMessage(message(fields));
      // 27 fixed bytes, 11 for contentType and 7 for a one-byte header name/value.
      const atLimit = {
        headers: [{ name: "x", value: "a".repeat(4096 - 45) }],
      };
      assert.equal(field(atLimit), undefined);
      assert.equal(
        field({
          headers: [{ name: "x", value: atLimit.headers[0].value + "a" }],
        }),
        "properties",
      );
      assert.equal(field({ body: "á".repeat(524289) }), "body");
      assert.equal(field({ body: '{"a":', format: "json" }), "json");
      assert.equal(
        field({ body: "[".repeat(17) + "0" + "]".repeat(17), format: "json" }),
        "json",
      );
      assert.equal(
        field({
          headers: Array.from({ length: 65 }, (_, i) => ({
            name: "a" + i,
            value: 0,
          })),
        }),
        "headers",
      );
      assert.equal(
        field({ headers: [{ name: "x", value: 2 ** 53 }] }),
        "headers",
      );
      assert.equal(field({ body: "\uD800" }), "body");
      assert.ok(
        validation.isPublishInput({ ...base, message: message(atLimit) }),
      );
      assert.equal(
        validation.isPublishInput({
          ...base,
          message: message({ body: "\n".repeat(validation.MAX_PUBLISH_BYTES) }),
        }),
        false,
      );
      await withConnection("/", async connection => {
        assert.equal(
          (await submit(connection, { ...atLimit, routingKey: "missing" }))
            .status,
          "unroutable",
        );
      });
    },
  );

  await check(
    "generation-invalidation-after-channel-open-prevents-publish",
    async () => {
      await withConnection("/", async connection => {
        let checks = 0;
        const result = await submit(
          connection,
          {},
          undefined,
          () => ++checks === 1,
        );
        assert.deepEqual(result, { status: "notSent", code: "UNAVAILABLE" });
      });
      await observe("/", async channel =>
        assert.equal(await channel.get(queue), false),
      );
    },
  );

  await check(
    "cancel-before-send-and-close-of-late-confirm-channel",
    async () => {
      await relay(amqpsPort, proxy =>
        withConnection(
          "/",
          async connection => {
            const cancelled = new globalThis.AbortController();
            proxy.pause();
            const result = submit(connection, {}, cancelled.signal);
            await wait(150);
            cancelled.abort();
            assert.deepEqual(await result, {
              status: "notSent",
              code: "CANCELLED",
            });
            assert.equal((await submit(connection, {})).code, "BUSY");
            proxy.resume();
            assert.equal(
              (await openAfterClose(connection, { routingKey: "missing" }))
                .status,
              "unroutable",
            );
          },
          proxy.port,
        ),
      );
      await observe("/", async channel =>
        assert.equal(await channel.get(queue), false),
      );
    },
  );

  for (const mode of [
    "cancel-after-send",
    "cut-after-send",
    "confirm-timeout",
  ]) {
    await check(mode + "-without-replay", async () => {
      await relay(amqpsPort, proxy =>
        withConnection(
          "/",
          async connection => {
            const cancelled = new globalThis.AbortController();
            let calls = 0;
            let publishing;
            const beforePublish = new Promise(resolve => {
              publishing = resolve;
            });
            const result = submit(
              connection,
              { body: mode },
              cancelled.signal,
              () => {
                if (++calls === 2) {
                  proxy.pause();
                  publishing();
                }
                return true;
              },
            );
            await Promise.race([
              beforePublish,
              result.then(() => {
                throw new Error("Publish ended before relay was paused");
              }),
            ]);
            await observe("/", async channel => {
              let observed;
              for (let attempt = 0; attempt < 40; attempt++) {
                observed = await channel.get(queue, { noAck: true });
                if (observed) break;
                await wait(25);
              }
              assert.ok(observed, "Broker did not receive the test message");
              assert.equal(observed.content.toString(), mode);
            });
            assert.equal((await submit(connection, {})).code, "BUSY");
            if (mode === "cancel-after-send") cancelled.abort();
            if (mode === "cut-after-send") proxy.cut();
            assert.deepEqual(await result, {
              status: "unknown",
              code: {
                "cancel-after-send": "CANCELLED",
                "cut-after-send": "INTERRUPTED",
                "confirm-timeout": "TIMEOUT",
              }[mode],
            });
            if (mode !== "cut-after-send") {
              await wait(1100);
              assert.equal(
                (await submit(connection, {})).code,
                "CHANNEL_PENDING",
              );
              proxy.resume();
              assert.equal(
                (await openAfterClose(connection, { routingKey: "missing" }))
                  .status,
                "unroutable",
              );
            }
          },
          proxy.port,
        ),
      );
      await observe("/", async channel =>
        assert.equal(await channel.get(queue), false),
      );
    });
  }

  await check("tls-invalid-ca-rejected", async () => {
    await assert.rejects(
      adapter.openAmqpsConnection(
        { ...input("/"), trust: { mode: "default" } },
        globalThis.AbortSignal.timeout(5000),
      ),
      error => error.code === "TEST_TLS",
    );
  });

  await check("known-broker-block-refuses-new-publish-and-clears", async () => {
    async function waitForFlow(connection, expected) {
      for (let attempt = 0; attempt < 80; attempt++) {
        if (connection.flow === expected) return;
        await wait(50);
      }
      assert.equal(connection.flow, expected);
    }
    await withConnection("/", async connection => {
      let first;
      try {
        await setMemoryAlarm(true);
        first = submit(connection, { routingKey: "missing" });
        await waitForFlow(connection, "blocked");
        assert.deepEqual(await submit(connection, {}), {
          status: "notSent",
          code: "UNAVAILABLE",
        });
      } finally {
        await setMemoryAlarm(false);
      }
      await waitForFlow(connection, "unblocked");
      assert.equal((await first).status, "unroutable");
      assert.equal(
        (await openAfterClose(connection, { routingKey: "missing" })).status,
        "unroutable",
      );
    });
    await observe("/", async channel =>
      assert.equal(await channel.get(queue), false),
    );
  });

  await check(
    "no-channels-connections-consumers-or-ready-messages",
    async () => {
      await noConnections();
      assert.equal((await api("consumers")).length, 0);
      for (const vhost of vhosts) {
        await observe(vhost, async channel => {
          for (const name of [queue, limited, partial])
            assert.equal(await channel.get(name), false);
        });
      }
      await noConnections();
    },
  );
  return failures;
}

module.exports = { definitions, permissions, run };
