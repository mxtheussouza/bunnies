import React from "react";
import {
  isPublishInput,
  MAX_PUBLISH_BYTES,
  MAX_PUBLISH_HEADERS,
  publishBytes,
  publishErrors,
  publishMessages,
  publishValidationMessages,
  validatePublishMessage,
  type PublishInput,
  type PublishMessage,
  type PublishRef,
  type PublishSnapshot,
  type PublishValidationError,
} from "../../shared/publishing";
import { environmentLabels } from "../../shared/profiles";
import type { SessionSnapshot } from "../../shared/session";
import { useSession } from "../shell/SessionProvider";
import Button from "../components/Button";
import StatusMessage from "../components/StatusMessage";
import "./publish.scss";

type DraftHeader = {
  id: string;
  name: string;
  kind: "string" | "number" | "boolean";
  value: string;
};
type Draft = Omit<PublishMessage, "headers"> & {
  standard: boolean;
  headers: DraftHeader[];
};
const defaultDraft: Draft = {
  standard: false,
  exchange: "",
  routingKey: "",
  format: "text",
  body: "",
  contentType: "text/plain",
  persistent: false,
  messageId: "",
  correlationId: "",
  headers: [],
};
type Context = {
  ref: PublishRef;
  profile: NonNullable<SessionSnapshot["profile"]>;
  exchange: string;
  routingKey: string;
};
type Feedback = {
  context: Context;
  description: string;
  status: PublishSnapshot["status"];
  duplicate: boolean;
  completedAt?: string;
};
type Review =
  | {
      kind: "publish";
      input: PublishInput;
      context: Context;
      duplicate: boolean;
    }
  | { kind: "leave"; navigate: () => void };

export function publicationAvailable(state: SessionSnapshot) {
  return (
    state.desired &&
    !state.paused &&
    !state.switching &&
    !state.stopping &&
    !state.amqps.checking &&
    state.amqps.phase === "available" &&
    state.flow !== "blocked"
  );
}

export type PublishNavigation = {
  leave(navigate: () => void): void;
};

function Destination({ context }: { context: Context }) {
  const { profile, exchange, routingKey } = context;
  return (
    <dl className="publish-target">
      <dt>Ambiente</dt>
      <dd>
        {profile.environment === "production" && (
          <span aria-hidden="true">⚠ </span>
        )}
        {environmentLabels[profile.environment]}
      </dd>
      <dt>Conexão</dt>
      <dd>
        <bdi>{profile.name}</bdi>
      </dd>
      <dt>Vhost</dt>
      <dd>
        <bdi>{profile.vhost}</bdi>
      </dd>
      <dt>Exchange</dt>
      <dd>{exchange ? <bdi>{exchange}</bdi> : "Padrão (nome vazio)"}</dd>
      <dt>Routing key</dt>
      <dd>{routingKey ? <bdi>{routingKey}</bdi> : "Vazia"}</dd>
    </dl>
  );
}

const titles: Record<Feedback["status"], string> = {
  confirmed: "Publicação confirmada",
  unroutable: "Mensagem sem rota",
  rejected: "Publicação rejeitada",
  unknown: "Resultado incerto",
  notSent: "Mensagem não enviada",
};

