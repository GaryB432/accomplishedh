import { readFileSync } from "node:fs";
import { join, normalize } from "node:path";

import { DTO, type EsteemedIndividual } from "@accomplishedh/shared";

import { readJSONSync } from "../../shared";

export const dataPath = "apps/next-web/src/lib/data";

export function toEsteemedIndividual(s: DTO.UserDetails): EsteemedIndividual {
  const esteemedIndividual: EsteemedIndividual = {
    bullshit: false,
    dob: s.dob,
    images: [],
    inventory: [],
    knownFor: "",
    name: s.name,
    serial: undefined,
    wb: {
      id: s.wb,
      type: "item",
    },
    yob: "",
  };
  return esteemedIndividual;
}

export const dataRoot = normalize(
  join(import.meta.dirname, "../../..", dataPath),
);

let everybody: EsteemedIndividual[] | undefined;
let fowData: DTO.FieldsOfWorkDatasetV1 = {
  generatedAt: "",
  people: { Q89: { fows: [] } },
  schemaVersion: 1,
};

export function readAll(): EsteemedIndividual[] {
  if (!everybody) {
    const dto = readJSONSync<DTO.UserDetails[]>(
      join(dataRoot, "identifiers.json"),
    );
    everybody = dto.map<EsteemedIndividual>((s) => {
      return toEsteemedIndividual(s);
    });
  }
  return everybody;
}

export function readFows(): Record<string, DTO.FieldsOfWorkSummaryV1> {
  const f = readFileSync(
    join(dataRoot, "wikibase/fields-of-work.json"),
    "utf-8",
  );
  fowData = JSON.parse(f) as DTO.FieldsOfWorkDatasetV1;
  return fowData.people;
}
