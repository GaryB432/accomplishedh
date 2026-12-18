import { error, redirect } from "@sveltejs/kit";
import { DataFetcher } from "@accomplishedh/wikibase";
import { refreshPortraitThumbnails } from "@accomplishedh/wikibase/logic/portrait-thumbnail";

import type { FormDataHuman } from "#lib/data/utils.js";

import { isGary } from "#lib/utils.js";
import { FeDataSvc } from "#lib/data/fe-data.svelte.js";

function w2b(wh: WikiHuman): EsteemedIndividual {
  const martin: EsteemedIndividual = {
    dob: "1851-03-16",
    images: [],
    inventory: ["Science"],
    knownFor: "One of the founders of virology",
    name: "Martinus Beijerinck",
    serial: "631",
    wb: {
      id: "Q25539274",
      type: "item",
    },
    yob: "1851",
  };

  return martin;
}

import type { EsteemedIndividual, WikiHuman } from "@accomplishedh/shared";

import type { Actions, PageServerLoad } from "./$types";

export const load: PageServerLoad = async (ctx) => {
  const dataService = await FeDataSvc.create(ctx.fetch);
  const fhs = await dataService.getFeaturedHumans([ctx.locals.todayISO]);
  if (!fhs) {
    error(500, "No Featureds");
  }
  const featured = fhs ? fhs.map((fh) => fh.human) : [];
  const human = await dataService.getHuman(ctx.params.serial);

  if (!human) {
    error(404, "Not found");
  }
  const admin = isGary(ctx.locals);

  await refreshPortraitThumbnails(
    new DataFetcher(ctx.fetch),
    [human].map(w2b),
    220,
  );

  return {
    admin,
    featured,
    human,
  };
};

export const actions: Actions = {
  default: async (ctx) => {
    const { locals, request } = ctx;
    const form = await request.formData();
    const serial = form.get("serial") as string;
    if (isGary(locals)) {
      const adultbasic = form.get("adultbasic") as string;
      const adultregion = form.get("adultregion") as string;
      const death = form.get("death") as string;
      const dob = form.get("dob") as string;
      const era = form.get("era") as string;
      const inventory = form.get("inventory") as string;
      const knownFor = form.get("knownFor") as string;
      const name = form.get("name") as string;
      const osfName = form.get("osfName") as string;
      const yob = form.get("yob") as string;
      const id = form.get("id") as string;

      const formHuman: FormDataHuman = {
        adultbasic,
        adultregion,
        death,
        dob,
        era,
        id,
        inventory,
        knownFor,
        name,
        osfName,
        serial,
        yob,
      };

      // await dataService.putHuman(formHuman);
      console.log(formHuman);
      error(500, "not supported");
    }
    redirect(303, `/human/${serial}`);
  },
};
