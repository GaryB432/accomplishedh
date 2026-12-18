import {
  DTO,
  type EsteemedIndividual,
  type RequireOneField,
} from "@accomplishedh/shared";
import {
  DataFetcher,
  type Entities,
  type ItemEntity,
  type ItemId,
  type LanguageDictionary,
} from "@accomplishedh/wikibase";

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

export function toJUNKEsteemedIndividual(e: {
  id: string;
  type: "item";
}): EsteemedIndividual {
  return {
    dob: "",
    images: [],
    inventory: [],
    knownFor: "",
    name: "",
    serial: undefined,
    wb: e,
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
): Promise<EsteemedIndividual[]> {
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

  const humans: EsteemedIndividual[] = Object.values(featuredEntities)
    .filter((h) => h.type === "item")
    .map(toJUNKEsteemedIndividual);

  return humans;
}
