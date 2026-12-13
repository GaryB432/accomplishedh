import type { Entities, ItemEntity } from "../types";

/**
 * return the first value of a record type
 * @param e record with only one entry
 * @returns the first value of the record
 */
export function firstAndOnly(e: Entities): ItemEntity {
  const keys = Object.keys(e);

  if (keys.length === 1) {
    const o = Object.values(e)[0];
    if (o && o.type === "item") {
      return o;
    }
  }
  throw new TypeError(`expected one item entity`, {
    cause: JSON.stringify(keys),
  });
}
