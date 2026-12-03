import { listOrders } from "../orders/store";

export type ExportedOrder = {
  id: string;
  customer: string;
  status: string;
  totalCents: number;
  createdAt: string;
};

export function exportOrdersJson(): ExportedOrder[] {
  return listOrders().map((order) => ({
    ...order,
    createdAt: order.createdAt.toISOString(),
  }));
}
