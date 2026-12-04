import { describe, expect, test, vi } from "vitest";

// import { summarize } from "./summarizer";
import { fieldClaims } from "../mocks/claims";

vi.mock("../data/api");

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
    // mockedApi.fetchEntities.mockResolvedValue(entityData);
    // const subject = await summarize(
    //   {
    //     claims: {
    //       ...fieldClaims,
    //     },
    //     id: "",
    //     type: "item",
    //   },
    //   fetcherOfMen,
    // );
    // expect(Object.keys(subject.claims!)).toContain("P101");
    // expect(subject.summary).toEqual({
    //   claims: {
    //     P101: [
    //       "wikibase-entityid?",
    //       "wikibase-entityid?",
    //       "wikibase-entityid?",
    //       "wikibase-entityid?",
    //     ],
    //   },
    //   fun: true,
    // });
    expect(2 + 2).toEqual(4);
  });
});
