import { error } from "@sveltejs/kit";

import type { PropertyEntity } from "@accomplishedh/wikibase/types";

import { Fetcher } from "@accomplishedh/wikibase/data/Fetcher";

import type { PageLoad, PageLoadEvent } from "./$types";

export const load: PageLoad = async (ctx: PageLoadEvent) => {
  // const f = await ctx.parent();
  const { id } = ctx.params;

  const sdf = new Fetcher(ctx.fetch);

  const subjects = await sdf.fetchEntities(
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

    const pentities = await sdf.fetchEntities(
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
