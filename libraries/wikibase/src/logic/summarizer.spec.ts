import { describe, expect, test } from "vitest";

import { summarize } from "./summarizer";
import { DataFetcher } from "../data/Fetcher";
import { WIKIDATA_PERSON_PROPERTIES as P } from "../constants";
import { type ItemEntity, type WikibaseResponse } from "../types";
import {
  fieldClaims,
  humanClaims,
  imageClaims,
  lifeDateClaims,
  otherClaims,
  schoolClaims,
} from "../mocks/claims";

const fakeFetcher = new DataFetcher(
  (input) =>
    new Promise((succeed) => {
      if (typeof input === "string") {
        const m = new URL(input);
        const ids = new Set(m.searchParams.get("ids")?.split("|"));
        succeed(new Response(JSON.stringify(createEntityResponse(ids))));
      }
    }),
);

describe("Summarizer", () => {
  test("summarize", async () => {
    const subject = await summarize(
      {
        claims: {
          ...fieldClaims,
          ...humanClaims,
          ...imageClaims,
          ...lifeDateClaims,
          ...otherClaims,
          ...schoolClaims,
        },
        id: "UNUSED",
        type: "item",
      },
      fakeFetcher,
    );
    expect(Object.keys(subject.claims!)).toContain(P.FIELD_OF_WORK);
    expect(subject.summary).toMatchInlineSnapshot(`
      {
        "claims": {
          "P101": [
            "ENTITY Q18362",
          ],
          "P1280": [
            "7912035",
          ],
          "P18": [
            "Albert Einstein Head.jpg",
            "Einstein 1921 by F Schmutzer - restoration.jpg",
          ],
          "P31": [
            "ENTITY Q5",
          ],
          "P569": [
            "March 14, 1879",
          ],
          "P570": [
            "April 18, 1955",
          ],
          "P69": [
            "ENTITY Q11942",
            "ENTITY Q206702",
          ],
        },
        "fun": true,
      }
    `);
  });
});

function createEntityResponse(ids: string[] | Set<string>): WikibaseResponse {
  const entityMap = [...ids]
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
    );
  return {
    entities: entityMap,
    success: 1,
  };
}
