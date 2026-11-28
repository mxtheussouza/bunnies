import type {
  OverviewMetric,
  QueueOverviewData,
  QueueOverviewPage,
  QueueSummary,
} from "../../shared/queues";

function metric(
  items: QueueSummary[],
  field: "ready" | "unacknowledged" | "consumers",
  complete: boolean,
): OverviewMetric {
  const availableRows = items.filter(item => item[field] !== undefined).length;
  if (!complete || items.length === 0 || availableRows !== items.length)
    return { value: null, availableRows };
  let value = 0;
  for (const item of items) {
    const next = value + item[field]!;
    if (!Number.isSafeInteger(next)) return { value: null, availableRows };
    value = next;
  }
  return { value, availableRows };
}

export function summarizeQueueOverview(
  page: QueueOverviewPage,
): QueueOverviewData {
  const complete =
    page.totalCount === page.items.length &&
    page.filteredCount === page.totalCount;
  const ranked = page.items
    .map((item, index) => ({ item, index }))
    .filter(({ item }) => item.ready !== undefined && item.ready > 0)
    .sort(
      (left, right) =>
        right.item.ready! - left.item.ready! || left.index - right.index,
    )
    .slice(0, 5)
    .map(({ item }) => item);
  return {
    kind: "queueOverviewSnapshot",
    vhost: page.vhost,
    totalQueues: page.totalCount,
    coverage: {
      returnedRows: page.items.length,
      totalRows: page.totalCount,
      complete,
    },
    ready: metric(page.items, "ready", complete),
    unacknowledged: metric(page.items, "unacknowledged", complete),
    consumers: metric(page.items, "consumers", complete),
    priorityQueues: ranked,
  };
}
