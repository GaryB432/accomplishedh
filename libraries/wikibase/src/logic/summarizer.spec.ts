import { describe, expect, test } from "vitest";

import {
  WIKIDATA_PERSON_PROPERTIES as P,
  type ItemEntity,
  type Snak,
  type WikibaseResponse,
} from "../types";

import {
  fieldClaims,
  humanClaims,
  imageClaims,
  lifeDateClaims,
  otherClaims,
  schoolClaims,
} from "../mocks/claims";
import { summarize } from "./summarizer";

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
      (input) =>
        new Promise((succeed) => {
          if (typeof input === "string") {
            const m = new URL(input);
            const ids = new Set(m.searchParams.get("ids")?.split("|"));
            succeed(new Response(JSON.stringify(createEntityResponse(ids))));
          }
        }),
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
            "1879-03-14T00:00:00Z",
          ],
          "P570": [
            "1955-04-18T00:00:00Z",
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

const humanSnak: Snak = {
  datatype: "wikibase-item",
  datavalue: {
    type: "wikibase-entityid",
    value: {
      "entity-type": "item",
      id: "Q5",
    },
  },
  property: P.INSTANCE_OF,
  snaktype: "value",
};
