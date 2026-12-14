import type { AccomplishedHuman } from "@accomplishedh/shared";
import type { Entities, ItemId } from "@accomplishedh/wikibase";

import { DataFetcher } from "@accomplishedh/wikibase/data/Fetcher";

import featuredJsonData from "#lib/data/featured.json";
import { toAccomplishedH } from "#lib/wikibase/utils.js";

import type { LayoutServerLoad } from "./$types";

type FeaturedDTO = [ItemId, ISODate];

type FlatFeaturedInfo = {
  entity: string;
  on: string;
};

type ISODate = string;

export const load = (async (ctx) => {
  const dtos = featuredJsonData as FeaturedDTO[];
  const featureds = await grabDayFeatureds(
    dtos,
    ctx.locals.todayISO,
    ctx.fetch,
  );
  const admin = false;
  return { admin, featureds };
}) satisfies LayoutServerLoad;

async function grabDayFeatureds(
  featuredJson: FeaturedDTO[],
  date: string,
  fetcher: typeof globalThis.fetch,
): Promise<AccomplishedHuman[]> {
  const on = date.slice(0, 10);

  const featureds: FlatFeaturedInfo[] = featuredJson
    .filter(([entity, stamp]) => entity && stamp === on)
    .map<FlatFeaturedInfo>(([entity, on]) => {
      return { entity, on };
    });

  let featuredEntities: Entities = {};
  if (featureds.length > 0) {
    try {
      featuredEntities =
        (await new DataFetcher(fetcher).fetchEntities(
          featureds.map<string>((f) => f.entity),
          ["labels", "descriptions", "claims"],
        )) ?? {};
    } catch (e) {
      console.error("Failed to fetch featured entities in layout:", e);
    }
  }

  const humans: AccomplishedHuman[] = Object.values(featuredEntities)
    .filter((h) => h.type === "item")
    .map(toAccomplishedH);

  return humans;
}
