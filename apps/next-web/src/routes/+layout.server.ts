import type { AccomplishedHuman } from "@accomplishedh/shared";
import type { Entities, ItemId } from "@accomplishedh/wikibase";

import { hash } from "node:crypto";
import { DataFetcher } from "@accomplishedh/wikibase/data/Fetcher";
import {
  VERCEL_GIT_COMMIT_MESSAGE,
  VERCEL_GIT_COMMIT_REF,
  VERCEL_GIT_COMMIT_SHA,
} from "$app/env/private";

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
  const theme = ctx.cookies.get("colortheme");

  const dtos = featuredJsonData as FeaturedDTO[];
  const featureds = await grabDayFeatureds(
    dtos,
    ctx.locals.todayISO,
    ctx.fetch,
  );
  return {
    admin: hashCheck(ctx.locals),
    featureds,
    theme,
    vercelEnv: {
      GIT_COMMIT_MESSAGE: VERCEL_GIT_COMMIT_MESSAGE,
      GIT_COMMIT_REF: VERCEL_GIT_COMMIT_REF,
      GIT_COMMIT_SHA: VERCEL_GIT_COMMIT_SHA,
    },
  };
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

function hashCheck(locals: App.Locals): boolean {
  return hash("md5", locals.userid) === "03b083fd0aadc8883198881ba88111ab";
}
