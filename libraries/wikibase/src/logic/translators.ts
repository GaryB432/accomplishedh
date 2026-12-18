import type { EsteemedIndividual, WikiHuman } from "@accomplishedh/shared";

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

export function w2b(wh: WikiHuman): EsteemedIndividual {
  const martin: EsteemedIndividual = {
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

  return martin;
}
