export const config = {
  port: Number(process.env.PORT ?? 3000),
  databaseUrl: process.env.DATABASE_URL ?? "postgres://localhost:5432/orders",
  reportsBucket: process.env.REPORTS_BUCKET ?? "s3://orders-reports",
  csvExportMaxRows: Number(process.env.CSV_EXPORT_MAX_ROWS ?? 10000),
};
