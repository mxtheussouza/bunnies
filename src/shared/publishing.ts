import { closedObject, isManagementInput } from "./management";
import type { SessionRef } from "./session";

export const PUBLISH_CHANNEL = "bunnies:publish";
export const MAX_PUBLISH_BYTES = 1024 * 1024;
export const MAX_PUBLISH_IPC_BYTES = 2 * 1024 * 1024;
export const MAX_PUBLISH_PROPERTIES_BYTES = 4096;
export const MAX_PUBLISH_HEADERS = 64;
export const MAX_PUBLISH_JSON_DEPTH = 16;

export type PublishRef = SessionRef & { operationId: string };
export type PublishHeader = { name: string; value: string | boolean | number };
export type PublishMessage = {
  exchange: string;
  routingKey: string;
  format: "text" | "json";
  body: string;
  contentType: string;
  persistent: boolean;
  messageId?: string;
  correlationId?: string;
  headers: PublishHeader[];
};
export type PublishInput = PublishRef & { message: PublishMessage };
export type PublishCode = keyof typeof publishMessages;
export type PublishOutcome =
  | { status: "confirmed"; code: "ACK" }
  | { status: "unroutable"; code: "NO_ROUTE" }
  | { status: "rejected"; code: "NACK" | "DENIED" | "EXCHANGE_MISSING" }
  | { status: "unknown"; code: "CANCELLED" | "TIMEOUT" | "INTERRUPTED" }
  | {
      status: "notSent";
      code:
        | "CANCELLED"
        | "TIMEOUT"
        | "INTERRUPTED"
        | "UNAVAILABLE"
        | "BUSY"
        | "CHANNEL_PENDING";
    };
export type PublishSnapshot = PublishRef &
  PublishOutcome & { completedAt: string };
export const publishMessages = {
  ACK: "O broker confirmou a publicação.",
  NO_ROUTE: "O broker devolveu a mensagem sem rota.",
  NACK: "O broker rejeitou a publicação. Algumas filas podem ter recebido a mensagem.",
  DENIED: "O broker recusou o acesso de escrita à exchange.",
  EXCHANGE_MISSING: "A exchange não existe no vhost ativo.",
  CANCELLED: "A espera foi cancelada.",
  TIMEOUT: "A publicação excedeu o prazo.",
  INTERRUPTED: "O canal ou a conexão foi interrompido.",
  UNAVAILABLE: "A conexão AMQPS está indisponível para publicar.",
  BUSY: "Aguarde a liberação do canal de publicação.",
  CHANNEL_PENDING:
    "O canal anterior ainda não foi liberado. Aguarde ou reconecte a sessão antes de publicar.",
} as const;

export const publishValidationMessages = {
  exchange: "Informe o nome exato da exchange, com até 255 bytes UTF-8.",
  routingKey: "Use uma chave de roteamento com até 255 bytes UTF-8.",
  contentType: "Informe um content type com até 255 bytes UTF-8.",
  messageId: "Use um messageId com até 255 bytes UTF-8.",
  correlationId: "Use um correlationId com até 255 bytes UTF-8.",
  body: "Use texto UTF-8 válido de até 1 MiB.",
  json: "Informe JSON válido com até 16 níveis.",
  headers: "Use até 64 headers com nomes únicos e valores válidos.",
  properties: "As propriedades e os headers excedem 4 KiB no formato AMQP.",
  envelope: "A mensagem serializada excede 2 MiB no IPC.",
  validation: "Revise os campos da mensagem.",
} as const;
export type PublishValidationError = keyof typeof publishValidationMessages;
const encoder = new TextEncoder();
export const publishBytes = (value: string) => encoder.encode(value).length;
const wellFormed = (value: string) => !/[\uD800-\uDFFF]/u.test(value);
const shortString = (value: unknown): value is string =>
  typeof value === "string" &&
  value.length <= 255 &&
  wellFormed(value) &&
  !value.includes("\0") &&
  publishBytes(value) <= 255;

function validJson(body: string): boolean {
  let depth = 0;
  let quoted = false;
  let escaped = false;
  for (const character of body) {
    if (quoted) {
      if (escaped) escaped = false;
      else if (character === "\\") escaped = true;
      else if (character === '"') quoted = false;
    } else if (character === '"') quoted = true;
    else if (character === "{" || character === "[") {
      if (++depth > MAX_PUBLISH_JSON_DEPTH) return false;
    } else if (character === "}" || character === "]") depth--;
  }
  try {
    JSON.parse(body);
    return true;
  } catch {
    return false;
  }
}

