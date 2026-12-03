import { expect, test } from "bun:test";
import { statusSummary } from "./summary";

test("counts orders per status", () => {
  expect(statusSummary().split("\n").sort()).toEqual(["cancelled,1", "open,1", "shipped,1"]);
});
