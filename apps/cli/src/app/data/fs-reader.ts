/* eslint-disable @typescript-eslint/no-deprecated */

import { join, normalize } from "node:path/posix";
import { readdirSync, readFileSync } from "node:fs";

import { type EuroHuman } from "@accomplishedh/shared";

import { readJSONSync } from "../shared";

export const dataPath = "apps/web/static/data";

const dataRoot = normalize(join(import.meta.dirname, "../../../", dataPath));

let everybody: EuroHuman[] | undefined;
let idBySerial: Record<string, string> | undefined;

/** @deprecated */
export function readAll(): EuroHuman[] {
  if (!everybody) {
    everybody = [];
    const shardsDir = join(dataRoot, "shards");
    const fn = readdirSync(shardsDir).map((a) => join(shardsDir, a));
    for (const shardPath of fn) {
      const humans = JSON.parse(
        readFileSync(shardPath, "utf-8"),
      ) as EuroHuman[];
      everybody.push(...humans);
    }
    everybody.sort((a, b) => a.id.localeCompare(b.id));
  }
  return everybody;
}

/** @deprecated */
export function readById(id: string): EuroHuman | undefined {
  const all = readAll();
  return all.filter((h) => h.id === id)[0];
}

export function serialToId(serial: string): string | undefined {
  if (!idBySerial) {
    idBySerial = readJSONSync<Record<string, string>>(
      join(dataRoot, "serials.json"),
    );
  }
  return idBySerial[ΘpadSerialForKey(serial)];
}

function ΘpadSerialForKey(serial: string): string {
  throw new Error("shards organization is not supported");
}
