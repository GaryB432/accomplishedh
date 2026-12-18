import { DTO, type AccomplishedHuman, type EsteemedIndividual } from "@accomplishedh/shared";
import {
  DataFetcher,
  type Entities,
  type ItemEntity,
  type ItemId,
  type LanguageDictionary,
} from "@accomplishedh/wikibase";

export type EsteemedEntity = EsteemedIndividual & { wb: ItemEntity };

type ISODate = string;

export type FeaturedDTO = [ItemId, ISODate];

export type FlatFeaturedInfo = {
  entity: string;
  on: string;
};

export function fromDictionary(
  dictionary: Readonly<LanguageDictionary> | undefined,
  language = "en",
): string | undefined {
  if (dictionary && language in dictionary) {
    return dictionary[language].value;
  }
}

/** @deprecated */
export function toAccomplishedH(subject: ItemEntity): EsteemedIndividual {
  const name: string = fromDictionary(subject.labels) ?? subject.id;

  return {
    dob: "",
    images: [],
    inventory: [],
    knownFor: "",
    name,
    serial: undefined,
    wb: subject,
    yob: "",
  };
}

export function toJUNKEsteemedIndividual_reallyEntity(
  wb: ItemEntity,
): EsteemedEntity {
  return {
    dob: "tbd",
    images: [],
    inventory: [],
    knownFor: "a temporary status",
    name: wb.title ?? wb.id,
    serial: undefined,
    wb,
    yob: "",
  };
}

export function userDetailsToIndividual(
  ud: DTO.UserDetails,
): EsteemedIndividual {
  return {
    dob: ud.dob,
    images: [],
    inventory: [],
    knownFor: "",
    name: ud.name,
    serial: undefined,
    wb: { id: ud.wb, type: "item" },
    yob: "",
  };
}

export async function grabDayFeatureds(
  featuredJson: FeaturedDTO[],
  date: string,
  fetcher: typeof globalThis.fetch,
): Promise<EsteemedEntity[]> {
  const on = date.slice(0, 10);

  const featureds: FlatFeaturedInfo[] = featuredJson
    .filter(([entity, stamp]) => entity && stamp === on)
    .map<FlatFeaturedInfo>(([entity, on]) => {
      return { entity, on };
    });

  let featuredEntities: Entities = {};
  if (featureds.length > 0) {
    try {
      featuredEntities =
        (await new DataFetcher(fetcher).fetchEntities(
          featureds.map<string>((f) => f.entity),
          ["labels", "descriptions", "claims"],
        )) ?? {};
    } catch (e) {
      console.error("Failed to fetch featured entities in layout:", e);
    }
  }

  const humans: EsteemedEntity[] = Object.values(featuredEntities)
    .filter((h) => h.type === "item")
    .map(toJUNKEsteemedIndividual_reallyEntity);

  return humans;
}
