import { describe, expect, test, vi } from "vitest";

import type { FlatExperimentalGuy, ItemEntity } from "@accomplishedh/wikibase";
import type {
  BullshitIndividual,
  BullshitIndividual as EsteemedIndividual,
} from "@accomplishedh/shared";

import { checkForTweet, humanUrl } from "./tweeter";

vi.mock("./style-functions", () => {
  return {
    coolors: {
      good: (s: string) => `g[${s}]`,
      warn: (s: string) => `w[${s}]`,
    },
  };
});

const martin_bullshit: BullshitIndividual = {
  dob: "1851-03-16",
  images: [],
  inventory: ["Science"],
  knownFor: "One of the founders of virology",
  name: "Martinus Beijerinck",
  serial: "631",
  wb: {
    id: "Q25539274",
    type: "item",
  },
  yob: "1851",
};

const martin: FlatExperimentalGuy = {
  ...martin_bullshit.wb,
  ...martin_bullshit,
};

describe("Tweeter", () => {
  test("humanUrl serial", () => {
    expect(humanUrl(martin)).toEqual(
      "https://humanaccomplishment.com/human/631",
    );
  });
  test("humanUrl", () => {
    expect(humanUrl({ ...martin, serial: undefined })).toEqual(
      "https://accomplishedh-next-web.vercel.app/human/Q25539274",
    );
  });

  test("checkForTweet", () => {
    const { enhancedText, raw, valid } = checkForTweet({
      ...martin,
      knownFor: "a fine gentleman",
      serial: undefined,
    });
    expect(valid).toBeTruthy();
    expect(raw).toEqual(
      "Born this day 1851. a fine gentleman #botd #humans #science #humanaccomplishment https://accomplishedh-next-web.vercel.app/human/Q25539274",
    );
    expect(enhancedText).toEqual(
      "g[Born this day 1851. a fine gentleman #botd #humans #science #humanaccomplishment https://accomplishedh-next-web.vercel.app/human/Q25539274]",
    );
  });
  test("checkForTweet bad article", () => {
    const { enhancedText, raw, valid } = checkForTweet({
      ...martin,
      inventory: ["Science"],
      knownFor: "just BS",
      serial: undefined,
    });
    expect(valid).toBeTruthy();
    expect(raw).toEqual(
      "Born this day 1851. just BS #botd #humans #science #humanaccomplishment https://accomplishedh-next-web.vercel.app/human/Q25539274",
    );
    expect(enhancedText).toEqual(
      "g[Born this day 1851. just BS #botd #humans #science #humanaccomplishment https://accomplishedh-next-web.vercel.app/human/Q25539274]",
    );
  });

  test("checkForTweet too long", () => {
    const { enhancedText, raw, valid } = checkForTweet({
      ...martin,
      knownFor:
        "a Lorem, ipsum dolor sit amet consectetur adipisicing elit. Tempore at repellendus nemo laborum voluptas, nesciunt veniam obcaecati suscipit inventore exercitationem tempora vitae odit alias necessitatibus. Cum voluptates autem corrupti repudiandae! Now is the time for all good men to come to the aid of their country!",
      serial: undefined,
    });
    expect(valid).toBeFalsy();
    expect(raw).toEqual(
      "Born this day 1851. a Lorem, ipsum dolor sit amet consectetur adipisicing elit. Tempore at repellendus nemo laborum voluptas, nesciunt veniam obcaecati suscipit inventore exercitationem tempora vitae odit alias necessitatibus. Cum voluptates autem corrupti repudiandae! Now is the time for all good men to come to the aid of their country! #botd #humans #science #humanaccomplishment https://accomplishedh-next-web.vercel.app/human/Q25539274",
    );
    expect(enhancedText).toEqual(
      "g[Born this day 1851. a Lorem, ipsum dolor sit amet consectetur adipisicing elit. Tempore at repellendus nemo laborum voluptas, nesciunt veniam obcaecati suscipit inventore exercitationem tempora vitae odit alias necessitatibus. Cum voluptates autem corrupti repudiandae! Now is th]w[e time for all good men to come to the aid of their country! #botd #humans #science #humanaccomplishment https://accomplishedh-next-web.vercel.app/human/Q25539274]",
    );
  });

  test("checkForTweet 1 footnote", () => {
    const { enhancedText, raw, valid } = checkForTweet({
      ...martin,
      knownFor: "a figure [1] in the world",
      serial: undefined,
    });
    expect(raw).toEqual(
      "Born this day 1851. a figure [1] in the world #botd #humans #science #humanaccomplishment https://accomplishedh-next-web.vercel.app/human/Q25539274",
    );
    expect(valid).toBeFalsy();
    expect(enhancedText).toEqual(
      "g[Born this day 1851. a figure]w[ [1]]g[ in the world #botd #humans #science #humanaccomplishment https://accomplishedh-next-web.vercel.app/human/Q25539274]",
    );
  });

  test("checkForTweet 2 footnote", () => {
    const { enhancedText, raw, valid } = checkForTweet({
      ...martin,
      knownFor: "an important figure[1] in the world of unit testing[205]",
    });
    expect(valid).toBeFalsy();
    expect(raw).toEqual(
      "Born this day 1851. an important figure[1] in the world of unit testing[205] #botd #humans #science #humanaccomplishment https://humanaccomplishment.com/human/631",
    );
    expect(enhancedText).toEqual(
      "g[Born this day 1851. an important figure]w[[1]]g[ in the world of unit testing]w[[205]]g[ #botd #humans #science #humanaccomplishment https://humanaccomplishment.com/human/631]",
    );
  });
});
