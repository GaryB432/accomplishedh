import { describe, expect, test } from "vitest";

import { onlyDefined, split } from "./array";

describe("Array", () => {
  test("splits", () => {
    const s = Array(12)
      .fill(0)
      .map((_, i) => i);
    expect(split(s, 5)).toEqual([
      [0, 1, 2, 3, 4],
      [5, 6, 7, 8, 9],
      [10, 11],
    ]);
  });

  test("splits", () => {
    const anser = onlyDefined([
      undefined,
      void 0,
      "A",
      undefined,
      "B",
      6,
      undefined,
    ]);
    expect(anser.some((f) => f === void 0)).toBeFalsy();
    expect(anser.length).toEqual(3);
  });
});
