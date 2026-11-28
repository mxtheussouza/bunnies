import React from "react";
import {
  isQueueOverviewSnapshot,
  managementErrors,
  type ManagementInput,
  type QueueOverviewSnapshot,
} from "../../shared/management";
import Button from "../components/Button";
import StatusMessage from "../components/StatusMessage";
import type { LocalPage } from "../shell/NavigationSidebar";
import { useSession } from "../shell/SessionProvider";
import "./overview.scss";

type Props = { onNavigate(page: LocalPage): void };
type Failure = { code: keyof typeof managementErrors; at: string };
const terminalErrors = new Set([
  "AUTH",
  "DENIED",
  "NOT_FOUND",
  "RATE_LIMIT",
  "TLS",
  "REDIRECT",
  "RESPONSE",
  "LIMIT",
  "QUEUE_SEGMENT",
  "QUEUE_LIST_ROUTE",
]);

export default function Overview({ onNavigate }: Props) {
  const { state } = useSession();
  const [foreground, setForeground] = React.useState(
    () => document.visibilityState === "visible" && document.hasFocus(),
  );
  const [automatic, setAutomatic] = React.useState(true);
  const [snapshot, setSnapshot] = React.useState<QueueOverviewSnapshot>();
  const [failure, setFailure] = React.useState<Failure>();
  const [finishedAt, setFinishedAt] = React.useState<number>();
  const [cooldown, setCooldown] = React.useState(false);
  const [running, setRunning] = React.useState(false);
  const active = React.useRef<ManagementInput | null>(null);
  const mounted = React.useRef(false);
  const context = `${state.sessionId}:${state.generation}:${state.profile?.vhost ?? ""}`;
  const eligible =
    state.desired &&
    !state.stopping &&
    !state.switching &&
    state.amqps.error !== "AMQP_REMOTE_UNCONFIRMED" &&
    !state.paused &&
    foreground &&
    state.https.phase === "available";
  const terminal = !!failure && terminalErrors.has(failure.code);

  React.useEffect(() => {
    mounted.current = true;
    setSnapshot(undefined);
    setFailure(undefined);
    setFinishedAt(undefined);
    return () => {
      mounted.current = false;
      const operation = active.current;
      active.current = null;
      if (operation)
        void window.bunnies
          .cancelManagementRead(operation)
          .catch(() => undefined);
    };
  }, [context]);

  React.useEffect(() => {
    if (state.desired && !state.stopping) return;
    setSnapshot(undefined);
    setFailure(undefined);
  }, [state.desired, state.stopping]);

  React.useEffect(() => {
    const updateForeground = () =>
      setForeground(
        document.visibilityState === "visible" && document.hasFocus(),
      );
    window.addEventListener("focus", updateForeground);
    window.addEventListener("blur", updateForeground);
    document.addEventListener("visibilitychange", updateForeground);
    return () => {
      window.removeEventListener("focus", updateForeground);
      window.removeEventListener("blur", updateForeground);
      document.removeEventListener("visibilitychange", updateForeground);
    };
  }, []);

  React.useEffect(() => {
    if (finishedAt === undefined) {
      setCooldown(false);
      return;
    }
    const delay = Math.max(0, 5000 - (Date.now() - finishedAt));
    setCooldown(delay > 0);
    const timer = window.setTimeout(() => setCooldown(false), delay);
    return () => window.clearTimeout(timer);
  }, [finishedAt]);

  React.useEffect(() => {
    if (eligible) return;
    const operation = active.current;
    if (!operation) return;
    active.current = null;
    setRunning(false);
    void window.bunnies.cancelManagementRead(operation).catch(() => undefined);
  }, [eligible]);

  const refresh = React.useCallback(
    async (manual: boolean) => {
      if (!eligible || !state.sessionId || active.current) return;
      if (manual) setFailure(undefined);
      const input = {
        sessionId: state.sessionId,
        generation: state.generation,
        operationId: crypto.randomUUID(),
      };
      active.current = input;
      setCooldown(true);
      setRunning(true);
      try {
        const result = await window.bunnies.getSessionOverview(input);
        if (!mounted.current || active.current !== input) return;
        if (result.ok && isQueueOverviewSnapshot(result.value)) {
          if (
            result.value.sessionId !== state.sessionId ||
            result.value.generation !== state.generation ||
            result.value.vhost !== state.profile?.vhost
          ) {
            setSnapshot(undefined);
            setFailure({ code: "RESPONSE", at: new Date().toISOString() });
            return;
          }
          setSnapshot(result.value);
          setFailure(undefined);
        } else if (!result.ok) {
          if (terminalErrors.has(result.error.code)) setSnapshot(undefined);
          setFailure({ code: result.error.code, at: new Date().toISOString() });
        } else {
          setFailure({ code: "RESPONSE", at: new Date().toISOString() });
        }
      } catch {
        if (mounted.current && active.current === input)
          setFailure({ code: "UNAVAILABLE", at: new Date().toISOString() });
      } finally {
        if (mounted.current && active.current === input) {
          active.current = null;
          setFinishedAt(Date.now());
          setRunning(false);
        }
      }
    },
    [eligible, state.sessionId, state.generation, state.profile?.vhost],
  );

  React.useEffect(() => {
    if (!eligible || !automatic || running || terminal) return;
    const delay =
      finishedAt === undefined
        ? 0
        : Math.max(0, 5000 - (Date.now() - finishedAt));
    const timer = window.setTimeout(() => void refresh(false), delay);
    return () => window.clearTimeout(timer);
  }, [eligible, automatic, running, terminal, finishedAt, context, refresh]);

  async function cancel() {
    const operation = active.current;
    if (operation)
      await window.bunnies
        .cancelManagementRead(operation)
        .catch(() => undefined);
  }

  const currentSnapshot =
    state.desired &&
    !state.stopping &&
    snapshot?.sessionId === state.sessionId &&
    snapshot.generation === state.generation &&
    snapshot.vhost === state.profile?.vhost
      ? snapshot
      : undefined;
  const stale = !!currentSnapshot && (!!failure || !eligible || !automatic);

  return (
    <section className="overview" aria-label="Visão geral do vhost">
      <div className="overview-context">
        <p>
          <strong>Perfil</strong> {state.profile?.name ?? "—"}
        </p>
        <p>
          <strong>Vhost</strong> <bdi>{state.profile?.vhost ?? "—"}</bdi>
        </p>
        <p>
          <strong>Ambiente</strong>{" "}
          {state.profile?.environment === "production"
            ? "⚠ Produção"
            : (state.profile?.environment ?? "—")}
        </p>
        <p>
          <strong>HTTPS</strong>{" "}
          {state.https.phase === "available" ? "Verificado" : "Indisponível"}
          {" · "}
          <strong>AMQPS</strong>{" "}
          {state.amqps.phase === "available" || state.amqps.phase === "blocked"
            ? "Conectado"
            : "Indisponível"}
        </p>
      </div>

      {!eligible && (
        <StatusMessage title="Visão geral indisponível">
          {state.switching || state.amqps.error === "AMQP_REMOTE_UNCONFIRMED"
            ? "Aguarde uma troca de vhost segura."
            : state.paused || !foreground
              ? "Volte à janela ativa para consultar."
              : "Conecte uma sessão com HTTPS disponível em Conexões."}
        </StatusMessage>
      )}

      <div className="overview-controls">
        <label>
          <input
            type="checkbox"
            checked={automatic}
            onChange={event => setAutomatic(event.target.checked)}
          />
          Atualização automática a cada 5 segundos
        </label>
        <Button
          variant="primary"
          disabled={!eligible || running || cooldown}
          onClick={() => void refresh(true)}
        >
          Atualizar agora
        </Button>
        {running && (
          <Button onClick={() => void cancel()}>Cancelar consulta</Button>
        )}
        <Button onClick={() => onNavigate("queues")}>Abrir Filas</Button>
        <Button onClick={() => onNavigate("connections")}>
          Abrir Conexões
        </Button>
      </div>

      {running && <p role="status">Consultando filas visíveis neste vhost…</p>}
      {failure && (
        <StatusMessage
          tone={terminal ? "danger" : "warning"}
          title={managementErrors[failure.code]}
        >
          Falha às {new Date(failure.at).toLocaleTimeString("pt-BR")}.
          {currentSnapshot && " O último resultado está desatualizado."}
          {terminal &&
            " Atualize manualmente após revisar o acesso ou o endpoint."}
        </StatusMessage>
      )}
      {!currentSnapshot && !running && !failure && eligible && (
        <p role="status">Aguardando a primeira leitura…</p>
      )}

      {currentSnapshot && (
        <>
          <p className="overview-source">
            Fonte: HTTPS Management · leitura concluída{" "}
            <time dateTime={currentSnapshot.checkedAt}>
              {new Date(currentSnapshot.checkedAt).toLocaleString("pt-BR")}
            </time>
            {stale && <strong> · Desatualizado</strong>}
          </p>
          <dl className="overview-metrics">
            <Metric
              label="Filas visíveis no vhost"
              value={currentSnapshot.totalQueues}
            />
            <Metric
              label="Mensagens prontas"
              metric={currentSnapshot.ready}
              returnedRows={currentSnapshot.coverage.returnedRows}
              totalRows={currentSnapshot.coverage.totalRows}
            />
            <Metric
              label="Entregues sem confirmação"
              metric={currentSnapshot.unacknowledged}
              returnedRows={currentSnapshot.coverage.returnedRows}
              totalRows={currentSnapshot.coverage.totalRows}
            />
            <Metric
              label="Consumidores nas filas"
              metric={currentSnapshot.consumers}
              returnedRows={currentSnapshot.coverage.returnedRows}
              totalRows={currentSnapshot.coverage.totalRows}
            />
          </dl>
          <p className="overview-coverage">
            Cobertura da primeira página:{" "}
            {currentSnapshot.coverage.returnedRows} de{" "}
            {currentSnapshot.coverage.totalRows} filas consultadas.
            {!currentSnapshot.coverage.complete &&
              " As somas estão indisponíveis por cobertura parcial."}
          </p>
          <section aria-labelledby="overview-priority-title">
            <h2 id="overview-priority-title">Filas com mensagens prontas</h2>
            <p>
              Ranking relativo às filas consultadas com essa métrica disponível
              ({currentSnapshot.ready.availableRows} de{" "}
              {currentSnapshot.coverage.returnedRows}).
            </p>
            {currentSnapshot.priorityQueues.length ? (
              <ul className="overview-priority-list">
                {currentSnapshot.priorityQueues.map(queue => (
                  <li key={queue.name}>
                    <bdi>{queue.name}</bdi>
                    <span>{queue.ready} prontas</span>
                  </li>
                ))}
              </ul>
            ) : (
              <p>
                {currentSnapshot.totalQueues === 0
                  ? "Nenhuma fila visível neste vhost."
                  : currentSnapshot.ready.availableRows === 0
                    ? "A métrica de mensagens prontas não está disponível nas filas consultadas."
                    : "Nenhuma fila consultada informa mensagens prontas acima de zero."}
              </p>
            )}
          </section>
        </>
      )}
    </section>
  );
}

function Metric({
  label,
  value,
  metric,
  returnedRows = 0,
  totalRows = returnedRows,
}: {
  label: string;
  value?: number;
  metric?: { value: number | null; availableRows: number };
  returnedRows?: number;
  totalRows?: number;
}) {
  return (
    <div>
      <dt>{label}</dt>
      <dd>
        {value ??
          (metric?.value === null ? "Indisponível" : (metric?.value ?? "—"))}
        {metric && (
          <small>
            {metric.value === null
              ? `Disponível em ${metric.availableRows} de ${returnedRows} filas consultadas`
              : `Cobertura completa · ${totalRows} filas`}
          </small>
        )}
      </dd>
    </div>
  );
}
