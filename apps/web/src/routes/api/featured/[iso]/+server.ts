import { error } from "@sveltejs/kit";
import { isValidISO8601, type WikiHuman } from "@accomplishedh/shared";
import { refresh_portrait_thumbs_in_place } from "@accomplishedh/wikibase/logic/portrait-thumbnail";
import {
  DataFetcher,
  individualToWikiHuman,
  wikiHumanToIndividual,
} from "@accomplishedh/wikibase";

import { FeDataSvc } from "#lib/data/fe-data.svelte.js";

import type { RequestHandler } from "./$types";

export const GET: RequestHandler = async (ctx) => {
  const width = parseInt(
    ctx.url.searchParams.get("thumbnail_width") ?? "110",
    10,
  );
  const dataService = await FeDataSvc.create(ctx.fetch);
  const fullISO =
    ctx.params.iso === "today" ? ctx.locals.todayISO : ctx.params.iso;
  const iso = fullISO.slice(0, 10);

  if (!isValidISO8601(iso)) {
    error(400, "Bad Request");
  }

  let featureds: WikiHuman[] = [];
  try {
    const rawFeatureds = await dataService.getFeaturedHumans([iso]);
    if (rawFeatureds) {
      featureds = rawFeatureds.map((fh) => fh.human);
    } else {
      console.error(`No featured humans found for ISO: ${iso}`);
    }
  } catch (e) {
    console.error(`Failed to fetch featured humans for ${iso}:`, e);
  }

  void (await refresh_portrait_thumbs_in_place(
    new DataFetcher(ctx.fetch),
    featureds.map(wikiHumanToIndividual),
    width,
  ));
  // await refresh_portrait_thumbs_in_place(df, featureds.map(w2b), width);

  // const portraited_eis = await fetch_freshest_portraits(
  //   df,
  //   featureds.map(wikiHumanToIndividual),
  //   width,
  // );

  // featureds = portraited_eis.map((ei) => {
  //   return individualToWikiHuman(ei);
  // });

  // featureds.forEach((f) => {
  //   f.props = [];
  //   // f.knownFor = "kinda fun";
  // });

  // console.log(
  //   dfd.map((e) => e.portrait),
  //   "ftw",
  // );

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
