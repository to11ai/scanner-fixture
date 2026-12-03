/** Rows of csv_export_audit: who exported orders, and how many rows. */
const csvExportAudit: Array<{ requestedBy: string; rows: number; at: Date }> = [];

const RETENTION_DAYS = 90;

export function recordExport(requestedBy: string, rows: number): void {
  csvExportAudit.push({ requestedBy, rows, at: new Date() });
}

/** Deletes csv_export_audit rows older than RETENTION_DAYS; runs daily. */
export function purgeExpiredAudit(now = new Date()): number {
  const cutoff = now.getTime() - RETENTION_DAYS * 24 * 60 * 60 * 1000;
  const before = csvExportAudit.length;
  for (let i = csvExportAudit.length - 1; i >= 0; i--) {
    if (csvExportAudit[i].at.getTime() < cutoff) csvExportAudit.splice(i, 1);
  }
  return before - csvExportAudit.length;
}
