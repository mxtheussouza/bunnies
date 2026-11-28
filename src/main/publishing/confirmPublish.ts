import type { ConfirmChannel, Connection, Message } from "amqplib/callback_api";
import type { PublishMessage, PublishOutcome } from "../../shared/publishing";
import { AMQPS_CLOSE_TIMEOUT_MS } from "../../shared/connections";

const TOTAL_TIMEOUT_MS = 30_000;
const CONFIRM_TIMEOUT_MS = 10_000;

type StopCode = "CANCELLED" | "TIMEOUT" | "INTERRUPTED" | "UNAVAILABLE";
type PublishOptions = {
  signal: AbortSignal;
  canSend: () => boolean;
  releaseChannel: () => void;
  markCloseUnconfirmed: () => void;
};

function rejection(error: Error): PublishOutcome | undefined {
  const fields = error as Error & {
    code?: number;
    classId?: number;
    methodId?: number;
  };
  if (fields.classId !== 60 || fields.methodId !== 40) return;
  if (fields.code === 403) return { status: "rejected", code: "DENIED" };
  if (fields.code === 404)
    return { status: "rejected", code: "EXCHANGE_MISSING" };
}

export function confirmPublish(
  connection: Connection,
  input: PublishMessage,
  { signal, canSend, releaseChannel, markCloseUnconfirmed }: PublishOptions,
): Promise<PublishOutcome> {
  return new Promise(resolve => {
    let message: PublishMessage | undefined = input;
    let channel: ConfirmChannel | undefined;
    let ready = false;
    let closed = false;
    let settled = false;
    let sent = false;
    let returned = false;
    let blockedBuffer = false;
    let confirmed: PublishOutcome | undefined;
    let timer: ReturnType<typeof setTimeout>;
    let closeDeadline: ReturnType<typeof setTimeout> | undefined;
    let body: Buffer | undefined;

    const clear = () => {
      signal.removeEventListener("abort", onAbort);
      clearTimeout(timer);
      message = undefined;
      body = undefined;
      channel?.removeListener("return", onReturn);
      channel?.removeListener("ack", onAck);
      channel?.removeListener("nack", onNack);
      channel?.removeListener("drain", onDrain);
    };
    const cleanup = () => {
      if (closed) return;
      closed = true;
      clearTimeout(closeDeadline);
      channel?.removeListener("error", onError);
      channel?.removeListener("close", onClose);
      connection.removeListener("close", onClose);
      releaseChannel();
    };
    const closeChannel = () => {
      if (!ready || closed) return;
      ready = false;
      // The slot stays occupied until a close event or connection shutdown.
      try {
        channel?.close();
      } catch {
        // A broker close may already be in progress.
      }
    };
    const finish = (outcome: PublishOutcome) => {
      if (settled) return;
      settled = true;
      clear();
      if (!closed) {
        closeDeadline = setTimeout(
          markCloseUnconfirmed,
          AMQPS_CLOSE_TIMEOUT_MS,
        );
        closeDeadline.unref();
      }
      resolve(outcome);
      // Allow amqplib to finish dispatching the current frame first.
      queueMicrotask(closeChannel);
    };
    const stop = (code: StopCode) => {
      if (confirmed) finish(confirmed);
      else if (returned) finish({ status: "unroutable", code: "NO_ROUTE" });
      else if (sent)
        finish({
          status: "unknown",
          code: code === "UNAVAILABLE" ? "INTERRUPTED" : code,
        });
      else finish({ status: "notSent", code });
    };
    const onAbort = () => stop("CANCELLED");
    const onClose = () => {
      stop("INTERRUPTED");
      cleanup();
    };
    const onError = (error: Error) => {
      const outcome = sent && !returned ? rejection(error) : undefined;
      if (outcome) finish(outcome);
      else stop("INTERRUPTED");
    };
    const onReturn = (result: Message) => {
      if (!sent || !body || !message) return;
      const fields = result.fields as Message["fields"] & {
        replyCode?: number;
      };
      if (
        fields.replyCode !== 312 ||
        fields.exchange !== message.exchange ||
        fields.routingKey !== message.routingKey ||
        !body.equals(result.content)
      ) {
        stop("INTERRUPTED");
        return;
      }
      returned = true;
    };
    // A dedicated confirm channel uses delivery tag 1 for its sole publish.
    const confirm = (deliveryTag: number, outcome: PublishOutcome) => {
      if (!sent || deliveryTag !== 1 || confirmed) return;
      confirmed = returned
        ? { status: "unroutable", code: "NO_ROUTE" }
        : outcome;
      if (!blockedBuffer) finish(confirmed);
    };
    const onAck = ({ deliveryTag }: { deliveryTag: number }) =>
      confirm(deliveryTag, { status: "confirmed", code: "ACK" });
    const onNack = ({ deliveryTag }: { deliveryTag: number }) =>
      confirm(deliveryTag, { status: "rejected", code: "NACK" });
    const onDrain = () => {
      blockedBuffer = false;
      if (confirmed) finish(confirmed);
    };

    if (signal.aborted || !canSend()) {
      stop(signal.aborted ? "CANCELLED" : "UNAVAILABLE");
      cleanup();
      return;
    }
    signal.addEventListener("abort", onAbort, { once: true });
    connection.once("close", onClose);
    const deadline = performance.now() + TOTAL_TIMEOUT_MS;
    timer = setTimeout(() => stop("TIMEOUT"), TOTAL_TIMEOUT_MS);
    let creating = true;
    try {
      channel = connection.createConfirmChannel((error, openedChannel) => {
        if (error) {
          stop("INTERRUPTED");
          // Allocation can be refused synchronously before a channel exists.
          if (creating) cleanup();
          return;
        }
        ready = true;
        if (!message) {
          queueMicrotask(closeChannel);
          return;
        }
        try {
          const headers = Object.fromEntries(
            message.headers.map(({ name, value }) => [name, value]),
          );
          Object.setPrototypeOf(headers, null);
          body = Buffer.from(message.body, "utf8");
          if (!canSend() || signal.aborted || settled) {
            stop(signal.aborted ? "CANCELLED" : "UNAVAILABLE");
            return;
          }
          const remaining = deadline - performance.now();
          if (remaining <= 0) {
            stop("TIMEOUT");
            return;
          }
          clearTimeout(timer);
          timer = setTimeout(
            () => stop("TIMEOUT"),
            Math.min(remaining, CONFIRM_TIMEOUT_MS),
          );
          sent = true;
          blockedBuffer = !openedChannel.publish(
            message.exchange,
            message.routingKey,
            body,
            {
              mandatory: true,
              contentType: message.contentType,
              persistent: message.persistent,
              messageId: message.messageId,
              correlationId: message.correlationId,
              headers,
            },
          );
        } catch {
          stop("INTERRUPTED");
        }
      });
      if (closed) return;
      channel.on("error", onError);
      channel.once("close", onClose);
      channel.on("return", onReturn);
      channel.on("ack", onAck);
      channel.on("nack", onNack);
      channel.on("drain", onDrain);
    } catch {
      stop("INTERRUPTED");
      cleanup();
    } finally {
      creating = false;
    }
  });
}
