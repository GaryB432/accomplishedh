import { describe, expect, test } from "vitest";

import { type EsteemedIndividual } from "@accomplishedh/shared";

import { USER_AGENT } from "../constants";
import { DataFetcher } from "../data/Fetcher";
import {
  portraitFromCommonsPage,
  refreshPortraitThumbnails,
} from "./portrait-thumbnail";
import {
  type CommonsPage,
  type CommonsPages,
  type CommonsResponse,
  type ItemId,
} from "../types";

const couplaQids = ["Q9847", "Q7840"];

function limited_fetch(
  input: Request | string | URL,
  init?: RequestInit,
): Promise<Response> {
  const headers = new Headers(init?.headers);
  if (
    headers.get("Accept") === "application/sparql-results+json" &&
    headers.get("User-Agent") === USER_AGENT
  ) {
    if (typeof input === "string") {
      if (
        URL.parse(input)?.searchParams.get("titles") !== couplaQids.join("|")
      ) {
        throw new Error("test is not set up properly");
      }

      return Promise.resolve(
        new Response(JSON.stringify(commonsPagesResponse(couplaQids))),
      );
    }
  }

  return Promise.reject(new Error("404 on the 86"));
}

describe("PortraitThumbnail", () => {
  test("refreshes thumbnails", async () => {
    const subjects = couplaQids.map<
      Pick<EsteemedIndividual, "wb" | "portrait">
    >((id) => {
      return {
        portrait: {
          img: { moar: "86", other: "gone", src: "//up/a/old-wide.jpg" },
        },
        wb: { id, type: "item" },
      };
    });
    await refreshPortraitThumbnails(
      new DataFetcher(limited_fetch),
      subjects,
      250,
    );
    expect(subjects.map((s) => ({ portrait: s.portrait, wb: { id: s.wb.id } })))
      .toMatchInlineSnapshot(`
        [
          {
            "portrait": {
              "caption": undefined,
              "img": {
                "height": "306",
                "src": "https://placehold.co/250x306?text=soon",
                "width": "250",
              },
            },
            "wb": {
              "id": "Q9847",
            },
          },
          {
            "portrait": {
              "caption": undefined,
              "img": {
                "height": "306",
                "src": "https://placehold.co/250x306?text=soon",
                "width": "250",
              },
            },
            "wb": {
              "id": "Q7840",
            },
          },
        ]
      `);
  });
});

describe("commonsPagesResponse portraits", () => {
  test("commonsPagesResponse", () => {
    const m = commonsPagesResponse(couplaQids);

    expect(m).toMatchInlineSnapshot(`
      {
        "batchcomplete": "",
        "query": {
          "pages": {
            "500": {
              "ns": 0,
              "pageid": 500,
              "thumbnail": {
                "height": 0,
                "source": "https://up.wm.org/wp/commons/thumb/a/Q9847x250.jpg",
                "width": 250,
              },
              "title": "med pic of Q9847",
            },
            "501": {
              "ns": 0,
              "pageid": 501,
              "thumbnail": {
                "height": 0,
                "source": "https://up.wm.org/wp/commons/thumb/a/Q7840x250.jpg",
                "width": 250,
              },
              "title": "med pic of Q7840",
            },
          },
        },
      }
    `);
    const tt = Object.values(m.query.pages).map(portraitFromCommonsPage);
    expect(tt).toMatchInlineSnapshot(`
      [
        {
          "caption": "med pic of Q9847",
          "img": {
            "height": "0",
            "src": "https://up.wm.org/wp/commons/thumb/a/Q9847x250.jpg",
            "width": "250",
          },
        },
        {
          "caption": "med pic of Q7840",
          "img": {
            "height": "0",
            "src": "https://up.wm.org/wp/commons/thumb/a/Q7840x250.jpg",
            "width": "250",
          },
        },
      ]
    `);

    // const ss = portraitFromCommonsPage(tt,220)
  });
});

function commonsPagesResponse(qids: ItemId[]): CommonsResponse {
  return {
    batchcomplete: "",
    query: {
      pages: qids
        .map<CommonsPage>((qq, n) => {
          // const title = ``
          return {
            ns: 0,
            pageid: 500 + n,
            thumbnail: {
              height: 0,
              source: `https://up.wm.org/wp/commons/thumb/a/${qq}x250.jpg`,
              width: 250,
            },
            title: `med pic of ${qq}`,
          };
        })
        .reduce((a, b) => {
          a[b.pageid] = b;
          return a;
        }, {} as CommonsPages),
    },
  };
}
