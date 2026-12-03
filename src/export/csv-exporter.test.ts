import { expect, test } from "bun:test";
import { exportOrdersCsv, formatCsvRow } from "./csv-exporter";

test("quotes values with commas", () => {
  expect(formatCsvRow(["a,b", 1])).toBe('"a,b",1');
});

test("exports a header and one row per order", () => {
  const { csv } = exportOrdersCsv("test");
  expect(csv.split("\n")).toHaveLength(4);
});
