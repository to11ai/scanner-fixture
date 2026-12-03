import { expect, test } from "bun:test";
import { formatCsvRow } from "./csv-exporter";

test("quotes values with commas", () => {
  expect(formatCsvRow(["a,b", 1])).toBe('"a,b",1');
});
