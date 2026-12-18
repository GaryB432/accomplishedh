import { error } from "@sveltejs/kit";
import { DataFetcher } from "@accomplishedh/wikibase";
import { refreshPortraitThumbnails } from "@accomplishedh/wikibase/logic/portrait-thumbnail";
import {
  isValidISO8601,
  type EsteemedIndividual,
  type WikiHuman,
} from "@accomplishedh/shared";

import featuredJsonData from "#lib/data/featured.json";
import { grabDayFeatureds, type FeaturedDTO } from "#lib/wikibase/utils.ts";

import type { RequestHandler } from "./$types";

export const GET: RequestHandler = async (ctx) => {
  const width = parseInt(
    ctx.url.searchParams.get("thumbnail_width") ?? "110",
    10,
  );

  const df = new DataFetcher(ctx.fetch);

  // const dataService = await FeDataSvc.create(ctx.fetch);
  const fullISO =
    ctx.params.iso === "today" ? ctx.locals.todayISO : ctx.params.iso;
  const iso = fullISO.slice(0, 10);

  if (!isValidISO8601(iso)) {
    error(400, "Bad Request");
  }

  let featureds: EsteemedIndividual[] = [];
  try {
    const dtos = featuredJsonData as FeaturedDTO[];
    const tmpf = await grabDayFeatureds(dtos, ctx.locals.todayISO, ctx.fetch);
    console.log(tmpf);
    featureds = tmpf;

    // const rawFeatureds = await dataService.getFeaturedHumans([iso]);
    // if (rawFeatureds) {
    //   jumnkFeets = rawFeatureds.map((fh) => fh.human);
    // } else {
    //   console.error(`No featured humans found for ISO: ${iso}`);
    // }
  } catch (e) {
    console.error(`Failed to fetch featured humans for ${iso}:`, e);
  }

  await refreshPortraitThumbnails(new DataFetcher(ctx.fetch), featureds, width);

  const headers = new Headers([
    ["content-type", "application/json;charset=UTF-8"],
    ["Access-Control-Allow-Credentials", "true"],
    ["Access-Control-Allow-Origin", "*"],
    [
      "Access-Control-Allow-Headers",
      "X-CSRF-Token, X-Requested-With, Accept, Accept-Version, Content-Length, Content-MD5, Content-Type, Date, X-Api-Version",
    ],
    ["Access-Control-Allow-Methods", "GET,OPTIONS,PATCH,DELETE,POST,PUT"],
    ["X-Powered-By", "HA"],
  ]);

  return new Response(JSON.stringify(featureds), {
    headers,
    status: 200,
    statusText: "OK",
  });
};
