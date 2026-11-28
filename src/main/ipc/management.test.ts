// @vitest-environment node
import { describe, expect, it, vi } from "vitest";
import { randomUUID } from "node:crypto";
import type { BrowserWindow, IpcMainInvokeEvent } from "electron";
import { APP_URL } from "../security/desktopPolicy";
import type { ManagementService } from "../management/service";
const mock = vi.hoisted(() => ({
  handler: undefined as
    | undefined
    | ((event: IpcMainInvokeEvent, input: unknown) => Promise<unknown>),
  remove: vi.fn(),
  message: vi.fn(),
}));
vi.mock("electron", () => ({
  dialog: { showMessageBox: mock.message },
  ipcMain: {
    handle: (_name: string, fn: typeof mock.handler) => {
      mock.handler = fn;
    },
    removeHandler: mock.remove,
  },
}));
import { registerManagementIpc } from "./management";
function fixture() {
  const frame = { url: APP_URL },
    contents = { id: 42, mainFrame: frame };
  const window = {
    webContents: contents,
    isDestroyed: () => false,
    isFocused: vi.fn(() => true),
    isVisible: () => true,
    isMinimized: () => false,
    on: vi.fn(),
    removeListener: vi.fn(),
  };
  const service = {
    execute: vi.fn(async () => undefined),
    getSessionOverview: vi.fn(async (_owner, input) => ({
      ...input,
      kind: "queueOverviewSnapshot",
      source: "https-management",
      checkedAt: "2027-01-28T12:00:00.000Z",
      vhost: "/",
      totalQueues: 0,
      coverage: { returnedRows: 0, totalRows: 0, complete: true },
      ready: { value: null, availableRows: 0 },
      unacknowledged: { value: null, availableRows: 0 },
      consumers: { value: null, availableRows: 0 },
      priorityQueues: [],
    })),
    cancel: vi.fn(() => undefined),
    purgeQueue: vi.fn<ManagementService["purgeQueue"]>(),
    declareExchange: vi.fn<ManagementService["declareExchange"]>(),
  };
  const dispose = registerManagementIpc(
    () => window as unknown as BrowserWindow,
    APP_URL,
    service as unknown as ManagementService,
  );
  const event = {
    sender: contents,
    senderFrame: frame,
  } as unknown as IpcMainInvokeEvent;
  const input = {
    sessionId: randomUUID(),
    generation: 1,
    operationId: randomUUID(),
  };
  const call = (value: unknown, e = event) =>
    mock.handler!(e, value) as Promise<{
      ok: boolean;
      error?: { code: string };
    }>;
  return { frame, window, service, call, event, input, dispose };
}
describe("management IPC exact frame authority", () => {
  it("routes overview only from the focused trusted window", async () => {
    const f = fixture();
    const result = await f.call({
      command: "getSessionOverview",
      input: f.input,
    });
    expect(result.ok).toBe(true);
    expect(f.service.getSessionOverview).toHaveBeenCalledWith(42, f.input);
    expect(f.service.execute).not.toHaveBeenCalled();
    expect(f.window.on).toHaveBeenCalledWith("blur", expect.any(Function));
    f.window.isFocused.mockReturnValue(false);
    expect(
      (await f.call({ command: "getSessionOverview", input: f.input })).error
        ?.code,
    ).toBe("UNAVAILABLE");
    expect(f.service.getSessionOverview).toHaveBeenCalledTimes(1);
    f.dispose();
  });

  it("denies foreign frames and unknown fields before effects", async () => {
    const f = fixture();
    for (const e of [
      { ...f.event, sender: {} },
      { ...f.event, senderFrame: { url: APP_URL } },
      { ...f.event, senderFrame: null },
    ])
      expect(
        (
          await f.call(
            { command: "getBrokerInfo", input: f.input },
            e as IpcMainInvokeEvent,
          )
        ).error?.code,
      ).toBe("FORBIDDEN");
    expect(
      (
        await f.call({
          command: "listSessionVhosts",
          input: { ...f.input, page: 1 },
        })
      ).error?.code,
    ).toBe("VALIDATION");
    expect(f.service.execute).not.toHaveBeenCalled();
    f.dispose();
  });
  it("routes named operations and revalidates authority after asynchronous work", async () => {
    const f = fixture();
    let finish!: () => void;
    f.service.execute.mockImplementationOnce(
      () =>
        new Promise(resolve => {
          finish = () => resolve(undefined);
        }),
    );
    const p = f.call({ command: "listSessionVhosts", input: f.input });
    f.frame.url = "https://outside.invalid";
    finish();
    expect((await p).error?.code).toBe("FORBIDDEN");
    expect(f.service.execute).toHaveBeenCalledWith(42, f.input, "vhosts");
    f.frame.url = APP_URL;
    expect(
      (await f.call({ command: "cancelManagementRead", input: f.input })).ok,
    ).toBe(true);
    expect(f.service.cancel).toHaveBeenCalledWith(42, f.input);
    f.dispose();
  });
});

it("rejects renderer-supplied confirmation, options and context for a purge", async () => {
  const f = fixture();
  const input = { ...f.input, name: "fila" };
  for (const extra of [
    { confirmed: true },
    { vhost: "other" },
    { url: "https://outside.invalid" },
    { generation: 0 },
    { operationId: "invalid" },
    { method: "DELETE" },
  ])
    expect(
      (
        await f.call({
          command: "purgeSessionQueue",
          input: { ...input, ...extra },
        })
      ).error?.code,
    ).toBe("VALIDATION");
  await f.call({ command: "cancelQueuePurge", input: f.input });
  expect(f.service.cancel).toHaveBeenCalledWith(42, f.input, "purge");
  expect(f.service.purgeQueue).not.toHaveBeenCalled();
  f.dispose();
});

