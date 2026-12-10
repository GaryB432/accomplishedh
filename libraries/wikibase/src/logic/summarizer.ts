import type { Snak } from "../types/snaks";
import type { IDataFetcher } from "../data/Fetcher";
import type { Claims, ItemEntity, SummarizedEntity } from "../types";

import { longDateFrom } from "../data/timevalue";
import { serialize } from "../data/globe-coordinate-value";

const datatype_info_map = new Map([
  ["commonsMedia", true],
  ["entity-schema", false],
  ["external-id", true],
  ["geo-shape", false],
  ["globe-coordinate", true],
  ["math", false],
  ["monolingualtext", true],
  ["musical-notation", false],
  ["quantity", true],
  ["string", true],
  ["tabular-data", false],
  ["time", true],
  ["url", true],
  ["wikibase-form", false],
  ["wikibase-item", true],
  ["wikibase-lexeme", false],
  ["wikibase-property", false],
  ["wikibase-sense", false],
]);

export async function summarize(
  entity: ItemEntity,
  df: IDataFetcher,
): Promise<SummarizedEntity> {
  const subject: ItemEntity = { ...entity };

  if (!subject.claims) {
    throw new Error("missing claims");
  }

  const entityLabelMap = await fetch_label_dictionary(subject.claims, df);
  const dictionary = entityLabelMap ?? {};

  const subject_snaks = Object.values(subject.claims ?? {})
    .map((subjectClaimsArray) =>
      subjectClaimsArray
        .filter(
          (q) => q.mainsnak.snaktype === "value",
          //  &&
          //   propertiesOfInterest.has(q.mainsnak.property),
        )
        .map((d) => d.mainsnak),
    )
    .flat()
    .sort(byDataType);

  const property_dictionary = subject_snaks.reduce(
    (a, snak) => {
      let propStrings = a[snak.property];
      if (!propStrings) {
        propStrings = [];
        a[snak.property] = propStrings;
      }
      propStrings.push(stringify_snak_value(snak, dictionary));
      return a;
    },
    {} as Record<string, string[]>,
  );

  const claims = property_dictionary;

  return { ...subject, summary: { claims, fun: true } };
}

function byDataType(a: Snak, b: Snak): number {
  return a.datavalue && b.datavalue
    ? a.datavalue.type.localeCompare(b.datavalue.type)
    : 0;
}

async function fetch_label_dictionary(
  claims: Claims,
  // fetcher: (input: RequestInfo | URL, init?: RequestInit) => Promise<Response>,
  df: IDataFetcher,
): Promise<Record<string, string>> {
  const givenSnaks = Object.values(claims)
    .map((c) => c.map<Snak>((d) => d.mainsnak))
    .flat();

  const wikibase_entity_snaks = givenSnaks.filter((s) =>
    datatype_info_map.get(s.datatype),
  );

  const snaks_of_interest = wikibase_entity_snaks;

  const claimed_entities_qids = snaks_of_interest
    .map<string | undefined>(snakkedEntityId)
    .filter((qid) => qid !== void 0);

  const skippedProperties = new Set(
    givenSnaks.map((s) => s.property),
  ).difference(new Set(snaks_of_interest.map((s) => s.property)));

  if (skippedProperties.size > 0) {
    const lmn = [...skippedProperties].join(", ");
    console.log(
      JSON.stringify({ givenSnaks, snaks_of_interest }, undefined, 2),
    );
    console.warn(`some were skipped ${lmn}`);
  }

  return df.fetchLabels(record_from(claimed_entities_qids));
}

function record_from(keys: string[]): Record<string, unknown> {
  return keys.reduce(
    (a, b) => {
      a[b] = b.concat("_");
      return a;
    },
    {} as Record<string, unknown>,
  );
}

function snakkedEntityId(snak: Snak): string | undefined {
  if (snak.datavalue?.type === "wikibase-entityid") {
    return snak.datavalue.value.id;
  }
  return undefined;
}

export function stringify_snak_value(
  snak: Snak,
  labelDictionary: Record<string, string>,
): string {
  const { datatype, datavalue } = snak;
  let stringed: string;

  switch (datatype) {
    case "commonsMedia": {
      stringed = datavalue.value;
      break;
    }
    case "external-id": {
      stringed = datavalue.value;
      break;
    }
    case "globe-coordinate": {
      stringed =
        datavalue.type === "globecoordinate" ? serialize(datavalue) : "?";
      break;
    }
    case "string": {
      stringed = datavalue.value;
      break;
    }
    case "time": {
      stringed = datavalue.type === "time" ? longDateFrom(datavalue) : "?";
      break;
    }
    case "url": {
      stringed = datavalue.value;
      break;
    }
    case "wikibase-item": {
      if (datavalue.type === "wikibase-entityid") {
        stringed =
          labelDictionary[datavalue.value.id] ??
          datavalue.value.id.concat(" without label");
      } else {
        stringed = datavalue.value;
      }
      break;
    }
    // case "entity-schema":
    // case "geo-shape":
    // case "math":
    // case "monolingualtext":
    // case "musical-notation":
    // case "quantity":
    // case "tabular-data":
    // case "wikibase-form":
    // case "wikibase-lexeme":
    // case "wikibase-property":
    // case "wikibase-sense": {
    //   // ignore these
    //   break;
    // }

    default: {
      console.log(JSON.stringify({ datatype, UNHANDLED: snak }));
      stringed = datatype.concat(" <- UNHANDLED");
      break;
    }
  }

  return stringed;
}
