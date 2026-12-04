import { sleep, type AccomplishedHuman } from "@accomplishedh/shared";
import type { Entities, ItemId } from "@accomplishedh/wikibase/types";

import { toAccomplishedH } from "$lib/wikibase/utils";
import featuredJsonData from "$lib/data/featured.json";
// import { Fetcher } from "@accomplishedh/wikibase/data/Fetcher";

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
  fetcher: (input: RequestInfo | URL, init?: RequestInit) => Promise<Response>,
): Promise<AccomplishedHuman[]> {
  await sleep(20);
  const on = date.slice(0, 10);

  const _featureds: FlatFeaturedInfo[] = featuredJson
    .filter(([entity, stamp]) => entity && stamp === on)
    .map<FlatFeaturedInfo>(([entity, on]) => {
      return { entity, on };
    });

  const featuredEntities: Entities = {};
  // if (featureds.length > 0) {
  //   try {
  //     const jj = new Fetcher(fetcher);
  //     featuredEntities = await jj.fetchEntities(
  //       featureds.map<string>((f) => f.entity),
  //       ["labels", "descriptions", "claims"],
  //     );
  //   } catch (e) {
  //     console.error("Failed to fetch featured entities in layout:", e);
  //   }
  // }

  const humans: AccomplishedHuman[] = Object.values(featuredEntities)
    .filter((h) => h.type === "item")
    .map(toAccomplishedH);

  return humans;
}
