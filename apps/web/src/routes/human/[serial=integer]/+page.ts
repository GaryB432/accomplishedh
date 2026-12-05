import { firstAndOnly } from "@accomplishedh/shared";
import { Fetcher } from "@accomplishedh/wikibase/data/Fetcher";
import { summarize } from "@accomplishedh/wikibase/logic/summarizer";
import { fetch_entity_labels } from "@accomplishedh/wikibase/public/wb";
import type { SummarizedEntity } from "@accomplishedh/wikibase/types";
import type { PageLoad } from "./$types";

export const load = (async ({ data, fetch }) => {
  let summarized: SummarizedEntity | undefined;
  let labels: Record<string, string> | undefined;
  if (data.human.entity?.id) {
    const entities = await new Fetcher(fetch).fetchEntities(
      [data.human.entity!.id],
      ["labels", "aliases", "claims", "sitelinks/urls"],
    );
    const entity = firstAndOnly(entities);
    if (entity?.type === "item") {
      data.human.entity = entity;
      summarized = await summarize(entity, fetch);

      labels = await fetch_entity_labels(
        Object.values(entity.claims ?? {})
          .flat()
          .map((c) => c.mainsnak)
          .reduce(
            (a, b) => {
              a[b.property] = b.property.concat("_");
              return a;
            },
            {} as Record<string, string>,
          ),
        fetch,
      );
    }
  }
  return { ...data, summarized, labels };
}) satisfies PageLoad;
