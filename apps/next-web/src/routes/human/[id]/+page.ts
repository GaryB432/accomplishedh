import { fetchEntities } from "$lib/wikibase/api"; // TODO fetcher
import { error } from "@sveltejs/kit";

import type { PageLoad, PageLoadEvent } from "./$types";
import type { PropertyEntity } from "@accomplishedh/wikibase/types";

export const load: PageLoad = async (ctx: PageLoadEvent) => {
  // const f = await ctx.parent();
  const { id } = ctx.params;

  const subjects = await fetchEntities(
    ctx.fetch,
    [id],
    ["claims", "labels", "descriptions"],
  );

  if (!subjects) {
    error(404, "Page not found");
  }

  const subject = subjects[id];

  let wikibaseProperties: PropertyEntity[] = [];

  if (subject && subject.type === "item") {
    subject.claims ??= {};

    const pentities = await fetchEntities(
      ctx.fetch,
      Object.keys(subject.claims).slice(0, 25), // TODO need rate limit windows
      ["labels"],
    );
    wikibaseProperties = Object.values(pentities).filter(
      (p) => p.type === "property",
    );
  }

  const featureds = (await ctx.parent()).featureds;

  return {
    featureds,
    subject,
    wikibaseProperties,
  };
};
