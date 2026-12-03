import { config } from "./config";
import { exportOrdersCsv } from "./export/csv-exporter";
import { getOrder, listOrders, type OrderStatus } from "./orders/store";

/** Requests per minute per client, by path. */
const RATE_LIMITS: Record<string, number> = {
  "/v1/orders": 60,
  "/v1/orders/csv-export": 5,
};

const hits = new Map<string, { count: number; windowStart: number }>();

function allowed(client: string, path: string): boolean {
  const limit = RATE_LIMITS[path];
  if (limit === undefined) return true;
  const key = `${client} ${path}`;
  const now = Date.now();
  const entry = hits.get(key);
  if (entry === undefined || now - entry.windowStart > 60_000) {
    hits.set(key, { count: 1, windowStart: now });
    return true;
  }
  entry.count += 1;
  return entry.count <= limit;
}

Bun.serve({
  port: config.port,
  async fetch(request, server) {
    const url = new URL(request.url);
    const client = server.requestIP(request)?.address ?? "unknown";
    if (!allowed(client, url.pathname)) {
      return new Response("Too many requests", { status: 429 });
    }
    if (url.pathname === "/v1/orders") {
      const status = url.searchParams.get("status") as OrderStatus | null;
      return Response.json(listOrders(status ?? undefined));
    }
    if (url.pathname === "/v1/orders/csv-export") {
      const { csv, truncated } = await exportOrdersCsv(client);
      return new Response(csv, {
        headers: {
          "Content-Type": "text/csv",
          ...(truncated ? { "X-Truncated": "true" } : {}),
        },
      });
    }
    const match = url.pathname.match(/^\/v1\/orders\/([^/]+)$/);
    if (match) {
      const order = getOrder(match[1]);
      return order ? Response.json(order) : new Response("Not found", { status: 404 });
    }
    return new Response("Not found", { status: 404 });
  },
});

console.log(`listening on :${config.port}`);
