import type { ItemEntity } from "@accomplishedh/wikibase";

import { describe, expect, test } from "vitest";

import { toEsteemedEntity } from "./utils";
// import type { EsteemedIndividual } from "@accomplishedh/shared";
import {
  fieldClaims,
  imageClaims,
  lifeDateClaims,
  otherClaims,
  schoolClaims,
} from "@accomplishedh/wikibase/mocks/claims";

describe("Utils", () => {
  const johann: ItemEntity = {
    claims: {
      ...lifeDateClaims,
      ...schoolClaims,
      ...fieldClaims,
      ...imageClaims,
      ...otherClaims,
    },
    descriptions: {
      en: { language: "en", value: "Swiss mathematician (1667-1748)" },
    },
    id: "Q227897",
    labels: { en: { language: "en", value: "Johann Bernoulli" } },
    type: "item",
  };

  test("toEsteemedEntity", () => {
    const johannEsteemed = toEsteemedEntity(johann);

    const claimlessJohann = johann;
    delete claimlessJohann.claims;

    johannEsteemed.wb = claimlessJohann;
    expect(johannEsteemed).toMatchInlineSnapshot(`
      {
        "dob": "1879-03-14",
        "images": [],
        "inventory": [],
        "knownFor": "Swiss mathematician (1667-1748)",
        "name": "Johann Bernoulli",
        "serial": undefined,
        "wb": {
          "descriptions": {
            "en": {
              "language": "en",
              "value": "Swiss mathematician (1667-1748)",
            },
          },
          "id": "Q227897",
          "labels": {
            "en": {
              "language": "en",
              "value": "Johann Bernoulli",
            },
          },
          "type": "item",
        },
        "yob": "1879",
      }
    `);
  });
});
