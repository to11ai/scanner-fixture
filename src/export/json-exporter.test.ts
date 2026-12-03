import { expect, test } from "bun:test";
import { exportOrdersJson } from "./json-exporter";

test("exports every order with an ISO date", () => {
  const orders = exportOrdersJson();
  expect(orders).toHaveLength(3);
  expect(orders[0].createdAt).toBe("2026-11-09T00:00:00.000Z");
});
