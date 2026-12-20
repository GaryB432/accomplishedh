import { describe, expect, test } from "vitest";

import {
  batchify,
  diffCount,
  firstAndOnly,
  nextHighest,
  padSerialForKey,
  shardKeyFor,
} from "./shared";

describe("data keys", () => {
  test("padSerialForKey", () => {
    expect(padSerialForKey("42")).toEqual("000042");
  });
  test("shardKeyFor", () => {
    expect(shardKeyFor({ id: "00001-00000000000" })).toEqual("1");
  });
});

describe("diffCount", () => {
  test("diffCounts work", () => {
    expect(diffCount([], [])).toEqual(0);
    expect(diffCount(["a", "b"], ["b", "a"])).toEqual(0);
    expect(diffCount(["a", "b"], ["a", "c"])).toEqual(1);
    expect(diffCount(["a", "b", "c"], ["a", "b", "d"])).toEqual(1);
  });
});

describe("firstAndOnly", () => {
  test("too many", () => {
    const subject = {
      id: "SUT",
      title: "humphrey",
      type: "item",
    };
    const Q420 = {
      id: "Q420",
      type: "item",
    };

    expect(() => firstAndOnly({ Q420, SUT: subject })).toThrow(
      "expected one element",
    );
  });

  test("not enough", () => {
    expect(() => firstAndOnly({})).toThrow("expected one element");
  });

  test("just right", () => {
    const subject = {
      id: "SUT",
      title: "experimental test subject",
      type: "item",
    };

    expect(firstAndOnly({ whatever: subject })).toBe(subject);
  });
});

describe("batches", () => {
  /* prettier-ignore */
  const alphabet = [
    'A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J', 'K', 'L', 'M',
    'N', 'O', 'P', 'Q', 'R', 'S', 'T', 'U', 'V', 'W', 'X', 'Y', 'Z',
  ];
  test("happy", () => {
    /* prettier-ignore */
    expect(batchify(alphabet)).toEqual([
      ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J'],
      ['K', 'L', 'M', 'N', 'O', 'P', 'Q', 'R', 'S', 'T'],
      ['U', 'V', 'W', 'X', 'Y', 'Z'],
    ]);
  });
  test("together", () => {
    /* prettier-ignore */
    expect(batchify(alphabet, 2)).toEqual([
      ['A', 'B'], ['C', 'D'], ['E', 'F'], ['G', 'H'], ['I', 'J'], ['K', 'L'], ['M', 'N'],
      ['O', 'P'], ['Q', 'R'], ['S', 'T'], ['U', 'V'], ['W', 'X'], ['Y', 'Z']
    ]);
  });
});

describe("", () => {
  const ws = [20, 40, 60, 120, 250, 330, 500, 960, 1280, 1920, 3840];
  test("", () => {
    expect(nextHighest(0, ws)).toEqual(20);
    expect(nextHighest(250, ws)).toEqual(250);
    expect(nextHighest(110, ws)).toEqual(120);
    expect(nextHighest(251, ws)).toEqual(330);
    expect(nextHighest(Number.MAX_SAFE_INTEGER, ws)).toEqual(ws.at(-1));
  });
});
