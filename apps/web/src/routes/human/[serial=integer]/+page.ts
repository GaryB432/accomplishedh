import type { SummarizedEntity } from "@accomplishedh/wikibase";

import { summarize } from "@accomplishedh/wikibase";
import { firstAndOnly } from "@accomplishedh/shared";
import { DataFetcher } from "@accomplishedh/wikibase";

import type { PageLoad } from "./$types";

export const load = (async ({ data, fetch }) => {
  const df = new DataFetcher(fetch);
  let summarized: SummarizedEntity | undefined;
  let labels: Record<string, string> | undefined;

  if (data.human.entity?.id) {
    const entities = await df.fetchEntities(
      [data.human.entity.id],
      ["labels", "aliases", "claims", "sitelinks/urls"],
    );
    const entity = firstAndOnly(entities);
    if (entity && entity.type === "item") {
      data.human.entity = entity;
      summarized = await summarize(entity, new DataFetcher(fetch));
      if (entity.type === "item") {
        if (entity.claims) {
          labels = await df.fetchLabels(
            Object.values(entity.claims)
              .flat()
              .map((c) => c.mainsnak)
              .reduce(
                (a, b) => {
                  a[b.property] = b.property.concat("_");
                  return a;
                },
                {} as Record<string, string>,
              ),
          );
        } else {
          console.warn(`${entity.id} has no claims`);
        }
      }
    }
  }
  return { ...data, labels, summarized };
}) satisfies PageLoad;
