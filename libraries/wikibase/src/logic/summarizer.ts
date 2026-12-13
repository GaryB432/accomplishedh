import { onlyDefined } from "@accomplishedh/shared";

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
  entity: Pick<ItemEntity, "id" | "type" | "claims">,
  df: IDataFetcher,
): Promise<SummarizedEntity> {
  const subject = { ...entity };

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

  const claimed_entities_qids = onlyDefined(
    snaks_of_interest.map<string | undefined>(snakkedEntityId),
  );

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
  labels?: Record<string, string>,
): string {
  let stringed: string;

  // labels ??= {};

  switch (snak.datavalue.type) {
    case "globecoordinate": {
      stringed = serialize(snak.datavalue) ?? "?";
      break;
    }
    case "monolingualtext": {
      stringed = JSON.stringify(snak);
      break;
    }
    case "quantity": {
      const { amount, unit } = snak.datavalue.value;
      stringed = [amount, unit].join(" ");
      break;
    }
    case "string": {
      stringed = snak.datavalue.value;
      break;
    }
    case "time": {
      stringed = longDateFrom(snak.datavalue) ?? "?";
      break;
    }
    case "wikibase-entityid": {
      const { id } = snak.datavalue.value;
      const dict = labels ?? { [id]: id.concat(" missing label") };
      const label = dict[id];
      stringed = label ?? id.concat(" without label");
      break;
    }
    default: {
      console.log(JSON.stringify({ snak, UNHANDLED: snak.datatype }));
      stringed = snak.datatype.concat(" <- UNHANDLED");
      break;
    }
  }

  return stringed;
}
