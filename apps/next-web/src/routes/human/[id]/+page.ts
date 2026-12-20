import type { ItemEntity, PropertyEntity } from "@accomplishedh/wikibase";

import { error } from "@sveltejs/kit";
import { DataFetcher } from "@accomplishedh/wikibase/data/Fetcher";
import { refreshPortraitThumbnails } from "@accomplishedh/wikibase/logic/portrait-thumbnail";

import { toEsteemedEntity } from "#lib/wikibase/utils.ts";

import type { PageLoad, PageLoadEvent } from "./$types";

export const load: PageLoad = async (ctx: PageLoadEvent) => {
  const { id } = ctx.params;

  const subjects = await new DataFetcher(ctx.fetch).fetchEntities(
    [id],
    ["claims", "labels", "descriptions"],
  );

  if (!subjects) {
    error(404, "Page not found");
  }
  const subject = subjects[id];

  if (subject.type !== "item") {
    error(404, "Page not found");
  }

  const entity = toEsteemedEntity(subject);

  void (await refreshPortraitThumbnails(
    new DataFetcher(ctx.fetch),
    [entity],
    250,
  ));

  let wikibaseProperties: PropertyEntity[] = [];

  if (subject && subject.type === "item") {
    subject.claims ??= {};

    const pentities = await new DataFetcher(ctx.fetch).fetchEntities(
      Object.keys(subject.claims).slice(0, 25), // TODO need rate limit windows
      ["labels"],
    );
    wikibaseProperties = Object.values(pentities ?? {}).filter(
      (p) => p.type === "property",
    );
  }

  const featureds = (await ctx.parent()).featureds;

  return {
    entity,
    featureds,
    subject,
    wikibaseProperties,
  };
};
