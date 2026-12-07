import type {
  EntityQid,
  FowRootCategoryV1,
} from "@accomplishedh/shared/lib/dto.types.js";

import type { ItemEntity, LanguageDictionary } from "../types.js";

import { isoFrom } from "../data/timevalue.js";
import { WIKIDATA_PERSON_PROPERTIES as P } from "../constants.js";

/** @deprecated */
const categories: Map<EntityQid, FowRootCategoryV1> = new Map([
  ["Q36649", "Art"],
  ["Q8242", "Lit"],
  ["Q9730", "Music"],
  ["Q336", "Science"],
]); // TODO compute by reverse ROOTS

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
  return "dunno af";
}

export function asQid(value: string): `Q${number}` {
  if (!/^Q\d+$/.test(value)) {
    throw new Error(`Invalid field-of-work id: ${value}`);
  }

  return value as `Q${number}`;
}

/** @deprecated */
export function extractValue(typedValue: { value: string }): string {
  const popped = typedValue.value.split("/").pop();
  if (!popped) {
    throw new Error("no pop");
  }
  return popped;
}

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

export function firstClaimDate(
  p: string,
  claims: Record<string, string[]>,
): Date | undefined {
  const ds = firstClaimString(p, claims);
  return ds ? new Date(ds) : undefined;
}
