import { describe, expect, it } from "vitest";
import { summarizeQueueOverview } from "./overview";
import type { QueueOverviewPage } from "../../shared/queues";

function page(
  totalCount: number,
  items: QueueOverviewPage["items"],
): QueueOverviewPage {
  return {
    kind: "queueOverview",
    vhost: "/",
    page: 1,
    pageCount: Math.ceil(totalCount / 100),
    totalCount,
    filteredCount: totalCount,
    items,
  };
}

describe("summarizeQueueOverview", () => {
  it("reports complete sums, stable ranking ties, and empty values", () => {
    const result = summarizeQueueOverview(
      page(3, [
        { name: "fila-a", ready: 4, unacknowledged: 1, consumers: 1 },
        { name: "fila-b", ready: 4, unacknowledged: 2, consumers: 0 },
        { name: "fila-vazia", ready: 0, unacknowledged: 0, consumers: 0 },
      ]),
    );
    expect(result.ready).toEqual({ value: 8, availableRows: 3 });
    expect(result.unacknowledged).toEqual({ value: 3, availableRows: 3 });
    expect(result.consumers).toEqual({ value: 1, availableRows: 3 });
    expect(result.priorityQueues.map(queue => queue.name)).toEqual([
      "fila-a",
      "fila-b",
    ]);
    expect(summarizeQueueOverview(page(0, [])).ready).toEqual({
      value: null,
      availableRows: 0,
    });
  });

  it("marks sums unavailable when coverage or a field is incomplete", () => {
    const partial = summarizeQueueOverview(
      page(
        101,
        Array.from({ length: 100 }, (_, index) => ({
          name: `fila-${index}`,
          ready: 0,
          unacknowledged: 0,
          consumers: 0,
        })),
      ),
    );
    expect(partial.coverage.complete).toBe(false);
    expect(partial.ready.value).toBeNull();

    const missing = summarizeQueueOverview(
      page(2, [
        { name: "fila-a", ready: 0, consumers: 0 },
        { name: "fila-b", ready: 0, unacknowledged: 0, consumers: 0 },
      ]),
    );
    expect(missing.ready).toEqual({ value: 0, availableRows: 2 });
    expect(missing.unacknowledged).toEqual({ value: null, availableRows: 1 });
  });

  it("rejects unsafe aggregate sums while retaining safe metrics", () => {
    const result = summarizeQueueOverview(
      page(2, [
        {
          name: "fila-a",
          ready: Number.MAX_SAFE_INTEGER,
          unacknowledged: 1,
          consumers: 0,
        },
        { name: "fila-b", ready: 1, unacknowledged: 1, consumers: 0 },
      ]),
    );
    expect(result.ready).toEqual({ value: null, availableRows: 2 });
    expect(result.unacknowledged).toEqual({ value: 2, availableRows: 2 });
  });
});
