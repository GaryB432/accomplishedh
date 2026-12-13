import { describe, expect, test } from "vitest";

import type { ItemEntity } from "../types";

import { firstAndOnly } from "./filters";

describe("Filters", () => {
  test("", () => {
    expect(() =>
      firstAndOnly({
        A: { id: "A", type: "item" },
        B: { id: "B", type: "item" },
      }),
    ).toThrow("expected one item entity");

    const A: ItemEntity = { id: "A", type: "item" };

    expect(firstAndOnly({ A })).toBe(A);
  });
});
