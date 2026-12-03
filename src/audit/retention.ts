import { sql } from "bun";

/**
 * Nothing writes csv_export_audit since the CSV export was removed. The daily
 * purge keeps running until the last rows are past RETENTION_DAYS, as the
 * export contract requires; then the table can go.
 */
const RETENTION_DAYS = 90;

/** Deletes csv_export_audit rows older than RETENTION_DAYS. */
export async function purgeExpiredAudit(): Promise<number> {
  const deleted = await sql`
    DELETE FROM csv_export_audit
    WHERE at < now() - make_interval(days => ${RETENTION_DAYS})
    RETURNING id`;
  return deleted.length;
}
