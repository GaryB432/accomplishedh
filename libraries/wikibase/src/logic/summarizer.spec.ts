import { describe, expect, test } from "vitest";

import { DataFetcher } from "../data/Fetcher";
import { WIKIDATA_PERSON_PROPERTIES as P } from "../constants";
import { stringify_snak_value, summarize } from "./summarizer";
import { type ItemEntity, type Snak, type WikibaseResponse } from "../types";
import {
  fieldClaims,
  humanClaims,
  imageClaims,
  lifeDateClaims,
  otherClaims,
  schoolClaims,
} from "../mocks/claims";

const snakTray: Snak[] = [
  {
    datatype: "commonsMedia",
    datavalue: { type: "string", value: "commons media specimen" },
    property: "A",
    snaktype: "value",
  },
  {
    datatype: "entity-schema",
    datavalue: { type: "string", value: "entity schema specimen" },
    property: "B",
    snaktype: "value",
  },
  {
    datatype: "external-id",
    datavalue: { type: "string", value: "external id specimen" },
    property: "C",
    snaktype: "value",
  },
  {
    datatype: "geo-shape",
    datavalue: { type: "string", value: "geo shape specimen" },
    property: "D",
    snaktype: "value",
  },
  {
    datatype: "globe-coordinate",
    datavalue: {
      type: "globecoordinate",
      value: { latitude: 1, longitude: 2, precision: 3 },
    },
    property: "E",
    snaktype: "value",
  },
  {
    datatype: "math",
    datavalue: { type: "string", value: "math specimen" },
    property: "F",
    snaktype: "value",
  },
  {
    datatype: "monolingualtext",
    datavalue: {
      type: "monolingualtext",
      value: { language: "fr", text: "adieu" },
    },
    property: "G",
    snaktype: "value",
  },
  {
    datatype: "musical-notation",
    datavalue: { type: "string", value: "musical notation specimen" },
    property: "H",
    snaktype: "value",
  },
  {
    datatype: "quantity",
    datavalue: { type: "quantity", value: { amount: "42", unit: "meaning" } },
    property: "I",
    snaktype: "value",
  },
  {
    datatype: "string",
    datavalue: { type: "string", value: "string specimen" },
    property: "J",
    snaktype: "value",
  },
  {
    datatype: "tabular-data",
    datavalue: { type: "string", value: "tablular data specimen" },
    property: "K",
    snaktype: "value",
  },

  {
    datatype: "time",
    datavalue: {
      type: "time",
      value: {
        after: 0,
        before: 0,
        precision: 11,
        time: "+1959-05-20T00:00:00Z",
        timezone: 0,
      },
    },
    property: "L",
    snaktype: "value",
  },
  {
    datatype: "url",
    datavalue: { type: "string", value: "url specimen" },
    property: "M",
    snaktype: "value",
  },
  {
    datatype: "wikibase-form",
    datavalue: { type: "string", value: "wikibase form specimen" },
    property: "N",
    snaktype: "value",
  },
  {
    datatype: "wikibase-item",
    datavalue: {
      type: "wikibase-entityid",
      value: { "entity-type": "", id: "o" },
    },
    property: "O",
    snaktype: "value",
  },
  {
    datatype: "wikibase-lexeme",
    datavalue: { type: "string", value: "wikibase lexeme specimen" },
    property: "P",
    snaktype: "value",
  },
  {
    datatype: "wikibase-property",
    datavalue: { type: "string", value: "wikibase property specimen" },
    property: "Q",
    snaktype: "value",
  },
  {
    datatype: "wikibase-sense",
    datavalue: { type: "string", value: "wikibase sense specimen" },
    property: "R",
    snaktype: "value",
  },
];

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

  test("datatype tray", () => {
    const labels: Record<string, string> = {
      // a: "label for a",
      // c: "label for c",
      o: "wikibase entity specimen",
      // j: "label for j",
      // m: "label for m",
    };
    for (const s of snakTray) {
      const q = stringify_snak_value(s, labels);
      expect(q).toMatchSnapshot();
      // const f = summarize()
    }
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
