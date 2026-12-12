import { readFileSync } from "node:fs";
import { join, normalize } from "node:path";

import type { EsteemedIndividual } from "../../shared";

export const dataPath = "apps/next-web/src/lib/data";

type UserDetails = {
  wb: string;
  dob: string;
  name: string;
};

export function toEsteemedIndividual(s: UserDetails): EsteemedIndividual {
  // const serial = "-1";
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
