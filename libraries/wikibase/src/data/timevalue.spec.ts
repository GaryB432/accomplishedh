import { describe, expect, test } from "vitest";

import { isoFrom, longDateFrom } from "../data/timevalue";

describe("Timevalue", () => {
  test("happy path", () => {
    expect(
      isoFrom({
        value: {
          precision: 11,
          time: "+1619-10-12T00:00:00Z",
        },
      }),
    ).toEqual("1619-10-12T00:00:00Z");
  });

  test("month year", () => {
    expect(
      longDateFrom({
        value: {
          precision: 10,
          time: "+1619-11-00T00:00:00Z",
        },
      }),
    ).toEqual("November 1619");
  });
});
