import { describe, expect, test } from "vitest";

import { dataRoot } from "./fs-reader";

describe("FsReader", () => {
  test("dataPath", () => {
    expect(dataRoot.slice(-22)).toEqual("/apps/web/src/lib/data");
  });
});
