import { join, normalize } from "node:path";

import type { FlatExperimentalGuy } from "@accomplishedh/wikibase";

import { DTO } from "@accomplishedh/shared";

import { readJSONSync } from "../../shared";

export const dataPath = "apps/next-web/src/lib/data";

let everybody: Individual[] | undefined;
let fowData: DTO.FieldsOfWorkDatasetV1 | undefined;
type Individual = Pick<FlatExperimentalGuy, "dob" | "name" | "serial" | "wb">;

export function toEsteemedIndividual(ud: DTO.UserDetails): Individual {
  return {
    dob: ud.dob,
    // images: [],
    // inventory: [],
    // knownFor: "",
    name: ud.name,
    serial: undefined,
    wb: { id: ud.wb, type: "item" },
    // yob: "",
  };
}

export const dataRoot = normalize(
  join(import.meta.dirname, "../../..", dataPath),
);

export function readAll(): Individual[] {
  if (!everybody) {
    const dto = readJSONSync<DTO.UserDetails[]>(
      join(dataRoot, "identifiers.json"),
    );
    everybody = dto.map(toEsteemedIndividual);
  }
  return everybody;
}

export function readFows(): Record<string, DTO.FieldsOfWorkSummaryV1> {
  if (!fowData) {
    fowData = readJSONSync<DTO.FieldsOfWorkDatasetV1>(
      join(dataRoot, "wikibase/fields-of-work.json"),
    );
  }
  return fowData.people;
}
