export type OrderStatus = "open" | "shipped" | "cancelled";

export type Order = {
  id: string;
  customer: string;
  status: OrderStatus;
  totalCents: number;
  createdAt: Date;
};

const orders: Order[] = [
  { id: "ord_1", customer: "Ada", status: "open", totalCents: 1250, createdAt: new Date("2026-11-02") },
  { id: "ord_2", customer: "Grace", status: "shipped", totalCents: 8900, createdAt: new Date("2026-11-05") },
  { id: "ord_3", customer: "Linus", status: "cancelled", totalCents: 400, createdAt: new Date("2026-11-09") },
];

export function listOrders(status?: OrderStatus): Order[] {
  return orders
    .filter((order) => status === undefined || order.status === status)
    .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
}

export function getOrder(id: string): Order | undefined {
  return orders.find((order) => order.id === id);
}
