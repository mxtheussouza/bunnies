const assert = require("node:assert/strict");
const { writeFile } = require("node:fs/promises");
const { setTimeout: sleep } = require("node:timers/promises");
const { connect } = require("amqplib");
const { navigate } = require("./queues.cjs");

const exchange = "bunnies-publish-exchange /á%2F";
const queue = "bunnies-receiver á%2F";
const payload = '  { "evento": "publicação" } \n';
const key = "chave á%2F";

async function verify({
  app,
  page,
  api,
  checks,
  smoke,
  setMemoryAlarm,
  noConnections,
  fixture,
  amqpsPort,
  observerPassword,
  assertProfile,
}) {
  const win = await app.browserWindow(page);
  await app.evaluate(({ app }) => app.focus({ steal: true }));
  await win.evaluate(w => {
    w.show();
    w.focus();
    w.webContents.focus();
  });
  const saved = await assertProfile();

  function state() {
    return page.evaluate(
      async () => (await window.bunnies.getSessionState()).value,
    );
  }
  async function until(predicate, description) {
    for (let attempt = 0; attempt < 180; attempt++) {
      if (await predicate()) return;
      await sleep(100);
    }
    throw new Error("Timeout checking " + description);
  }
  async function waitForState(predicate, description) {
    await until(async () => predicate(await state()), description);
  }
  async function consume(name, expected) {
    const connection = await connect(
      {
        protocol: "amqps",
        hostname: "127.0.0.1",
        port: amqpsPort,
        username: "bunnies-observer",
        password: observerPassword,
        vhost: "%2F",
        frameMax: 131072,
        heartbeat: 10,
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
        for (const value of expected) {
          const received = await channel.get(name, { noAck: true });
          assert.ok(received, "Missing message observed through AMQPS");
          assert.equal(received.content.toString(), value.body);
          if (value.headers)
            assert.deepEqual(received.properties.headers, value.headers);
        }
        assert.equal(await channel.get(name), false);
      } finally {
        await channel.close();
      }
    } finally {
      await connection.close();
    }
  }
  await page.getByRole("button", { name: "Conectar", exact: true }).click();
  await waitForState(
    s =>
      !s.paused &&
      !s.amqps.checking &&
      s.amqps.phase === "available" &&
      s.https.phase === (smoke ? "available" : "failed"),
    "active AMQPS",
  );
  if (smoke) {
    await navigate(page, "Exchanges");
    await page
      .getByRole("button", { name: "Carregar exchanges", exact: true })
      .click();
    await page.getByRole("button", { name: exchange, exact: true }).click();
    await page
      .getByRole("button", { name: "Publicar nesta exchange", exact: true })
      .click();
    await until(
      async () =>
        (await page
          .getByLabel("Nome da exchange", { exact: true })
          .inputValue()) === exchange,
      "exchange prefill after entering the publisher",
    );
    checks.push("exchange-detail-opens-publisher-with-exact-name");
  } else {
    await navigate(page, "Publicar");
    checks.push("AMQPS-publication-available-with-degraded-HTTPS");
  }
  const heading = page.getByRole("heading", {
    name: "Publicar",
    level: 1,
    exact: true,
  });
  await until(
    () => heading.evaluate(el => el === document.activeElement),
    "navigation focus",
  );
  if (!smoke)
    await page.getByLabel("Nome da exchange", { exact: true }).fill(exchange);
  assert.equal(await page.getByLabel("Payload", { exact: true }).count(), 1);
  const body = page.locator('textarea[data-field="body"]');
  const routing = page.getByLabel("Routing key", { exact: true });
  const resultText = title => page.getByText(title, { exact: true });
  const button = name => page.getByRole("button", { name, exact: true });
  const submit = () =>
    button(smoke ? "Revisar publicação" : "Publicar mensagem");

  await page.getByLabel("Formato", { exact: true }).selectOption("json");
  await body.fill("{");
  await submit().click();
  await page
    .getByText("Informe JSON válido com até 16 níveis.", { exact: true })
    .waitFor();
  await until(
    () => body.evaluate(el => el === document.activeElement),
    "validation focus",
  );
  await consume(queue, []);
  checks.push("invalid-JSON-focus-and-zero-writes");
  await body.fill(payload);
  await routing.fill(key);
  await button("Adicionar header").click();
  const header = page.getByRole("group", { name: "Header 1", exact: true });
  await header.getByLabel("Nome", { exact: true }).fill("enabled");
  await header.getByLabel("Tipo", { exact: true }).selectOption("boolean");
  await header.getByLabel("Valor", { exact: true }).selectOption("true");

  if (smoke) {
    for (const theme of ["light", "dark"]) {
      await page
        .getByLabel("Tema", { exact: true })
        .first()
        .selectOption(theme);
      await submit().press("Enter");
      const review = page.getByRole("dialog", { name: "Revisar publicação" });
      await review.getByText("Produção", { exact: false }).waitFor();
      await until(
        () =>
          review
            .getByRole("button", { name: "Voltar ao editor" })
            .evaluate(el => el === document.activeElement),
        "review enters with focus on back",
      );
      const originalWidth = await page.evaluate(() => window.innerWidth);
      await win.evaluate(w => w.webContents.setZoomFactor(2));
      await until(
        async () =>
          (await page.evaluate(() => window.innerWidth)) < originalWidth * 0.75,
        "200 percent zoom",
      );
      await page.evaluate(
        () =>
          new Promise(resolve =>
            window.requestAnimationFrame(() =>
              window.requestAnimationFrame(resolve),
            ),
          ),
      );
      assert.ok(await review.evaluate(el => el.scrollWidth <= el.clientWidth));
      assert.ok(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= window.innerWidth,
        ),
      );
      const screenshot = await win.evaluate(async w =>
        (await w.capturePage()).toPNG().toString("base64"),
      );
      await writeFile(
        "out/publishing-7a-" + theme + "-zoom.png",
        Buffer.from(screenshot, "base64"),
      );
      await win.evaluate(w => w.webContents.setZoomFactor(1));
      await until(
        async () =>
          (await page.evaluate(() => window.innerWidth)) >=
          originalWidth * 0.95,
        "restore zoom",
      );
      await review.press("Escape");
      await until(
        () => submit().evaluate(el => el === document.activeElement),
        "focus returns after escape",
      );
    }
    await consume(queue, []);
    checks.push(
      "production-review-focus-escape-and-both-themes-at-200-percent",
    );
  }

  await submit().click();
  if (smoke) await button("Confirmar publicação").click();
  await resultText("Publicação confirmada").waitFor();
  await consume(queue, [{ body: payload, headers: { enabled: true } }]);
  checks.push("confirmed-exact-UTF8-typed-header-observed-on-queue");

  async function invoke(fields, ref) {
    return page.evaluate(
      async ({ fields, ref }) => {
        const current = (await window.bunnies.getSessionState()).value;
        const result = await window.bunnies.publishSessionMessage({
          sessionId: current.sessionId,
          generation: current.generation,
          operationId: window.crypto.randomUUID(),
          ...ref,
          message: {
            exchange: "",
            routingKey: "",
            contentType: "text/plain",
            format: "text",
            body: "fixture",
            persistent: false,
            headers: [],
            ...fields,
          },
        });
        return result;
      },
      { fields, ref },
    );
  }
  async function invokeWhenReady(fields, ref) {
    let result;
    await until(async () => {
      result = await invoke(fields, ref);
      return result.value?.code !== "BUSY";
    }, "confirm channel released");
    return result;
  }
  if (smoke) {
    await routing.pressSequentially("-different");
    const editedRoutingKey = await routing.inputValue();
    assert.notEqual(editedRoutingKey, key);
    await button("Conexões").click();
    const leave = page.getByRole("dialog", { name: "Sair do publicador?" });
    await leave.getByRole("button", { name: "Continuar editando" }).click();
    assert.equal(await routing.inputValue(), editedRoutingKey);
    await button("Conexões").click();
    await leave.getByRole("button", { name: "Descartar e sair" }).click();
    await page.getByRole("heading", { name: "Conexões", level: 1 }).waitFor();
    checks.push("dirty-form-cancel-and-confirm-discard");
  } else {
    let result = await invokeWhenReady({
      routingKey: queue,
      body: "default exchange",
    });
    assert.equal(result.value?.status, "confirmed");
    await consume(queue, [{ body: "default exchange" }]);
    result = await invokeWhenReady({ exchange, routingKey: "absent" });
    assert.equal(result.value?.status, "unroutable");
    result = await invokeWhenReady({ exchange: "denied-write" });
    assert.equal(result.value?.code, "DENIED");
    result = await invokeWhenReady({ exchange: "bunnies-publish-missing" });
    assert.equal(result.value?.code, "EXCHANGE_MISSING");
    result = await invokeWhenReady(
      { exchange, routingKey: key },
      { generation: 99 },
    );
    assert.equal(result.value?.status, "notSent");
    result = await invoke({
      exchange,
      routingKey: key,
      body: "unpublished",
      payload: "extra",
    });
    assert.equal(result.error?.code, "VALIDATION");
    await consume(queue, []);
    checks.push("default-exchange-return-denial-missing-and-stale-context");

    assert.equal(
      (
        await invokeWhenReady({
          exchange,
          routingKey: "overflow",
          body: "fill",
        })
      ).value?.code,
      "ACK",
    );
    assert.equal(
      (
        await invokeWhenReady({
          exchange,
          routingKey: "overflow",
          body: "nack",
        })
      ).value?.code,
      "NACK",
    );
    await consume("bunnies-publish-limited", [{ body: "fill" }]);
    await consume("bunnies-publish-partial", [
      { body: "fill" },
      { body: "nack" },
    ]);
    checks.push("nack-with-partial-delivery-visible-through-packaged-bridge");

    await routing.fill("not-routed-after-block");
    try {
      await setMemoryAlarm(true);
      await submit().click();
      await waitForState(s => s.flow === "blocked", "broker memory alarm");
      await button("Cancelar espera").click();
      await resultText("Resultado incerto").waitFor();
      assert.equal(await button("Revisar publicação").isDisabled(), true);
    } finally {
      await setMemoryAlarm(false);
    }
    await waitForState(s => s.flow === "unblocked", "unblocked notification");
    await button("Reconhecer resultado").click();
    await button("Revisar publicação").click();
    const review = page.getByRole("dialog", { name: "Revisar publicação" });
    await review.getByText(/Enviar novamente pode duplicar/).waitFor();
    await button("Voltar ao editor").click();
    await button("Conexões").click();
    await page
      .getByRole("dialog", { name: "Sair do publicador?" })
      .getByRole("button", { name: "Descartar e sair" })
      .click();
    await consume(queue, []);
    checks.push(
      "cancel-uncertain-after-real-block-with-acknowledgement-and-retry-review",
    );
  }
  assert.equal(await assertProfile(), saved);
  assert.ok(
    !(await page.evaluate(() => JSON.stringify(window.localStorage))).includes(
      "evento",
    ),
  );
  await page.getByRole("button", { name: /RabbitMQ real isolado/ }).click();
  await button("Desconectar").click();
  await waitForState(s => s.state === "closed", "session closed");
  await noConnections();
  assert.equal((await api("consumers")).length, 0);
  checks.push(
    "profile-and-local-storage-preserved-with-zero-remaining-AMQP-resources",
  );
}

module.exports = { verify };
