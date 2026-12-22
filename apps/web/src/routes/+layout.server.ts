import { hash } from "node:crypto";
import { DataFetcher, type ItemId } from "@accomplishedh/wikibase";
import { refreshPortraitThumbnails } from "@accomplishedh/wikibase/logic/portrait-thumbnail";
import {
  VERCEL_GIT_COMMIT_MESSAGE,
  VERCEL_GIT_COMMIT_REF,
  VERCEL_GIT_COMMIT_SHA,
} from "$app/env/private";

import { banner } from "#lib";
import featuredJsonData from "#lib/data/featured.json";
import { fetchDayFeatureds } from "#lib/wikibase/utils.ts";

import type { LayoutServerLoad } from "./$types";

type FeaturedDTO = [ItemId, ISODate];

type ISODate = string;

export const load = (async (ctx) => {
  console.log(banner.join("\n"));
  const df = new DataFetcher(ctx.fetch);
  const theme = ctx.cookies.get("colortheme");

  const dtos = featuredJsonData as FeaturedDTO[];
  const featureds = await fetchDayFeatureds(dtos, ctx.locals.todayISO, df);
  void (await refreshPortraitThumbnails(df, featureds, 200));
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

function hashCheck(locals: App.Locals): boolean {
  return hash("md5", locals.userid) === "03b083fd0aadc8883198881ba88111ab";
}
