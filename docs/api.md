# API

## GET /v1/orders

Lists orders, newest first. `?status=open|shipped|cancelled` filters them.

## GET /v1/orders/:id

One order, or 404.

## GET /v1/orders/csv-export

Every order as CSV, one row per order: `id,customer,status,total_cents,created_at`.
At most `CSV_EXPORT_MAX_ROWS` rows; the response sets `X-Truncated: true` when
there were more. Limited to 5 requests per minute per client.
