import { error } from "@sveltejs/kit";

import type { Entities, PropertyEntity } from "@accomplishedh/wikibase/types";

// import { Fetcher } from "@accomplishedh/wikibase/data/Fetcher";

import type { PageLoad, PageLoadEvent } from "./$types";

export const load: PageLoad = async (ctx: PageLoadEvent) => {
  const { id } = ctx.params;

  // const subjects = await new Fetcher(ctx.fetch).fetchEntities(
  //   [id],
  //   ["claims", "labels", "descriptions"],
  // );

  // if (!subjects) {
  //   error(404, "Page not found");
  // }

  const subjects: Entities = { [id]: { type: "item", id } };

  const subject = subjects[id];

  const wikibaseProperties: PropertyEntity[] = [];

  // if (subject && subject.type === "item") {
  //   subject.claims ??= {};

  //   const pentities = await new Fetcher(ctx.fetch).fetchEntities(
  //     Object.keys(subject.claims).slice(0, 25), // TODO need rate limit windows
  //     ["labels"],
  //   );
  //   wikibaseProperties = Object.values(pentities).filter(
  //     (p) => p.type === "property",
  //   );
  // }

  const featureds = (await ctx.parent()).featureds;

  return {
    featureds,
    subject,
    wikibaseProperties,
  };
};
