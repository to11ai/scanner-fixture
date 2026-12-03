import { config } from "../config";
import { exportOrdersCsv } from "../export/csv-exporter";

const { csv } = await exportOrdersCsv("nightly-job");
const key = `orders-${new Date().toISOString().slice(0, 10)}.csv`;
await Bun.write(Bun.s3.file(`${config.reportsBucket}/${key}`), csv);
console.log(`wrote ${key}`);
