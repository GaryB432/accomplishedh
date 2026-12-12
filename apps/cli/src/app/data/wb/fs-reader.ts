import { readFileSync } from "node:fs";
import { join, normalize } from "node:path";

import type { Portrait } from "@accomplishedh/shared";

export const dataPath = "apps/next-web/src/lib/data";

type UserDetails = {
  wb: string;
  dob: string;
  name: string;
};

export function toEsteemedIndividual(s: UserDetails): EsteemedIndividual {
  const serial = "-1";
  const portrait = { img: { src: "tbd" } };

  const esteemedIndividual = {
    ...s,
    id: s.wb,
    portrait,
    serial,
  };
  return esteemedIndividual;
}

type EsteemedIndividual = {
  dob: string;
  id: string;
  name: string;
  serial: string;
  portrait: Portrait;
};

export const dataRoot = normalize(
  join(import.meta.dirname, "../../..", dataPath),
);

let everybody: EsteemedIndividual[] | undefined;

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
