import { config } from "../config";
import { recordExport } from "../audit/retention";
import { listOrders, type Order } from "../orders/store";

export function formatCsvRow(values: Array<string | number>): string {
  return values
    .map((value) => {
      const text = String(value);
      return /[",\n]/.test(text) ? `"${text.replaceAll('"', '""')}"` : text;
    })
    .join(",");
}

function orderRow(order: Order): string {
  return formatCsvRow([
    order.id,
    order.customer,
    order.status,
    order.totalCents,
    order.createdAt.toISOString(),
  ]);
}

export async function exportOrdersCsv(
  requestedBy: string,
): Promise<{ csv: string; truncated: boolean }> {
  const orders = listOrders();
  const rows = orders.slice(0, config.csvExportMaxRows);
  await recordExport(requestedBy, rows.length);
  const header = "id,customer,status,total_cents,created_at";
  return {
    csv: [header, ...rows.map(orderRow)].join("\n"),
    truncated: orders.length > rows.length,
  };
}
