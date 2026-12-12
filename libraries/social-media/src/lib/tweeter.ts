import type { FowRootCategoryV1 } from "@accomplishedh/shared/lib/dto.types";

import { coolors } from "./style-functions.js";

const twitter = {
  parseTweet: (t: string) => {
    // TODO handle this
    return {
      valid: t.length < 280,
      validRangeEnd: Math.min(280, t.length) - 1,
    };
  },
};

type LaudedIndividual = {
  id: string;
  // dob: string;
  // era: string;
  yob: string;
  name: string;
  // death: string;
  serial: string | undefined;
  // osfName: string;
  knownFor: string;
  // adultbasic: string;
  // portrait: Portrait;
  // adultregion: string;
  inventory: string | string[];
};

const htags: Record<FowRootCategoryV1, string> = {
  Art: "#art",
  Lit: "#literature",
  Music: "#music",
  Science: "#science",
};

type CheckedTweet = {
  enhancedText: string;
  raw: string;
  valid: boolean;
};

function onlyDefined<T>(a: Array<T | undefined>): Array<T> {
  return a.filter((s) => s !== void 0);
}

export function checkForTweet(human: LaudedIndividual): CheckedTweet {
  const inventories = (
    Array.isArray(human.inventory) ? human.inventory : [human.inventory]
  ) as FowRootCategoryV1[];

  const tags = [
    "#botd",
    "#humans",
    ...onlyDefined(inventories.map((inv) => htags[inv])),
    "#humanaccomplishment",
  ];
  const preamble = `Born this day ${human.yob}.`;
  const text = [preamble, human.knownFor, ...tags, humanUrl(human)]
    .filter((j) => !!j)
    .join(" ");

  let enhancedText = coolors.good(text);

  let valid: boolean;

  const hda = { marker: 0, p: ["", text.trim()] };

  // const [hdap0, hdap1] = hda.p;
  const hdap0 = hda.p[0] ?? "";
  const hdap1 = hda.p[1] ?? "";

  valid = hda.marker === 0 && hdap1.length > 0;

  if (!valid) {
    enhancedText = enhanceParts(
      `${preamble} `,
      hdap0,
      `${hdap1} ${tags.join(" ")} ${humanUrl(human)}`,
    );
  }

  if (valid) {
    const cfn = checkForFootnotes(text);
    enhancedText = cfn.enhancedText;
    valid = cfn.valid;
  }

  const { valid: ok, validRangeEnd } = twitter.parseTweet(text);
  if (!ok) {
    valid = false;
    enhancedText = enhanceParts(
      text.slice(0, validRangeEnd),
      text.slice(validRangeEnd),
    );
  }
  const raw = text;
  return { enhancedText, raw, valid };
}

export function humanUrl(human: LaudedIndividual): string {
  return human.serial
    ? `https://humanaccomplishment.com/human/${human.serial}`
    : `https://accomplishedh-next-web.vercel.app/human/${human.id}`;
}

function checkForFootnotes(text: string): CheckedTweet {
  const parts: string[] = [];
  let ctext = text;
  let match: null | RegExpMatchArray;
  do {
    match = ctext.match(/\s*\[\d+\]/);
    if (match) {
      parts.push(ctext.slice(0, match.index), match[0]);
      ctext = ctext.slice((match.index ?? 0) + match[0].length);
    } else {
      parts.push(ctext);
    }
  } while (match);
  const enhancedText = enhanceParts(...parts);
  const valid = parts.length === 1;

  const raw = text;
  return { enhancedText, raw, valid };
}

function enhanceParts(...parts: string[]) {
  return parts
    .map((part, i) => (i % 2 === 0 ? coolors.good(part) : coolors.warn(part)))
    .join("");
}