export default function Publish({
  active,
  exchange,
  navigation,
}: {
  active: boolean;
  exchange: string | undefined;
  navigation: React.Ref<PublishNavigation>;
}) {
  const { state } = useSession();
  const [draft, setDraft] = React.useState(defaultDraft);
  const [validation, setValidation] = React.useState<PublishValidationError>();
  const [busy, setBusy] = React.useState(false);
  const [dirty, setDirty] = React.useState(false);
  const [review, setReview] = React.useState<Review>();
  const [feedback, setFeedback] = React.useState<Feedback>();
  const [acknowledged, setAcknowledged] = React.useState(false);
  const pending = React.useRef<PublishRef>(undefined);
  const form = React.useRef<HTMLFormElement>(null);
  const dialog = React.useRef<HTMLDialogElement>(null);
  const restoreFocus = React.useRef<HTMLElement>(null);
  const resultRegion = React.useRef<HTMLDivElement>(null);
  const sendButton = React.useRef<HTMLButtonElement>(null);
  const sendAvailable =
    publicationAvailable(state) && !!state.profile && !!state.sessionId;
  const needsAcknowledgement = feedback?.duplicate && !acknowledged;
  const bodyBytes = React.useMemo(() => publishBytes(draft.body), [draft.body]);
  const sameContext = (ref: PublishRef) =>
    ref.sessionId === state.sessionId && ref.generation === state.generation;

  React.useLayoutEffect(() => {
    if (active && exchange !== undefined) {
      setDraft({ ...defaultDraft, exchange, standard: exchange === "" });
      setDirty(false);
      setValidation(undefined);
    }
  }, [active, exchange]);

  React.useEffect(() => {
    if (!review || !dialog.current) return;
    const element = dialog.current;
    restoreFocus.current =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;
    element.showModal();
    return () => {
      if (element.open) element.close();
      restoreFocus.current?.focus();
    };
  }, [review]);

  React.useEffect(() => {
    if (active && feedback) resultRegion.current?.focus();
  }, [active, feedback]);
  React.useEffect(() => {
    if (active && acknowledged) sendButton.current?.focus();
  }, [active, acknowledged]);

  React.useImperativeHandle(
    navigation,
    () => ({
      leave(navigate) {
        if (dirty || pending.current) setReview({ kind: "leave", navigate });
        else navigate();
      },
    }),
    [dirty],
  );

  function change<K extends keyof Draft>(field: K, value: Draft[K]) {
    setDraft(current => ({ ...current, [field]: value }));
    setDirty(true);
    setValidation(undefined);
  }

  function changeHeader(index: number, value: Partial<DraftHeader>) {
    change(
      "headers",
      draft.headers.map((header, i) =>
        i === index ? { ...header, ...value } : header,
      ),
    );
  }

  function cancel(ref = pending.current) {
    if (ref)
      void window.bunnies.cancelMessagePublish(ref).catch(() => undefined);
  }

  function showValidation(error: PublishValidationError) {
    setValidation(error);
    const field =
      error === "json" ? "body" : error === "properties" ? "headers" : error;
    const target = form.current?.querySelector<HTMLElement>(
      `[data-field="${field}"]`,
    );
    (target ?? form.current)?.focus();
  }

  function onSubmit(event: React.FormEvent) {
    event.preventDefault();
    if (
      !sendAvailable ||
      !state.profile ||
      !state.sessionId ||
      pending.current ||
      review ||
      needsAcknowledgement
    )
      return;
    if (!draft.standard && !draft.exchange) return showValidation("exchange");
    const message: PublishMessage = {
      exchange: draft.standard ? "" : draft.exchange,
      routingKey: draft.routingKey,
      format: draft.format,
      body: draft.body,
      contentType: draft.contentType,
      persistent: draft.persistent,
      ...(draft.messageId ? { messageId: draft.messageId } : {}),
      ...(draft.correlationId ? { correlationId: draft.correlationId } : {}),
      headers: draft.headers.map(({ name, kind, value }) => ({
        name,
        value:
          kind === "boolean"
            ? value === "true"
            : kind === "number"
              ? value.trim()
                ? Number(value)
                : NaN
              : value,
      })),
    };
    const problem = validatePublishMessage(message);
    if (problem) return showValidation(problem);
    const ref = {
      sessionId: state.sessionId,
      generation: state.generation,
      operationId: crypto.randomUUID(),
    };
    const input = { ...ref, message };
    if (!isPublishInput(input)) return showValidation("envelope");
    const context = {
      ref,
      profile: state.profile,
      exchange: message.exchange,
      routingKey: message.routingKey,
    };
    const duplicate = feedback?.duplicate === true;
    if (state.profile.environment === "production" || duplicate)
      setReview({ kind: "publish", context, input, duplicate });
    else void publish(input, context);
  }

  async function publish(input: PublishInput, context: Context) {
    if (pending.current || !sendAvailable || !sameContext(input)) {
      setFeedback({
        context,
        description: publishMessages.UNAVAILABLE,
        status: "notSent",
        duplicate: false,
      });
      return;
    }
    pending.current = context.ref;
    setBusy(true);
    setAcknowledged(false);
    try {
      const result = await window.bunnies.publishSessionMessage(input);
      if (result.ok) {
        const { status, code, completedAt } = result.value;
        setFeedback({
          context,
          status,
          completedAt,
          description: publishMessages[code],
          duplicate:
            status === "unknown" ||
            code === "NACK" ||
            (feedback?.duplicate === true && status === "notSent"),
        });
        if (status === "confirmed") setDirty(false);
      } else {
        const duplicate = result.error.code === "UNCERTAIN";
        setFeedback({
          context,
          status: duplicate ? "unknown" : "notSent",
          description: result.error.message,
          duplicate: duplicate || feedback?.duplicate === true,
        });
      }
    } catch {
      setFeedback({
        context,
        description: publishErrors.UNCERTAIN,
        status: "unknown",
        duplicate: true,
      });
    } finally {
      pending.current = undefined;
      setBusy(false);
    }
  }

  function confirmReview() {
    if (!review) return;
    setReview(undefined);
    if (review.kind === "publish") {
      void publish(review.input, review.context);
    } else {
      cancel();
      setDirty(false);
      setDraft(defaultDraft);
      setValidation(undefined);
      review.navigate();
    }
  }

  function invalid(...errors: PublishValidationError[]) {
    if (!validation || !errors.includes(validation)) return {};
    return { "aria-invalid": true, "aria-describedby": "publish-field-error" };
  }

  return (
    <>
      {active && (
        <section className="publish-workspace" aria-label="Publicar mensagem">
          {!sendAvailable && (
            <StatusMessage title="Publicação indisponível">
              {state.flow === "blocked"
                ? "O RabbitMQ bloqueou publicações nesta conexão."
                : "Ative uma sessão AMQPS disponível para enviar."}
            </StatusMessage>
          )}
          {state.profile?.environment === "production" && (
            <p className="publish-production">⚠ Produção</p>
          )}
          <form
            ref={form}
            className="publish-form"
            onSubmit={onSubmit}
            tabIndex={-1}
          >
            <fieldset disabled={busy} className="publish-fields">
              <legend>Destino</legend>
              <label>
                Exchange
                <select
                  aria-label="Exchange"
                  value={draft.standard ? "standard" : "named"}
                  onChange={event =>
                    change("standard", event.target.value === "standard")
                  }
                >
                  <option value="named">Nomeada</option>
                  <option value="standard">Padrão (nome vazio)</option>
                </select>
              </label>
              {!draft.standard && (
                <label>
                  Nome da exchange
                  <input
                    value={draft.exchange}
                    maxLength={255}
                    data-field="exchange"
                    {...invalid("exchange")}
                    onChange={event => change("exchange", event.target.value)}
                  />
                </label>
              )}
              <label>
                Routing key
                <input
                  value={draft.routingKey}
                  maxLength={255}
                  data-field="routingKey"
                  {...invalid("routingKey")}
                  onChange={event => change("routingKey", event.target.value)}
                />
              </label>
            </fieldset>
            <fieldset disabled={busy} className="publish-fields">
              <legend>Mensagem</legend>
              <label>
                Formato
                <select
                  aria-label="Formato"
                  value={draft.format}
                  onChange={event => {
                    const format =
                      event.target.value === "json" ? "json" : "text";
                    if (
                      draft.contentType === "text/plain" ||
                      draft.contentType === "application/json"
                    )
                      change(
                        "contentType",
                        format === "json" ? "application/json" : "text/plain",
                      );
                    change("format", format);
                  }}
                >
                  <option value="text">Texto</option>
                  <option value="json">JSON</option>
                </select>
              </label>
              <label className="publish-wide">
                Payload
                <textarea
                  value={draft.body}
                  rows={7}
                  maxLength={MAX_PUBLISH_BYTES}
                  data-field="body"
                  {...invalid("body", "json")}
                  onChange={event => change("body", event.target.value)}
                  spellCheck={false}
                />
              </label>
              <p className="publish-note publish-wide">
                {bodyBytes.toLocaleString("pt-BR")} / 1.048.576 bytes UTF-8
              </p>
              <label>
                Content type
                <input
                  value={draft.contentType}
                  maxLength={255}
                  data-field="contentType"
                  {...invalid("contentType")}
                  onChange={event => change("contentType", event.target.value)}
                />
              </label>
              <label className="publish-checkbox">
                <input
                  type="checkbox"
                  checked={draft.persistent}
                  onChange={event => change("persistent", event.target.checked)}
                />{" "}
                Persistente
              </label>
              <label>
                Message ID (opcional)
                <input
                  value={draft.messageId}
                  maxLength={255}
                  data-field="messageId"
                  {...invalid("messageId")}
                  onChange={event => change("messageId", event.target.value)}
                />
              </label>
              <label>
                Correlation ID (opcional)
                <input
                  value={draft.correlationId}
                  maxLength={255}
                  data-field="correlationId"
                  {...invalid("correlationId")}
                  onChange={event =>
                    change("correlationId", event.target.value)
                  }
                />
              </label>
            </fieldset>
            <fieldset
              disabled={busy}
              className="publish-fields"
              {...invalid("headers", "properties")}
            >
              <legend>Headers</legend>
              {draft.headers.map((header, index) => (
                <div
                  className="publish-header publish-wide"
                  key={header.id}
                  role="group"
                  aria-label={`Header ${index + 1}`}
                >
                  <label>
                    Nome
                    <input
                      value={header.name}
                      maxLength={255}
                      onChange={event =>
                        changeHeader(index, { name: event.target.value })
                      }
                    />
                  </label>
                  <label>
                    Tipo
                    <select
                      aria-label="Tipo"
                      value={header.kind}
                      onChange={event => {
                        const kind = event.target.value as DraftHeader["kind"];
                        changeHeader(index, {
                          kind,
                          value: kind === "boolean" ? "false" : "",
                        });
                      }}
                    >
                      <option value="string">Texto</option>
                      <option value="number">Número</option>
                      <option value="boolean">Booleano</option>
                    </select>
                  </label>
                  <label>
                    Valor
                    {header.kind === "boolean" ? (
                      <select
                        aria-label="Valor"
                        value={header.value}
                        onChange={event =>
                          changeHeader(index, { value: event.target.value })
                        }
                      >
                        <option value="false">Falso</option>
                        <option value="true">Verdadeiro</option>
                      </select>
                    ) : (
                      <input
                        value={header.value}
                        maxLength={4096}
                        onChange={event =>
                          changeHeader(index, { value: event.target.value })
                        }
                      />
                    )}
                  </label>
                  <Button
                    aria-label={`Remover header ${index + 1}`}
                    onClick={() =>
                      change(
                        "headers",
                        draft.headers.filter((_, i) => i !== index),
                      )
                    }
                  >
                    Remover
                  </Button>
                </div>
              ))}
              <Button
                data-field="headers"
                disabled={draft.headers.length >= MAX_PUBLISH_HEADERS}
                onClick={() =>
                  change("headers", [
                    ...draft.headers,
                    {
                      id: crypto.randomUUID(),
                      name: "",
                      kind: "string",
                      value: "",
                    },
                  ])
                }
              >
                Adicionar header
              </Button>
            </fieldset>
            {validation && (
              <p id="publish-field-error" role="alert">
                {publishValidationMessages[validation]}
              </p>
            )}
            <div className="publish-actions">
              <Button
                ref={sendButton}
                type="submit"
                variant="primary"
                disabled={!sendAvailable || busy || !!needsAcknowledgement}
              >
                {state.profile?.environment === "production" ||
                feedback?.duplicate
                  ? "Revisar publicação"
                  : "Publicar mensagem"}
              </Button>
              {busy && (
                <Button onClick={() => cancel()}>Cancelar espera</Button>
              )}
            </div>
            {busy && <p role="status">Aguardando confirmação do RabbitMQ…</p>}
          </form>
        </section>
      )}
      {feedback && (active || (feedback.duplicate && !acknowledged)) && (
        <div ref={resultRegion} className="publish-result" tabIndex={-1}>
          <StatusMessage
            tone={feedback.status === "confirmed" ? "info" : "warning"}
            title={titles[feedback.status]}
          >
            {feedback.description}
            {feedback.status === "unknown" &&
              " A mensagem pode ter sido enviada."}
            {feedback.status === "confirmed" &&
              " O processamento pelo consumidor tem confirmação própria."}
            {feedback.duplicate &&
              " Uma nova publicação pode duplicar a mensagem."}
          </StatusMessage>
          <Destination context={feedback.context} />
          {!sameContext(feedback.context.ref) && (
            <p>Resultado de uma sessão anterior.</p>
          )}
          {feedback.completedAt && (
            <time dateTime={feedback.completedAt}>
              {new Date(feedback.completedAt).toLocaleString("pt-BR")}
            </time>
          )}
          {feedback.duplicate && !acknowledged && (
            <Button onClick={() => setAcknowledged(true)}>
              Reconhecer resultado
            </Button>
          )}
        </div>
      )}
      <dialog
        ref={dialog}
        className="publish-review"
        aria-labelledby="publish-review-title"
        onCancel={event => {
          event.preventDefault();
          setReview(undefined);
        }}
      >
        {review && (
          <>
            <h2 id="publish-review-title">
              {review.kind === "publish"
                ? "Revisar publicação"
                : "Sair do publicador?"}
            </h2>
            {review.kind === "publish" ? (
              <>
                <Destination context={review.context} />
                {review.duplicate && (
                  <p>
                    O envio anterior pode ter alcançado uma ou mais filas.
                    Enviar novamente pode duplicar a mensagem.
                  </p>
                )}
                {!sendAvailable || !sameContext(review.input) ? (
                  <p role="status">
                    A sessão mudou. Revise o destino no formulário.
                  </p>
                ) : null}
              </>
            ) : (
              <p>
                {busy
                  ? "A espera será cancelada. Uma mensagem já enviada pode chegar ao destino."
                  : "As alterações do rascunho serão descartadas."}
              </p>
            )}
            <div className="publish-actions">
              <Button autoFocus onClick={() => setReview(undefined)}>
                {review.kind === "publish"
                  ? "Voltar ao editor"
                  : "Continuar editando"}
              </Button>
              <Button
                variant="primary"
                disabled={
                  review.kind === "publish" &&
                  (!sendAvailable || !sameContext(review.input))
                }
                onClick={confirmReview}
              >
                {review.kind === "publish"
                  ? "Confirmar publicação"
                  : busy
                    ? "Cancelar espera e sair"
                    : "Descartar e sair"}
              </Button>
            </div>
          </>
        )}
      </dialog>
    </>
  );
}
