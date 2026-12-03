import { purgeExpiredAudit } from "../audit/retention";

const deleted = await purgeExpiredAudit();
console.log(`purged ${deleted} audit rows`);
