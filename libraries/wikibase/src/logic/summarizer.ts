import type { Snak } from "../types/snaks";
import type { ItemEntity, SummarizedEntity } from "../types";

import { isoFrom } from "../data/timevalue";
import { fetch_entity_labels } from "../public/wb";
import { serialize } from "../data/globe-coordinate-value";
import { WIKIDATA_PERSON_PROPERTIES as P } from "../constants";
import { sleep } from "@accomplishedh/shared";

const datatype_info_map = new Map([
  ["commonsMedia", true],
  ["globe-coordinate", true],
  ["monolingualtext", true],
  ["quantity", true],
  ["string", true],
  ["time", true],
  ["url", true],
  ["wikibase-item", true],
]);

// const propertiesOfInterest = new Set([
//   P.AWARD_RECEIVED,
//   P.CAUSE_OF_DEATH,
//   P.COUNTRY_OF_CITIZENSHIP,
//   P.DATE_OF_BIRTH,
//   P.DATE_OF_DEATH,
//   P.FAMILY_NAME,
//   P.FIELD_OF_WORK,
//   P.GENDER,
//   P.GIVEN_NAME,
//   P.IMAGE,
//   P.LANGUAGE_SPOKEN,
//   P.MANNER_OF_DEATH,
//   P.NATIVE_LANGUAGE,
//   P.NOTABLE_WORK,
//   P.OCCUPATION,
//   P.PLACE_OF_BIRTH,
//   P.PLACE_OF_DEATH,
//   P.POSITION_HELD,
//   P.RESIDENCE,
// ]);

export async function fetchLabelsOfInterest(
  fetcher: (input: RequestInfo | URL, init?: RequestInit) => Promise<Response>,
): Promise<Map<string, string>> {
  // const entityLabelMap = {};

  // const labelRecord = await fetch_entity_labels(entityLabelMap, fetcher);
  // return Object.entries(labelRecord).reduce((a, [b, c]) => {
  //   a.set(b, c);
  //   return a;
  // }, new Map());
  console.log("you are getting an empty map for now");

  await sleep(2);
  return new Map();
}

export async function summarize(
  entity: ItemEntity,
  fetcher: (input: RequestInfo | URL, init?: RequestInit) => Promise<Response>,
): Promise<SummarizedEntity> {
  const subject: ItemEntity = { ...entity };

  const entityLabelMap = await fetch_label_dictionary_for_claimed_entities(
    subject,
    fetcher,
  );
  const dictionary = entityLabelMap ?? {};

  // console.log(dictionary);

  const subject_snaks = Object.values(subject.claims ?? {})
    .map((c) =>
      c
        // .filter(
        //   (q) => q.mainsnak.snaktype === "value",
        //   //  &&
        //   //   propertiesOfInterest.has(q.mainsnak.property),
        // )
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
      const v = stringify_snak_value(snak, dictionary);
      propStrings.push(v);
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

async function fetch_label_dictionary_for_claimed_entities(
  entity: ItemEntity,
  fetcher: (input: RequestInfo | URL, init?: RequestInit) => Promise<Response>,
): Promise<Record<string, string>> {
  const { claims } = entity;

  if (!claims) {
    throw new Error("missing claims");
  }

  const subject_snaks = Object.values(claims)
    .map((c) => c.map<Snak>((d) => d.mainsnak))
    .flat()
    .filter(hasSupportedDataType)
    .filter((f) => f.snaktype === "value");

  if (subject_snaks.some((snak) => !snak.property.startsWith("P"))) {
    console.error(JSON.stringify(claims, undefined, 2));
    throw new Error("only properties");
  }

  const wikibase_entity_snaks = subject_snaks.filter(
    (s) => s.datavalue?.type === "wikibase-entityid",
  );

  const snaks_of_interest = wikibase_entity_snaks;

  const claimed_entities_qids = snaks_of_interest
    .map(snakkedEntityId)
    .filter((qid) => qid !== void 0);

  return fetch_entity_labels(record_from(claimed_entities_qids), fetcher);
}

function hasSupportedDataType(snak: Snak): boolean {
  return datatype_info_map.has(snak.datatype);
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

function stringify_snak_value(
  snak: Snak,
  labelDictionary: Record<string, string>,
): string {
  const { datatype, datavalue } = snak;
  let stringed = JSON.stringify({ datatype, datavalue });

  switch (datatype) {
    case "commonsMedia": {
      // TODO handle commonsMedia #224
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
    case "monolingualtext":
    case "quantity":
    case "wikibase-form":
    case "wikibase-lexeme": {
      // skip these from the get-go;
      break;
    }
    case "string": {
      stringed = datavalue.value;
      break;
    }
    case "time": {
      stringed = datavalue.type === "time" ? isoFrom(datavalue) : "?";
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
    default: {
      console.log(JSON.stringify({ t: datatype, UNHANDLED: snak }));
      stringed = datatype.concat(" NO IDEA");
      break;
    }
  }

  return stringed;
}
