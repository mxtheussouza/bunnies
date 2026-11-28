import React from "react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { act, cleanup, render, screen } from "@testing-library/react";
import { fireEvent } from "@testing-library/react";
import { emptySession } from "../../shared/session";
import Overview from "./Overview";

const mock = vi.hoisted(() => ({
  state: {} as ReturnType<typeof emptySession>,
}));
vi.mock("../shell/SessionProvider", () => ({
  useSession: () => ({ state: mock.state }),
}));

const read = vi.fn();
const cancel = vi.fn();
beforeEach(() => {
  vi.spyOn(document, "hasFocus").mockReturnValue(true);
  mock.state = {
    ...emptySession(),
    sessionId: "00000000-0000-4000-8000-000000000001",
    generation: 1,
    desired: true,
    profile: {
      id: "profile",
      name: "Produção",
      environment: "production",
      vhost: "/",
    },
    https: { phase: "available", checking: false, retries: 0 },
    amqps: { phase: "failed", checking: false, retries: 0 },
  };
  read.mockImplementation(async input => ({
    ok: true,
    requestId: "00000000-0000-4000-8000-000000000002",
    value: {
      ...input,
      source: "https-management",
      checkedAt: "2027-01-28T12:00:00.000Z",
      kind: "queueOverviewSnapshot",
      vhost: "/",
      totalQueues: 2,
      coverage: { returnedRows: 2, totalRows: 2, complete: true },
      ready: { value: 3, availableRows: 2 },
      unacknowledged: { value: 1, availableRows: 2 },
      consumers: { value: 1, availableRows: 2 },
      priorityQueues: [{ name: "fila", ready: 3 }],
    },
  }));
  cancel.mockResolvedValue({ ok: true, value: undefined });
  vi.stubGlobal("bunnies", {
    getSessionOverview: read,
    cancelManagementRead: cancel,
  });
});
afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
  vi.useRealTimers();
});

describe("vhost overview", () => {
  it("reads on entry with HTTPS even if AMQPS is unavailable and labels scope", async () => {
    render(<Overview onNavigate={vi.fn()} />);
    await screen.findByText("3", { selector: "dd" });
    expect(read).toHaveBeenCalledTimes(1);
    expect(read).toHaveBeenCalledWith(
      expect.objectContaining({
        sessionId: mock.state.sessionId,
        generation: 1,
      }),
    );
    expect(screen.getByText("⚠ Produção")).toBeTruthy();
    expect(
      screen.getByText("Fonte: HTTPS Management · leitura concluída"),
    ).toBeTruthy();
    expect(screen.getByText("fila")).toBeTruthy();
    expect(
      screen.getByText(
        "Ranking relativo às filas consultadas com essa métrica disponível (2 de 2).",
      ),
    ).toBeTruthy();
  });

  it("clears the prior snapshot after session access is lost", async () => {
    const view = render(<Overview onNavigate={vi.fn()} />);
    await screen.findByText("fila");
    mock.state = { ...mock.state, desired: false };
    await act(async () => view.rerender(<Overview onNavigate={vi.fn()} />));
    expect(screen.queryByText("fila")).toBeNull();
    expect(screen.queryByText("3", { selector: "dd" })).toBeNull();
  });

  it("clears the prior snapshot after terminal authorization failure", async () => {
    vi.useFakeTimers();
    render(<Overview onNavigate={vi.fn()} />);
    await act(async () => {
      await vi.advanceTimersByTimeAsync(0);
      await Promise.resolve();
      await Promise.resolve();
    });
    expect(read).toHaveBeenCalledTimes(1);
    fireEvent.click(
      screen.getByRole("checkbox", { name: /Atualização automática/ }),
    );
    read.mockResolvedValueOnce({
      ok: false,
      requestId: "00000000-0000-4000-8000-000000000003",
      error: { code: "DENIED", message: "Acesso negado" },
    });
    await act(async () => vi.advanceTimersByTimeAsync(5000));
    expect(read).toHaveBeenCalledTimes(1);
    fireEvent.click(screen.getByRole("button", { name: "Atualizar agora" }));
    await act(async () => {
      await Promise.resolve();
      await Promise.resolve();
    });
    expect(
      screen.getByText(
        "A consulta foi negada por permissão ou tag administrativa.",
      ),
    ).toBeTruthy();
    expect(screen.queryByText("fila")).toBeNull();
    expect(screen.queryByText("3", { selector: "dd" })).toBeNull();
  });

  it("pauses polling, supports a manual refresh after the cooldown, and cancels", async () => {
    vi.useFakeTimers();
    let finish!: (value: unknown) => void;
    read.mockImplementationOnce(read.getMockImplementation()!);
    read.mockImplementationOnce(
      () =>
        new Promise(resolve => {
          finish = resolve;
        }),
    );
    render(<Overview onNavigate={vi.fn()} />);
    await act(async () => {
      await vi.advanceTimersByTimeAsync(0);
      await Promise.resolve();
      await Promise.resolve();
    });
    expect(read).toHaveBeenCalledTimes(1);
    fireEvent.click(
      screen.getByRole("checkbox", { name: /Atualização automática/ }),
    );
    await act(async () => vi.advanceTimersByTimeAsync(10_000));
    expect(read).toHaveBeenCalledTimes(1);
    fireEvent.click(screen.getByRole("button", { name: "Atualizar agora" }));
    expect(read).toHaveBeenCalledTimes(2);
    fireEvent.click(screen.getByRole("button", { name: "Cancelar consulta" }));
    expect(cancel).toHaveBeenCalledTimes(1);
    await act(async () =>
      finish({
        ok: false,
        requestId: "00000000-0000-4000-8000-000000000002",
        error: { code: "CANCELLED", message: "Consulta cancelada" },
      }),
    );
    expect(read).toHaveBeenCalledTimes(2);
  });
});
