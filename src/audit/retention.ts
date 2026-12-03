import { sql } from "bun";

const RETENTION_DAYS = 90;

/** Records one CSV export in csv_export_audit. */
export async function recordExport(requestedBy: string, rows: number): Promise<void> {
  await sql`INSERT INTO csv_export_audit (requested_by, rows) VALUES (${requestedBy}, ${rows})`;
}

/** Deletes csv_export_audit rows older than RETENTION_DAYS. */
export async function purgeExpiredAudit(): Promise<number> {
  const deleted = await sql`
    DELETE FROM csv_export_audit
    WHERE at < now() - make_interval(days => ${RETENTION_DAYS})
    RETURNING id`;
  return deleted.length;
}
