# Orders service

A small order service: it stores orders, serves them over HTTP, and exports them.

```bash
bun install
bun run dev      # http://localhost:3000
bun test
```

Configuration is read from the environment; `.env.example` lists every variable.

## Export

`GET /v1/orders/csv-export` returns every order as CSV. A nightly job writes the
same export to the reports bucket.

API reference: [docs/api.md](docs/api.md).

Audit rows are no longer purged by a scheduled job.
