import { describe, expect, it } from "vitest";
import { render } from "vitest-browser-svelte";
import { imageClaims } from "@accomplishedh/wikibase/mocks/claims";

import type { EsteemedEntity } from "#lib/wikibase/utils.ts";

import Headshot from "./Headshot.svelte";

describe("Headshot", () => {
  const alt = "test sample";
  const src =
    "https://th.wm.org/wp/c/thumb/2/20/e_face_-_tester.jpg/120px-&utm_campaign=api&utm_content=thumbnail";

  const claimless_manet: EsteemedEntity = {
    dob: "1832-01-23",
    images: [],
    inventory: [],
    knownFor: "French painter (1832–1883)",
    name: "Édouard Manet",
    portrait: {
      img: {
        height: "160",
        src,
        width: "120",
      },
    },
    wb: {
      descriptions: {
        en: {
          language: "en",
          value: "French painter (1832–1883)",
        },
      },
      id: "Q40599",
      labels: {
        en: {
          language: "en",
          value: "Édouard Manet",
        },
      },
      type: "item",
    },
    yob: "1832",
  };

  const specimen = {
    alt,
    entity: claimless_manet,
  };

  it("renders some list", async () => {
    const screen = await render(Headshot, specimen);

    const hs = screen.getByRole("img");

    await expect.element(hs).toHaveAttribute("src", src);
  });

  it("renders with caption", async () => {
    const sut = { ...specimen };
    sut.entity.portrait!.above = "ftw";
    const screen = await render(Headshot, sut);

    const h1 = screen.getByRole("heading", { level: 1 });

    await expect.element(h1).not.toHaveTextContent("n/a do not print this");
    await expect.element(h1).toHaveTextContent("ftw");
  });
});
