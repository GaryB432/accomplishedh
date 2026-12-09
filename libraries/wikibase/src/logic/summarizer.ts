import type { Snak } from "../types/snaks";
import type { IDataFetcher } from "../data/Fetcher";
import type { Claims, ItemEntity, SummarizedEntity } from "../types";

import { longDateFrom } from "../data/timevalue";
import { serialize } from "../data/globe-coordinate-value";

// const propsOfInterest = new Set([
//   p.AWARD_RECEIVED,
//   p.BIBLIOGRAPHY,
//   p.CAUSE_OF_DEATH,
//   p.CHILD,
//   p.COUNTRY_OF_CITIZENSHIP,
//   p.DATE_OF_BIRTH,
//   p.DATE_OF_DEATH,
//   p.DOCTORAL_ADVISOR,
//   p.DOCTORAL_STUDENT,
//   p.EDUCATED_AT,
//   p.EMPLOYER,
//   p.FAMILY_NAME,
//   p.FATHER,
//   p.FIELD_OF_WORK,
//   p.GENDER,
//   p.GIVEN_NAME,
//   p.HEIGHT,
//   p.LANGUAGE_SPOKEN,
//   p.MANNER_OF_DEATH,
//   p.MEMBER_OF,
//   p.MOTHER,
//   p.NATIVE_LANGUAGE,
//   p.NOTABLE_WORK,
//   p.OCCUPATION,
//   p.OFFICIAL_WEBSITE,
//   p.ORCID_ID,
//   p.PLACE_OF_BIRTH,
//   p.PLACE_OF_DEATH,
//   p.POLITICAL_PARTY,
//   p.POSITION_HELD,
//   p.RELIGION,
//   p.RESIDENCE,
//   p.SPOUSE,
// ]);

const datatype_info_map = new Map([
  ["commonsMedia", true],
  ["external-id", true],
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
    datatype_info_map.has(s.datatype),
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
    default: {
      console.log(JSON.stringify({ t: datatype, UNHANDLED: snak }));
      stringed = datatype.concat(" NO IDEA");
      break;
    }
  }

  return stringed;
}
