import { sleep } from "@accomplishedh/shared";
import { batchify } from "@accomplishedh/shared";

import type { Entities, EntityId } from "../types";
import type { EntityPropertyName } from "../data/urls";

import { Fetcher } from "../data/Fetcher.js";
import { fromDictionary } from "../logic/translators";

/**
 * Get WikiData labels for a record of identifiers
 *
 * @param id_record an object whose keys are the wikidata IDs to apply
 * @returns an object whose entries are the english labels for the wikidata items
 */
export async function fetch_entity_labels(
  id_record: Record<string, unknown>,
  fetcher: (input: RequestInfo | URL, init?: RequestInit) => Promise<Response>,
): Promise<Record<string, string>> {
  const idRecordKeys = Object.keys(id_record);
  const label_record: Record<string, string> = {};
  if (idRecordKeys.length > 0) {
    const batches = batchify(idRecordKeys);
    for (const batch of batches) {
      const labeled_people = await new Fetcher(fetcher).fetchEntities(batch, [
        "labels",
      ]);

      for (const ent of Object.values(labeled_people)) {
        label_record[ent.id] = fromDictionary(ent.labels); // .concat('@@');
      }
    }
  }
  return label_record;
}

export async function fetchEntities(
  ids: EntityId[],
  ps: EntityPropertyName[],
  fetcher: (input: RequestInfo | URL, init?: RequestInit) => Promise<Response>,
): Promise<Entities | undefined> {
  const f = new Fetcher(fetcher);
  await sleep(9);
  return f.fetchEntities(ids, ps);
}
