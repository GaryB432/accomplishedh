import { describe, expect, test } from "vitest";

import { fieldClaims } from "../mocks/claims";
import type { Claim, ItemEntity } from "../types";
import {
  fetch_label_dictionary_for_claimed_entities,
  summarize,
} from "./summarizer";

// vi.mock("../data/api");

// function fetcherOfStuff(input: RequestInfo | URL): Response {
//   // throw new Error("this is not being called");
//   if (!input) {
//     throw new Error("missing input");
//   }
//   console.log(input);
//   const entityData = {
//     Q10001: {
//       id: "Q10001",
//       labels: { en: { value: "ENTITY 10001" } },
//       type: "item",
//     },
//     Q10002: {
//       id: "Q10002",
//       type: "item",
//     },
//   };
//   return Promise.resolve(
//     new Response(JSON.stringify(entityData), {
//       headers: { "Content-Type": "application/json" },
//       status: 200,
//     }),
//   );
// }

function fetcherOfMen(input: RequestInfo | URL, init?: RequestInit) {
  const entityData = {
    Q10001: {
      id: "Q10001",
      labels: { en: { value: "ENTITY 10001" } },
      type: "item",
    },
    Q10002: {
      id: "Q10002",
      type: "item",
    },
  };
  return Promise.resolve(
    new Response(JSON.stringify(entityData), {
      headers: { "Content-Type": "application/json" },
      status: 200,
    }),
  );
}

describe("Summarizer", () => {
  test("summarize", async () => {
    const subject = await summarize(
      {
        claims: {
          ...fieldClaims,
          P227: germainAuthClaimsArray,
        },
        id: "",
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
                  success: 1,
                  entities: [...ids]
                    .map<ItemEntity>((id) => {
                      return {
                        id,
                        type: "item",
                        labels: { en: { value: `ENTITY ${id}` } },
                      };
                    })
                    .reduce(
                      (a, entity) => {
                        a[entity.id] = entity;
                        return a;
                      },
                      {} as Record<string, ItemEntity>,
                    ),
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
        P227: ["119383942"],
      },

      fun: true,
    });
  });
});

const germainAuthClaimsArray: Claim[] = [
  {
    mainsnak: {
      snaktype: "value",
      property: "P227",
      datavalue: {
        value: "119383942",
        type: "string",
      },
      datatype: "external-id",
    },
    type: "statement",
    id: "q739275$A25664AC-058E-4C3E-884E-60092504ABD0",
  },
];
