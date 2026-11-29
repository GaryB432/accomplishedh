import { describe, expect, test } from "vitest";

import { type WikiHuman } from "@accomplishedh/shared";

import type {
  CommonsPage,
  CommonsPages,
  CommonsResponse,
  ItemId,
} from "../types";

import { refreshPortraitThumbnails } from "./portrait-thumbnail";

const couplaQids = ["Q9847", "Q7840"];

function fetch(
  input: Request | string | URL,
  init?: RequestInit,
): Promise<Response> {
  if (typeof input === "string") {
    const u = URL.parse(input);
    const v = u?.searchParams.get("titles");
    if (v == couplaQids.join("|")) {
      return Promise.resolve(
        new Response(JSON.stringify(commonsPagesResponse(couplaQids))),
      );
    }
  }
  return Promise.reject(new Error("404 on the 86"));
}

const pages = couplaQids.reduce((a, id) => {
  const f: CommonsPage = {
    ns: 0,
    pageid: 0,
    thumbnail: {
      height: 20,
      source: "//soon.com/".concat(id),
      width: 15,
    },
    title: "unused",
  };

  a[id] = { ...f };
  return a;
}, {} as CommonsPages);

describe("PortraitThumbnail", () => {
  test("refreshes thumbnails", async () => {
    const subjects = couplaQids.map<Pick<WikiHuman, "portrait">>((id) => {
      return {
        entity: { id, type: "item" },
        portrait: {
          img: { moar: "86", other: "gone", src: "//up/a/old-wide.jpg" },
        },
      };
    });
    await refreshPortraitThumbnails(fetch, subjects, 220, true);
    expect(subjects).toMatchInlineSnapshot(`
      [
        {
          "entity": {
            "id": "Q9847",
            "type": "item",
          },
          "portrait": {
            "img": {
              "height": "0",
              "src": "https://up.wm.org/wp/commons/thumb/a/Q9847.jpg",
              "width": "220",
            },
          },
        },
        {
          "entity": {
            "id": "Q7840",
            "type": "item",
          },
          "portrait": {
            "img": {
              "height": "0",
              "src": "https://up.wm.org/wp/commons/thumb/a/Q7840.jpg",
              "width": "220",
            },
          },
        },
      ]
    `);
  });
});

function commonsPagesResponse(qids: ItemId[]): CommonsResponse {
  return {
    batchcomplete: "",
    query: {
      pages: qids
        .map<CommonsPage>((title, n) => {
          return {
            ns: 0,
            pageid: 500 + n,
            thumbnail: {
              height: 0,
              source: `https://up.wm.org/wp/commons/thumb/a/${title}.jpg`,
              width: 220,
            },
            title,
          };
        })
        .reduce((a, b) => {
          a[b.pageid] = b;
          return a;
        }, {} as CommonsPages),
    },
  };
}
