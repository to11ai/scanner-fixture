import { expect, test } from "bun:test";
import { getOrder, listOrders } from "./store";

test("lists orders newest first", () => {
  expect(listOrders().map((o) => o.id)).toEqual(["ord_3", "ord_2", "ord_1"]);
});

test("filters by status", () => {
  expect(listOrders("open").map((o) => o.id)).toEqual(["ord_1"]);
});

test("finds one order", () => {
  expect(getOrder("ord_2")?.customer).toBe("Grace");
});