export function validatePublishMessage(
  value: unknown,
): PublishValidationError | undefined {
  if (
    !closedObject(
      value,
      [
        "exchange",
        "routingKey",
        "format",
        "body",
        "contentType",
        "persistent",
        "headers",
      ],
      ["messageId", "correlationId"],
    ) ||
    (value.format !== "text" && value.format !== "json") ||
    typeof value.persistent !== "boolean"
  )
    return "validation";
  for (const field of [
    "exchange",
    "routingKey",
    "contentType",
    "messageId",
    "correlationId",
  ] as const) {
    if (Object.hasOwn(value, field) && !shortString(value[field])) return field;
  }
  if (value.contentType === "") return "contentType";
  const { body, headers } = value;
  if (
    typeof body !== "string" ||
    body.length > MAX_PUBLISH_BYTES ||
    !wellFormed(body) ||
    publishBytes(body) > MAX_PUBLISH_BYTES
  )
    return "body";
  if (value.format === "json" && !validJson(body)) return "json";
  if (!Array.isArray(headers) || headers.length > MAX_PUBLISH_HEADERS)
    return "headers";
  const names = new Set<string>();
  // Frame overhead (8), class/weight/body length/flags (14), delivery mode (1),
  // and the length of the field table (4).
  let bytes = 27;
  for (const field of ["contentType", "messageId", "correlationId"] as const) {
    const property = value[field];
    if (typeof property === "string") bytes += 1 + publishBytes(property);
  }
  for (const header of headers) {
    if (
      !closedObject(header, ["name", "value"]) ||
      !shortString(header.name) ||
      !header.name ||
      names.has(header.name)
    )
      return "headers";
    names.add(header.name);
    bytes += 2 + publishBytes(header.name); // Short name length and value tag.
    const item = header.value;
    if (
      typeof item === "string" &&
      item.length <= MAX_PUBLISH_PROPERTIES_BYTES &&
      wellFormed(item)
    )
      bytes += 4 + publishBytes(item);
    else if (typeof item === "boolean") bytes++;
    else if (
      typeof item === "number" &&
      Number.isFinite(item) &&
      (!Number.isInteger(item) || Number.isSafeInteger(item))
    ) {
      if (!Number.isInteger(item)) bytes += 8;
      else if (item >= -128 && item <= 127) bytes++;
      else if (item >= -32768 && item <= 32767) bytes += 2;
      else if (item >= -2147483648 && item <= 2147483647) bytes += 4;
      else bytes += 8;
    } else return typeof item === "string" ? "properties" : "headers";
  }
  if (bytes > MAX_PUBLISH_PROPERTIES_BYTES) return "properties";
}

export function isPublishInput(value: unknown): value is PublishInput {
  if (
    !closedObject(value, ["sessionId", "generation", "operationId", "message"])
  )
    return false;
  const { message, ...ref } = value;
  return (
    isManagementInput(ref) &&
    validatePublishMessage(message) === undefined &&
    publishBytes(
      JSON.stringify({ command: "publishSessionMessage", input: value }),
    ) <= MAX_PUBLISH_IPC_BYTES
  );
}

export const publishErrors = {
  FORBIDDEN: "Esta janela não pode publicar mensagens.",
  VALIDATION: "Revise os campos e limites da mensagem.",
  UNAVAILABLE: "A operação de publicação está indisponível.",
  UNCERTAIN:
    "A resposta do aplicativo foi interrompida após a solicitação de envio.",
} as const;
export type PublishError = keyof typeof publishErrors;
export type PublishResult<T> =
  | { ok: true; requestId: string; value: T }
  | {
      ok: false;
      requestId: string;
      error: { code: PublishError; message: string };
    };
export type PublishingRequest =
  | { command: "publishSessionMessage"; input: PublishInput }
  | { command: "cancelMessagePublish"; input: PublishRef };
export interface PublishingApi {
  publishSessionMessage(
    input: PublishInput,
  ): Promise<PublishResult<PublishSnapshot>>;
  cancelMessagePublish(input: PublishRef): Promise<PublishResult<undefined>>;
}

export function isPublishSnapshot(
  value: unknown,
  ref: PublishRef,
): value is PublishSnapshot {
  if (
    !closedObject(value, [
      "sessionId",
      "generation",
      "operationId",
      "status",
      "code",
      "completedAt",
    ]) ||
    value.sessionId !== ref.sessionId ||
    value.generation !== ref.generation ||
    value.operationId !== ref.operationId ||
    typeof value.completedAt !== "string" ||
    !/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}\.\d{3}Z$/.test(value.completedAt) ||
    !Number.isFinite(Date.parse(value.completedAt))
  )
    return false;
  switch (value.status) {
    case "confirmed":
      return value.code === "ACK";
    case "unroutable":
      return value.code === "NO_ROUTE";
    case "rejected":
      return (
        value.code === "NACK" ||
        value.code === "DENIED" ||
        value.code === "EXCHANGE_MISSING"
      );
    case "unknown":
      return (
        value.code === "CANCELLED" ||
        value.code === "TIMEOUT" ||
        value.code === "INTERRUPTED"
      );
    case "notSent":
      return (
        value.code === "CANCELLED" ||
        value.code === "TIMEOUT" ||
        value.code === "INTERRUPTED" ||
        value.code === "UNAVAILABLE" ||
        value.code === "BUSY" ||
        value.code === "CHANNEL_PENDING"
      );
    default:
      return false;
  }
}