it("presents a main-owned default-cancel modal with the exact vhost and safe endpoint", async () => {
  const f = fixture();
  const name = "fila \u202E %2F ";
  mock.message.mockResolvedValueOnce({ response: 1 });
  f.service.purgeQueue.mockImplementationOnce(
    async (_owner, input, trusted, confirm) => {
      expect(trusted()).toBe(true);
      expect(
        await confirm(
          {
            name: input.name,
            vhost: "literal%2F",
            queueType: "classic",
            profileName: "Isolado",
            environment: "production",
            httpsUrl: "https://broker.local:15671/prefix",
          },
          new AbortController().signal,
        ),
      ).toBe(true);
      return {
        ...input,
        vhost: "literal%2F",
        kind: "queuePurge",
        source: "https-management",
        checkedAt: new Date().toISOString(),
        status: "accepted",
      };
    },
  );
  expect(
    (
      await f.call({
        command: "purgeSessionQueue",
        input: { ...f.input, name },
      })
    ).ok,
  ).toBe(true);
  expect(mock.message).toHaveBeenCalledWith(
    expect.objectContaining({ webContents: f.event.sender }),
    expect.objectContaining({
      message: expect.stringContaining("⚠ Produção"),
      buttons: ["Cancelar", "Limpar mensagens"],
      defaultId: 0,
      cancelId: 0,
      signal: expect.any(AbortSignal),
    }),
  );
  const detail = mock.message.mock.lastCall?.[1].detail;
  expect(detail).toContain('Vhost: "literal%2F"');
  expect(detail).toContain(String.raw`Fila: "fila \u{202E} %2F "`);
  expect(detail).toContain("https://broker.local:15671/prefix");
  expect(detail).toContain("dead-lettering pendente");
  f.dispose();
});

it("validates queue bounds and rejects renderer-supplied vhost, URL and identity", async () => {
  const f = fixture();
  for (const extra of [
    { page: 0 },
    { page: 1.5 },
    { page: 2_147_483_648 },
    { page: 1, search: "á".repeat(128) },
    { page: 1, search: "\ud800" },
    { page: 1, search: "" },
    { page: 1, vhost: "/" },
    { page: 1, url: "https://invalid.example" },
  ]) {
    expect(
      (
        await f.call({
          command: "listSessionQueues",
          input: { ...f.input, ...extra },
        })
      ).error?.code,
    ).toBe("VALIDATION");
  }
  expect(f.service.execute).not.toHaveBeenCalled();
  const input = { ...f.input, page: 2, search: "[literal]" };
  expect(
    (await f.call({ command: "listSessionQueues", input })).error?.code,
  ).toBe("RESPONSE");
  expect(f.service.execute).toHaveBeenCalledWith(42, input, {
    kind: "queuePage",
    page: 2,
    search: "[literal]",
  });
  f.dispose();
});

it("restricts exchange binding IPC to the exact input shape and trusted frame", async () => {
  const f = fixture();
  const command = "listSessionExchangeBindings";
  const input = { ...f.input, name: "x", direction: "incoming" };
  for (const invalid of [
    { direction: "source" },
    { vhost: "foreign" },
    { route: "/api/exchanges" },
    { sessionId: "forged" },
  ]) {
    expect(
      (await f.call({ command, input: { ...input, ...invalid } })).error?.code,
    ).toBe("VALIDATION");
  }
  expect(
    (
      await f.call({ command, input }, {
        ...f.event,
        senderFrame: { url: APP_URL },
      } as IpcMainInvokeEvent)
    ).error?.code,
  ).toBe("FORBIDDEN");
  expect(f.service.execute).not.toHaveBeenCalled();
  expect((await f.call({ command, input })).error?.code).toBe("RESPONSE");
  expect(f.service.execute).toHaveBeenCalledWith(42, input, {
    kind: "exchangeBindings",
    name: "x",
    direction: "incoming",
  });
  f.dispose();
});

it("rejects extra destination and declaration fields before exchange writes and scopes cancellation", async () => {
  const f = fixture();
  const declaration = {
    name: "pedidos/á",
    type: "topic" as const,
    durable: true,
    autoDelete: false,
  };
  const request = {
    command: "declareSessionExchange",
    input: { ...f.input, declaration },
  };
  for (const extra of [
    { vhost: "other" },
    { url: "https://localhost" },
    { method: "PUT" },
  ]) {
    expect(
      (await f.call({ ...request, input: { ...request.input, ...extra } }))
        .error?.code,
    ).toBe("VALIDATION");
  }
  for (const extra of [
    { internal: true },
    { arguments: {} },
    { durable: "true" },
    { type: "custom" },
  ]) {
    expect(
      (
        await f.call({
          ...request,
          input: {
            ...request.input,
            declaration: { ...declaration, ...extra },
          },
        })
      ).error?.code,
    ).toBe("VALIDATION");
  }
  expect(
    (
      await f.call(request, {
        ...f.event,
        senderFrame: null,
      } as IpcMainInvokeEvent)
    ).error?.code,
  ).toBe("FORBIDDEN");
  expect(f.service.declareExchange).not.toHaveBeenCalled();
  await f.call({ command: "cancelExchangeDeclaration", input: f.input });
  expect(f.service.cancel).toHaveBeenCalledWith(
    42,
    f.input,
    "exchangeDeclaration",
  );
  f.dispose();
});
