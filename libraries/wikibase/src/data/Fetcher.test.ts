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

      return new Response(JSON.stringify({ success: 1, entities }), {
        status: 200,
        headers,
      });
    }
  }

  console.error("not a request we can deal with atm");

  //   // Simulate an HTTP 404 (resolves, does NOT reject)
  return new Response(JSON.stringify({ error: "Not Found" }), {
    status: 404,
    headers,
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
    P166: {
      type: "property",
      datatype: "wikibase-item",
      id: "P166",
      labels: { en: { language: "en", value: "award received" } },
    },
    P509: {
      type: "property",
      datatype: "wikibase-item",
      id: "P509",
      labels: { en: { language: "en", value: "cause of death" } },
    },
    P27: {
      type: "property",
      datatype: "wikibase-item",
      id: "P27",
      labels: { en: { language: "en", value: "country of citizenship" } },
    },
    P569: {
      type: "property",
      datatype: "time",
      id: "P569",
      labels: { en: { language: "en", value: "date of birth" } },
    },
    P570: {
      type: "property",
      datatype: "time",
      id: "P570",
      labels: { en: { language: "en", value: "date of death" } },
    },
    P734: {
      type: "property",
      datatype: "wikibase-item",
      id: "P734",
      labels: { en: { language: "en", value: "family name" } },
    },
    P101: {
      type: "property",
      datatype: "wikibase-item",
      id: "P101",
      labels: { en: { language: "en", value: "field of work" } },
    },
    P21: {
      type: "property",
      datatype: "wikibase-item",
      id: "P21",
      labels: { en: { language: "en", value: "sex or gender" } },
    },
    P735: {
      type: "property",
      datatype: "wikibase-item",
      id: "P735",
      labels: { en: { language: "en", value: "given name" } },
    },
    P18: {
      type: "property",
      datatype: "commonsMedia",
      id: "P18",
      labels: { en: { language: "en", value: "image" } },
    },
  },
  success: 1,
};

const entitiesResponse: WikibaseResponse = {
  entities: {
    Q3421279: {
      type: "item",
      id: "Q3421279",
      labels: {
        en: {
          language: "en",
          value: "Raymone Duchâteau",
        },
      },
    },
    Q6581097: {
      type: "item",
      id: "Q6581097",
      labels: {
        en: {
          language: "en",
          value: "male",
        },
      },
    },
    Q90: {
      type: "item",
      id: "Q90",
      labels: {
        en: {
          language: "en",
          value: "Paris",
        },
      },
    },
    Q45656: {
      type: "item",
      id: "Q45656",
      labels: {
        en: {
          language: "en",
          value: "Limoges",
        },
      },
    },
    Q140373289: {
      type: "item",
      id: "Q140373289",
      labels: {},
    },
    Q10855212: {
      type: "item",
      id: "Q10855212",
      labels: {
        en: {
          language: "en",
          value: "Commander of the Legion of Honour",
        },
      },
    },
    Q2727598: {
      type: "item",
      id: "Q2727598",
      labels: {
        en: {
          language: "en",
          value: "Croix de guerre 1914–1918",
        },
      },
    },
    Q1465214: {
      type: "item",
      id: "Q1465214",
      labels: {
        en: {
          language: "en",
          value: "Médaille militaire",
        },
      },
    },
    Q130759535: {
      type: "item",
      id: "Q130759535",
      labels: {
        en: {
          language: "en",
          value: "Grand Prix littéraire de la Ville de Paris",
        },
      },
    },
    Q39: {
      type: "item",
      id: "Q39",
      labels: {
        en: {
          language: "en",
          value: "Switzerland",
        },
      },
    },
  },
  success: 1,
};
