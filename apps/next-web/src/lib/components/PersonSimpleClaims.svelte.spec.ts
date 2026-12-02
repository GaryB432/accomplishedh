import { page } from "vitest/browser";
import { describe, expect, it } from "vitest";
import { render } from "vitest-browser-svelte";

import type { Claims } from "@accomplishedh/wikibase/types";

import SimpleClaims from "./PersonSimpleClaims.svelte";

import { fetchLabelsOfInterest } from "@accomplishedh/wikibase/logic/summarizer";

describe("PersonSimpleClaims.svelte", async () => {
  const labs = new Map();
  const claims: Claims = {
    P373: [
      {
        id: "Q000009$dd7f461b-4cae",
        mainsnak: {
          datatype: "string",
          datavalue: {
            type: "string",
            value: "Q000009",
          },
          property: "P373",
          snaktype: "value",
        },
        rank: "normal",
        type: "statement",
      },
      {
        id: "Q000009$f35d8f8f",
        mainsnak: {
          datatype: "commonsMedia",
          datavalue: {
            type: "string",
            value: "Q000009.jpg",
          },
          property: "P1801",
          snaktype: "value",
        },
        rank: "normal",
        type: "statement",
      },
      {
        id: "Q438769$f73b6493",
        mainsnak: {
          datatype: "commonsMedia",
          datavalue: {
            type: "string",
            value: "Q000009-1425.jpg",
          },
          property: "P1801",
          snaktype: "value",
        },
        rank: "normal",
        type: "statement",
      },
    ],
  };
  const item = {
    TESTER: {
      claims,
      id: "Q000009",
      type: "item",
    },
  };

  // const labs = new Map<string, string>([["a", "ok a"]]);

  it("renders claims list", async () => {
    render(SimpleClaims, { claims, labs });

    await expect
      .element(page.getByTestId("claims-list"))
      .toHaveTextContent("P373 Q000009P1801 Q000009.jpg, Q000009-1425.jpgXXXX");
  });
});
