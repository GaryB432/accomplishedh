import { readFileSync } from "node:fs";
import { join, normalize } from "node:path";

import type {
  FieldsOfWorkDatasetV1,
  FieldsOfWorkSummaryV1,
} from "@accomplishedh/shared/lib/dto.types";

import type { EsteemedIndividual } from "../../shared";

export const dataPath = "apps/next-web/src/lib/data";

type UserDetails = {
  wb: string;
  dob: string;
  name: string;
};

export function toEsteemedIndividual(s: UserDetails): EsteemedIndividual {
  const portrait = { img: { src: "tbd" } };

  const esteemedIndividual = {
    dob: s.dob,
    id: s.wb,
    name: s.name,
    portrait,
    serial: undefined,
  };
  return esteemedIndividual;
}

export const dataRoot = normalize(
  join(import.meta.dirname, "../../..", dataPath),
);

let everybody: EsteemedIndividual[] | undefined;
let fowData: FieldsOfWorkDatasetV1 = {
  generatedAt: "",
  people: { Q89: { fows: [] } },
  schemaVersion: 1,
};

export function readAll(): EsteemedIndividual[] {
  if (!everybody) {
    const dto = JSON.parse(
      readFileSync(join(dataRoot, "identifiers.json"), "utf-8"),
    ) as Array<UserDetails>;
    everybody = dto.map<EsteemedIndividual>((s) => {
      return toEsteemedIndividual(s);
    });
  }
  return everybody;
}

export function readFows(): Record<string, FieldsOfWorkSummaryV1> {
  const f = readFileSync(
    join(dataRoot, "wikibase/fields-of-work.json"),
    "utf-8",
  );
  fowData = JSON.parse(f) as FieldsOfWorkDatasetV1;
  return fowData.people;
}
