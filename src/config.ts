export const config = {
  port: Number(process.env.PORT ?? 3000),
  databaseUrl: process.env.DATABASE_URL ?? "postgres://localhost:5432/orders",
  csvExportMaxRows: Number(process.env.CSV_EXPORT_MAX_ROWS ?? 10000),
};
