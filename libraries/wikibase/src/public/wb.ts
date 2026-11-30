import type { Entity, EntityId } from "../types.js"; // TODO weird extensions

import { Fetcher } from "../data/Fetcher.js";

export async function fetchDetailedEntity(
  id: EntityId,
  fetcher: (input: RequestInfo | URL, init?: RequestInit) => Promise<Response>,
): Promise<Entity | undefined> {
  const f = new Fetcher(fetcher);
  const entities = await f.fetchEntities(
    [id],
    ["labels", "descriptions", "aliases", "claims", "sitelinks"],
  );

  return entities ? entities[id] : undefined;
}

