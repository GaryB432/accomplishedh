import { describe, expect, test } from "vitest";

import type {
  Entities,
  ItemEntity,
  PropertyEntity,
  WikibaseResponse,
} from "../types.js";

import { Fetcher } from "./Fetcher.js";

async function fetch_a_response(
  input: RequestInfo | URL,
  init?: RequestInit,
): Promise<Response> {
  await new Promise((resolve) => setTimeout(resolve, 100));
  console.log(JSON.stringify({ input }));

  const url = input instanceof Request ? new URL(input.url) : new URL(input);

  console.log(JSON.stringify({ input, url }));
  const ps = url.searchParams;

  const headers = { "Content-Type": "application/json" };
  if (ps.get("action") === "wbgetentities") {
    const ids = ps.get("ids");
    if (ids) {
      const pids = ids.split("|");

      const entities = pids
        .map<ItemEntity | PropertyEntity>((id) => {
          return {
            datatype: "wikibase-item",
            id,
            type: "property",
          };
        })
        .reduce((a, b) => {
          a[b.id] = b;
          return a;
        }, {} as Entities);

      return new Response(JSON.stringify({ entities, success: 1 }), {
        headers,
        status: 200,
      });
    }
  }

  console.error("not a request we can deal with atm");

  //   // Simulate an HTTP 404 (resolves, does NOT reject)
  return new Response(JSON.stringify({ error: "Not Found" }), {
    headers,
    status: 404,
  });
  //   return Promise.resolve(new Response());
}

describe("fetcher", () => {
  test("types", () => {
    expect(propertiesResponse.success).toEqual(1);
  });
});

describe("fetcher", () => {
  const sut = new Fetcher(fetch_a_response);
  test("fetches entities", async () => {
    const fetchedEntities = await sut.fetchEntities(["a", "b"], ["claims"]);
    expect(fetchedEntities).toEqual({
      a: {
        datatype: "wikibase-item",
        id: "a",
        type: "property",
      },
      b: {
        datatype: "wikibase-item",
        id: "b",
        type: "property",
      },
    });
  });
});

const propertiesResponse: WikibaseResponse = {
  entities: {
    P101: {
      datatype: "wikibase-item",
      id: "P101",
      labels: { en: { language: "en", value: "field of work" } },
      type: "property",
    },
    P166: {
      datatype: "wikibase-item",
      id: "P166",
      labels: { en: { language: "en", value: "award received" } },
      type: "property",
    },
    P18: {
      datatype: "commonsMedia",
      id: "P18",
      labels: { en: { language: "en", value: "image" } },
      type: "property",
    },
    P21: {
      datatype: "wikibase-item",
      id: "P21",
      labels: { en: { language: "en", value: "sex or gender" } },
      type: "property",
    },
    P27: {
      datatype: "wikibase-item",
      id: "P27",
      labels: { en: { language: "en", value: "country of citizenship" } },
      type: "property",
    },
    P509: {
      datatype: "wikibase-item",
      id: "P509",
      labels: { en: { language: "en", value: "cause of death" } },
      type: "property",
    },
    P569: {
      datatype: "time",
      id: "P569",
      labels: { en: { language: "en", value: "date of birth" } },
      type: "property",
    },
    P570: {
      datatype: "time",
      id: "P570",
      labels: { en: { language: "en", value: "date of death" } },
      type: "property",
    },
    P734: {
      datatype: "wikibase-item",
      id: "P734",
      labels: { en: { language: "en", value: "family name" } },
      type: "property",
    },
    P735: {
      datatype: "wikibase-item",
      id: "P735",
      labels: { en: { language: "en", value: "given name" } },
      type: "property",
    },
  },
  success: 1,
};

const entitiesResponse: WikibaseResponse = {
  entities: {
    Q10855212: {
      id: "Q10855212",
      labels: {
        en: {
          language: "en",
          value: "Commander of the Legion of Honour",
        },
      },
      type: "item",
    },
    Q130759535: {
      id: "Q130759535",
      labels: {
        en: {
          language: "en",
          value: "Grand Prix littéraire de la Ville de Paris",
        },
      },
      type: "item",
    },
    Q140373289: {
      id: "Q140373289",
      labels: {},
      type: "item",
    },
    Q1465214: {
      id: "Q1465214",
      labels: {
        en: {
          language: "en",
          value: "Médaille militaire",
        },
      },
      type: "item",
    },
    Q2727598: {
      id: "Q2727598",
      labels: {
        en: {
          language: "en",
          value: "Croix de guerre 1914–1918",
        },
      },
      type: "item",
    },
    Q3421279: {
      id: "Q3421279",
      labels: {
        en: {
          language: "en",
          value: "Raymone Duchâteau",
        },
      },
      type: "item",
    },
    Q39: {
      id: "Q39",
      labels: {
        en: {
          language: "en",
          value: "Switzerland",
        },
      },
      type: "item",
    },
    Q45656: {
      id: "Q45656",
      labels: {
        en: {
          language: "en",
          value: "Limoges",
        },
      },
      type: "item",
    },
    Q6581097: {
      id: "Q6581097",
      labels: {
        en: {
          language: "en",
          value: "male",
        },
      },
      type: "item",
    },
    Q90: {
      id: "Q90",
      labels: {
        en: {
          language: "en",
          value: "Paris",
        },
      },
      type: "item",
    },
  },
  success: 1,
};
