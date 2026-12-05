import { describe, expect, test } from "vitest";

import {
  the_url_for_to_get_entities,
  image_query_url,
  thumbnail_query_url,
} from "./urls";

describe("Urls", () => {
  test("wbgetentities", () => {
    expect(
      the_url_for_to_get_entities({
        ids: ["Q1", "Q2"],
        props: ["labels", "claims"],
      }),
    ).toEqual(
      "https://www.wikidata.org/w/api.php?action=wbgetentities&ids=Q1%7CQ2&props=labels%7Cclaims&languages=en&format=json&origin=*",
    );
  });
  test("queries", () => {
    expect(
      image_query_url([
        "Albert Einstein Head.jpg",
        "Vladimir Korolenko bw.jpg",
      ]),
    ).toEqual(
      "https://commons.wikimedia.org/w/api.php?action=query&titles=File%3AAlbert+Einstein+Head.jpg%7CFile%3AVladimir+Korolenko+bw.jpg&prop=imageinfo&iiprop=url%7Cmetadata%7Csize%7Cmime%7Cextmetadata&iiurlwidth=330&format=json&origin=*",
    );
    expect(thumbnail_query_url(["Q937"], 320)).toEqual(
      "https://www.wikidata.org/w/api.php?action=query&titles=Q937&prop=pageimages&pithumbsize=320&format=json&origin=*",
    );
    expect(thumbnail_query_url(["Q937", "Q1234"], 100)).toEqual(
      "https://www.wikidata.org/w/api.php?action=query&titles=Q937%7CQ1234&prop=pageimages&pithumbsize=100&format=json&origin=*",
    );
  });
});
