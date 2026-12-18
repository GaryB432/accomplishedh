import type { ItemId } from "@accomplishedh/wikibase";

import { hash } from "node:crypto";
import {
  VERCEL_GIT_COMMIT_MESSAGE,
  VERCEL_GIT_COMMIT_REF,
  VERCEL_GIT_COMMIT_SHA,
} from "$app/env/private";

import featuredJsonData from "#lib/data/featured.json";
import { grabDayFeatureds } from "#lib/wikibase/utils.ts";

import type { LayoutServerLoad } from "./$types";

export type FeaturedDTO = [ItemId, ISODate];

export type FlatFeaturedInfo = {
  entity: string;
  on: string;
};

type ISODate = string;

export const load = (async (ctx) => {
  // const dtos = featuredJsonData as FeaturedDTO[];
  // const featureds = await grabDayFeatureds(
  //   dtos,
  //   ctx.locals.todayISO,
  //   ctx.fetch,
  // );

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

function hashCheck(locals: App.Locals): boolean {
  return hash("md5", locals.userid) === "03b083fd0aadc8883198881ba88111ab";
}
