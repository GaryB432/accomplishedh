import { describe, expect, test } from "vitest";

import type { ItemEntity } from "../types";

import { summarize } from "./summarizer";
import { fieldClaims, lifeDateClaims } from "../mocks/claims";

describe("Summarizer", () => {
  test("summarize", async () => {
    const subject = await summarize(
      {
        claims: {
          ...fieldClaims,
          ...lifeDateClaims,
        },
        id: "UNUSED",
        type: "item",
      },
      (input) =>
        new Promise((succeed) => {
          if (typeof input === "string") {
            const m = new URL(input);
            const ids = new Set(m.searchParams.get("ids")?.split("|"));

            succeed(
              new Response(
                JSON.stringify({
                  entities: [...ids]
                    .map<ItemEntity>((id) => {
                      return {
                        id,
                        labels: { en: { value: `ENTITY ${id}` } },
                        type: "item",
                      };
                    })
                    .reduce(
                      (a, entity) => {
                        a[entity.id] = entity;
                        return a;
                      },
                      {} as Record<string, ItemEntity>,
                    ),
                  success: 1,
                }),
              ),
            );
          }
        }),
    );
    expect(Object.keys(subject.claims!)).toContain("P101");
    expect(subject.summary).toEqual({
      claims: {
        P101: [
          "ENTITY Q10001",
          "ENTITY Q10002",
          "ENTITY Q10004",
          "ENTITY Q10003",
        ],
        P569: ["1879-03-14T00:00:00Z"],
        P570: ["1955-04-18T00:00:00Z"],
      },

      fun: true,
    });
  });
});
