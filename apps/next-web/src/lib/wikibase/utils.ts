import {
  DTO,
  type AccomplishedHuman,
  type EsteemedIndividual,
} from "@accomplishedh/shared";
import {
  DataFetcher,
  WIKIDATA_PERSON_PROPERTIES as P,
  stringify_snak_value,
  timevalue,
  type Entities,
  type IDataFetcher,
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

export function toAccomplishedH(
  subject: Pick<ItemEntity, "type" | "id" | "labels">,
): AccomplishedHuman {
  const name: string = fromDictionary(subject.labels) ?? subject.id;

  return {
    images: [],
    name,
    serial: undefined,
    wb: subject,
  };
}

export function to_Stubbed_EsteemedEntity(wb: ItemEntity): EsteemedEntity {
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
): AccomplishedHuman {
  return {
    images: [],
    name: ud.name,
    serial: undefined,
    wb: { id: ud.wb, type: "item" },
  };
}

export async function fetchDayFeatureds(
  featuredJson: FeaturedDTO[],
  date: string,
  df: IDataFetcher,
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
        (await df.fetchEntities(
          featureds.map<string>((f) => f.entity),
          ["labels", "descriptions", "claims"],
        )) ?? {};
    } catch (e) {
      console.error("Failed to fetch featured entities in layout:", e);
    }
  }

  const humans: EsteemedEntity[] = Object.values(featuredEntities)
    .filter((h) => h.type === "item")
    .map(to_Stubbed_EsteemedEntity);

  return humans;
}

/** @deprecated */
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
    .map(to_Stubbed_EsteemedEntity);

  return humans;
}

export function toEsteemedEntity(subject: ItemEntity): EsteemedEntity {
  const ah = toAccomplishedH(subject);

  const achievements =
    fromDictionary(subject.descriptions) ?? "undisclosed achievements";

  const claims = subject.claims ?? {};

  const xnks = Object.values(claims)
    .flat()
    .map((c) => c.mainsnak)
    .filter((s) => s.datavalue.type === "string")
    .map((s) => stringify_snak_value(s));

  const dobClaims = claims[P.DATE_OF_BIRTH];

  let dob = "N/A";
  if (dobClaims) {
    const dobc = dobClaims.at(0);
    if (dobc && dobc.mainsnak.datavalue.type === "time") {
      dob = timevalue.isoFrom(dobc.mainsnak.datavalue).slice(0, 10);
    }
  }

  return {
    ...ah,
    dob,
    images: [],
    inventory: [],
    knownFor: achievements,
    yob: "",
  };
}
