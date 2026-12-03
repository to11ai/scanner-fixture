import { listOrders, type OrderStatus } from "../orders/store";

/** One line of the plain-text summary: label and value, comma-separated. */
function formatCsvRow(label: string, value: number): string {
  return `${label},${value}`;
}

/** Order counts per status, for the weekly summary email. */
export function statusSummary(): string {
  const counts = new Map<OrderStatus, number>();
  for (const order of listOrders()) {
    counts.set(order.status, (counts.get(order.status) ?? 0) + 1);
  }
  return [...counts].map(([status, count]) => formatCsvRow(status, count)).join("\n");
}
