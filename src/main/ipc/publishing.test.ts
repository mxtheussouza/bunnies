// @vitest-environment node
import { randomUUID } from "node:crypto";
import type { BrowserWindow, IpcMainInvokeEvent } from "electron";
import { expect, it, vi } from "vitest";
import { registerPublishingIpc } from "./publishing";
import { PublishingService } from "../publishing/service";
import { APP_URL } from "../security/desktopPolicy";
import type { PublishOutcome } from "../../shared/publishing";
import type { AmqpsConnection } from "../connections/amqpsConnection";

const handlers = vi.hoisted(() => ({ install: vi.fn(), remove: vi.fn() }));
vi.mock("electron", () => ({
  ipcMain: { handle: handlers.install, removeHandler: handlers.remove },
}));

function setup() {
  const ref = {
    sessionId: randomUUID(),
    generation: 1,
    operationId: randomUUID(),
  };
  const input = {
    ...ref,
    message: {
      format: "text",
      body: "TEST-BODY",
      exchange: "fixture",
      routingKey: "",
      contentType: "text/plain",
      persistent: false,
      headers: [],
    },
  };
  const frame = { url: APP_URL };
  const contents = { id: 12, mainFrame: frame };
  const window = {
    webContents: contents,
    isDestroyed: () => false,
    isFocused: () => true,
    isMinimized: () => false,
    isVisible: () => true,
  } as unknown as BrowserWindow;
  let notify = () => {};
  let complete!: (result: PublishOutcome) => void;
  let entered!: () => void;
  const publishing = new Promise<void>(resolve => {
    entered = resolve;
  });
  const publishOnce = vi.fn(async (_message, signal: AbortSignal) => {
    entered();
    return new Promise<PublishOutcome>(resolve => {
      complete = resolve;
      signal.addEventListener(
        "abort",
        () => resolve({ status: "unknown", code: "CANCELLED" }),
        { once: true },
      );
    });
  });
  const connection: AmqpsConnection = {
    vhost: "/",
    flow: "unknown",
    close: async () => true,
    destroy: () => undefined,
    publishOnce,
  };
  const context = vi.fn<
    () => { connection: AmqpsConnection; revision: string } | undefined
  >(() => ({ connection, revision: "current" }));
  const assertRevision = vi.fn();
  const service = new PublishingService(
    {
      publishingContext: context,
      onChange(listener) {
        notify = listener;
        return () => {
          notify = () => {};
        };
      },
    },
    { assertRevision },
  );
  const dispose = registerPublishingIpc(() => window, APP_URL, service);
  const event = {
    sender: contents,
    senderFrame: frame,
  } as unknown as IpcMainInvokeEvent;
  const handler = handlers.install.mock.lastCall![1];
  return {
    ref,
    input,
    event,
    dispose,
    context,
    assertRevision,
    publishOnce,
    publishing,
    invalidate: () => {
      context.mockImplementation(() => undefined);
      notify();
    },
    complete: (result: PublishOutcome) => complete(result),
    send: (value: unknown = input, sender = event) =>
      handler(sender, { command: "publishSessionMessage", input: value }),
    cancel: (value: unknown = ref) =>
      handler(event, { command: "cancelMessagePublish", input: value }),
  };
}

it("rejects invalid input and foreign sender before opening any publish channel", async () => {
  const f = setup();
  try {
    const foreign = {
      ...f.event,
      senderFrame: { url: APP_URL },
    } as IpcMainInvokeEvent;
    expect(await f.send(f.input, foreign)).toMatchObject({
      error: { code: "FORBIDDEN" },
    });
    expect(
      await f.send({ ...f.input, url: "amqps://elsewhere.invalid" }),
    ).toMatchObject({ error: { code: "VALIDATION" } });
    expect(
      await f.send({
        ...f.input,
        message: {
          ...f.input.message,
          headers: [{ name: "x", value: Infinity }],
        },
      }),
    ).toMatchObject({ error: { code: "VALIDATION" } });
    expect(f.publishOnce).not.toHaveBeenCalled();
    expect(f.assertRevision).not.toHaveBeenCalled();
  } finally {
    f.dispose();
  }
});

it("keeps one operation in flight, cancels only the matching request and returns sanitized metadata", async () => {
  const f = setup();
  try {
    const outcome = f.send();
    await f.publishing;
    await f.cancel({ ...f.ref, generation: 2 });
    expect(f.publishOnce.mock.lastCall![1].aborted).toBe(false);
    expect(
      await f.send({ ...f.input, operationId: randomUUID() }),
    ).toMatchObject({ value: { status: "notSent", code: "BUSY" } });
    await f.cancel();
    const result = await outcome;
    expect(result).toMatchObject({
      ok: true,
      value: { ...f.ref, status: "unknown", code: "CANCELLED" },
    });
    expect(JSON.stringify(result)).not.toContain("TEST-BODY");
  } finally {
    f.dispose();
  }
});

it("invalidates work when the current connection context changes", async () => {
  const f = setup();
  try {
    const outcome = f.send();
    await f.publishing;
    f.invalidate();
    expect(await outcome).toMatchObject({
      value: { ...f.ref, status: "unknown" },
    });
  } finally {
    f.dispose();
  }
});
