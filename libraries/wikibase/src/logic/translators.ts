import type { FowRootCategoryV1 } from "@accomplishedh/shared/lib/dto.types.js";
import type {
  EsteemedIndividual,
  WHBasics,
  WikiHuman,
} from "@accomplishedh/shared";

import type { ItemEntity, LanguageDictionary } from "../types.js";

import { isoFrom } from "../data/timevalue.js";
import { WIKIDATA_PERSON_PROPERTIES as P } from "../constants.js";

export function entityDateOfBirthIso(
  entity: Pick<ItemEntity, "claims">,
): string | undefined {
  const claims = entity.claims ?? {};
  if (claims[P.DATE_OF_BIRTH]) {
    const dobc = claims[P.DATE_OF_BIRTH]![0];
    if (
      dobc &&
      dobc.mainsnak.datavalue?.type === "time" &&
      dobc.mainsnak.datavalue.value.precision > 10
    ) {
      return isoFrom(dobc.mainsnak.datavalue);
    }
  }
  return undefined;
}

export function fromDictionary(
  stringByLanguage?: LanguageDictionary,
  lang = "en",
): string {
  if (stringByLanguage) {
    const term = stringByLanguage[lang];
    if (term) {
      return term.value ?? "no language value";
    }
  }

  return "no label dictionary";
}

/**
 * returns the first value from a record of string arrays
 * @param p the key of the property whose first value is returned
 * @param claims the record of stinged claims
 * @returns the first of the key's stringed values
 */
export function firstClaimString(
  p: string,
  claims: Record<string, string[]>,
): string | undefined {
  const ps = claims[p] ?? [];
  if (ps.length > 1) {
    console.warn("Excess", JSON.stringify(ps));
  }
  return ps.at(0);
}

const cats: [string, FowRootCategoryV1][] = [
  ["Art.West", "Art"],
  ["Lit.West", "Lit"],
  ["Music.West", "Music"],
  ["Science", "Science"],
];

const fowFromString = new Map(cats);

const inventoryFromFow = new Map(
  cats.map(([n, frc]) => {
    return [frc, n];
  }),
);

export function individualToWikiHuman(ei: EsteemedIndividual): WikiHuman {
  const w: WikiHuman = {
    ...toBasics(ei),
    adultbasic: "N/A",
    adultregion: "N/A",
    death: "N/A",
    era: "N/A",
    osfName: "N/A",
    props: [
      {
        name: "Language",
        seq: 2,
        source: "wikimedia",
        value: "French",
      },
    ],
    serial: ei.serial ?? "",
    sr: {
      ns: -1,
      pageid: 0,
      size: 0,
      snippet: "",
      timestamp: "1959-05-20T00:00:00Z",
      title: "N/A",
      wordcount: 0,
    },
  };
  return w;
}

export function toBasics(ei: EsteemedIndividual): WHBasics {
  const entity = ei.wb;
  const portrait = ei.portrait ?? { img: { src: "missing portrait jfyt5" } };

  const inventory = ei.inventory.map((v) => inventoryFromFow.get(v)!);

  return {
    // adultbasic: "France",
    // adultregion: "F.Isle",
    // death: "1889-08-19T00:00:00.000Z",
    dob: ei.dob, // ensure the format is not iso or ?
    entity,
    // era: "1800+",
    id: JSON.stringify(ei.wb),
    inventory,
    knownFor: ei.knownFor,
    name: ei.name,
    // osfName: "Villiers de L'Isle Adam, Auguste",
    portrait,
    // props: [],
    // serial: "14215",
    // sr: {
    //   ns: 0,
    //   pageid: 883793,
    //   size: 13450,
    //   snippet: "",
    //   timestamp: "2022-01-03T06:41:07Z",
    //   title: "Auguste Villiers de l'Isle-Adam",
    //   wordcount: 1657,
    // },
    yob: ei.yob,
  };
}

export function wikiHumanToIndividual(wh: WHBasics): EsteemedIndividual {
  const wb = wh.entity;

  if (!wb) {
    throw new Error("no wb provided");
  }

  const { dob, knownFor, name, portrait, yob } = wh;

  const flattenedInventory = Array.isArray(wh.inventory)
    ? wh.inventory
    : [wh.inventory];
  const inventory: FowRootCategoryV1[] = flattenedInventory.map((v) =>
    fowFromString.get(v ?? "Art")!,
  );

  return {
    dob: dob ?? "unknown dob",
    images: [
      {
        caption: "SPECIMEN",
        size: 0,
        src: "tbd.com",
      },
    ],
    inventory,
    knownFor,
    name,
    portrait,
    serial: undefined,
    wb,
    yob,
  };
}
