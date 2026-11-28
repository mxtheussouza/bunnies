import { EventEmitter } from "node:events";
import type { ConfirmChannel, Connection } from "amqplib/callback_api";
import { describe, expect, it, vi } from "vitest";
import { confirmPublish } from "./confirmPublish";
import type { PublishMessage } from "../../shared/publishing";

const message: PublishMessage = {
  exchange: "events",
  routingKey: "orders",
  format: "text",
  body: "test",
  contentType: "text/plain",
  persistent: false,
  headers: [],
};

function setup() {
  const channel = Object.assign(new EventEmitter(), {
    close: vi.fn(),
    publish: vi.fn(() => false),
  });
  let open!: () => void;
  const connection = Object.assign(new EventEmitter(), {
    createConfirmChannel: (
      callback: (error: Error | null, value: unknown) => void,
    ) => {
      open = () => callback(null, channel);
      return channel as unknown as ConfirmChannel;
    },
  });
  const controller = new AbortController();
  const releaseChannel = vi.fn();
  const outcome = confirmPublish(connection as unknown as Connection, message, {
    signal: controller.signal,
    canSend: () => true,
    releaseChannel,
    markCloseUnconfirmed: vi.fn(),
  });
  return { channel, open, outcome, controller, releaseChannel };
}

describe("confirm publication channel", () => {
  it("waits for drain after ack on a full buffer and never writes a second time", async () => {
    const f = setup();
    const settled = vi.fn();
    void f.outcome.then(settled);
    f.open();
    f.channel.emit("ack", { deliveryTag: 1, multiple: false });
    await Promise.resolve();
    expect(settled).not.toHaveBeenCalled();
    f.channel.emit("drain");
    await expect(f.outcome).resolves.toEqual({
      status: "confirmed",
      code: "ACK",
    });
    expect(f.channel.publish).toHaveBeenCalledTimes(1);
    await Promise.resolve();
    expect(f.channel.close).toHaveBeenCalledOnce();
    expect(f.releaseChannel).not.toHaveBeenCalled();
    f.channel.emit("close");
    expect(f.releaseChannel).toHaveBeenCalledOnce();
  });

  it("preserves an observed return after cancellation while waiting for ack", async () => {
    const f = setup();
    f.open();
    f.channel.emit("return", {
      fields: { replyCode: 312, exchange: "events", routingKey: "orders" },
      content: Buffer.from("test"),
    });
    f.controller.abort();
    await expect(f.outcome).resolves.toEqual({
      status: "unroutable",
      code: "NO_ROUTE",
    });
  });

  it("classifies an unrelated channel failure after publish as uncertain", async () => {
    const f = setup();
    f.open();
    f.channel.emit("ack", { deliveryTag: 2, multiple: false });
    f.channel.emit(
      "error",
      Object.assign(new Error("unrelated"), { code: 403 }),
    );
    f.channel.emit("close");
    await expect(f.outcome).resolves.toEqual({
      status: "unknown",
      code: "INTERRUPTED",
    });
    expect(f.releaseChannel).toHaveBeenCalledOnce();
    expect(f.channel.close).not.toHaveBeenCalled();
  });

  it("closes a channel that opens after cancellation without sending", async () => {
    const f = setup();
    f.controller.abort();
    await expect(f.outcome).resolves.toEqual({
      status: "notSent",
      code: "CANCELLED",
    });
    f.open();
    await Promise.resolve();
    expect(f.channel.publish).not.toHaveBeenCalled();
    expect(f.channel.close).toHaveBeenCalledOnce();
    f.channel.emit("close");
    expect(f.channel.listenerCount("error")).toBe(0);
  });
});
