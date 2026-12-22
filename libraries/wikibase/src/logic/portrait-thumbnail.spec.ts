import { describe, expect, test } from "vitest";

import { type BullshitEsteemedIndividual } from "@accomplishedh/shared";

import { USER_AGENT } from "../constants";
import { DataFetcher } from "../data/Fetcher";
import { refreshPortraitThumbnails } from "./portrait-thumbnail";
import {
  type CommonsPage,
  type CommonsPages,
  type CommonsResponse,
  type ItemEntity,
  type ItemId,
} from "../types";

const couplaQids = ["Q9847", "Q7840"];

type ECommonsPage = CommonsPage & ItemEntity;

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
      Pick<BullshitEsteemedIndividual, "wb" | "portrait">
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
              "above": undefined,
              "caption": undefined,
              "img": {
                "height": "0",
                "src": "https://up.wm.org/wp/commons/thumb/a/Q9847.jpg",
                "width": "250",
              },
            },
            "wb": {
              "id": "Q9847",
            },
          },
          {
            "portrait": {
              "above": undefined,
              "caption": undefined,
              "img": {
                "height": "0",
                "src": "https://up.wm.org/wp/commons/thumb/a/Q7840.jpg",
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

function commonsPagesResponse(ids: ItemId[]): CommonsResponse {
  return {
    batchcomplete: "",
    query: {
      pages: ids
        .map<ECommonsPage>((id, n) => {
          return {
            id,
            ns: 0,
            pageid: 500 + n,
            thumbnail: {
              height: 0,
              source: `https://up.wm.org/wp/commons/thumb/a/${id}.jpg`,
              width: 250,
            },
            title: id, // `med pic of ${id}`,
            type: "item",
          };
        })
        .reduce((a, b) => {
          a[b.id] = b;
          return a;
        }, {} as CommonsPages),
    },
  };
}
