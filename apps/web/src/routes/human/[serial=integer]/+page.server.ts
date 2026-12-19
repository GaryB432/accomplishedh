import { error, redirect } from "@sveltejs/kit";
import { DataFetcher, wikiHumanToIndividual } from "@accomplishedh/wikibase";
import { refresh_portrait_thumbs_in_place } from "@accomplishedh/wikibase/logic/portrait-thumbnail";

import type { FormDataHuman } from "#lib/data/utils.js";

import { isGary } from "#lib/utils.js";
import { FeDataSvc } from "#lib/data/fe-data.svelte.js";

import type { Actions, PageServerLoad } from "./$types";

export const load: PageServerLoad = async (ctx) => {
  const dataService = await FeDataSvc.create(ctx.fetch);
  const fhs = await dataService.getFeaturedHumans([ctx.locals.todayISO]);
  if (!fhs) {
    error(500, "No Featureds");
  }
  const featured = fhs ? fhs.map((fh) => fh.human) : [];
  const wh_subject = await dataService.getHuman(ctx.params.serial);

  if (!wh_subject) {
    error(404, "Not found");
  }
  const admin = isGary(ctx.locals);

  const df = new DataFetcher(ctx.fetch);

  const really_just_the_subject = [wh_subject];

  void refresh_portrait_thumbs_in_place(
    df,
    really_just_the_subject.map(wikiHumanToIndividual),
    250,
  );

  const human = really_just_the_subject.at(0)!;

  // refresh_portrait_thumbs_in_place(df, [human], 250);

  // const mappedIndividuals = [wh_subject].map(wikiHumanToIndividual);

  // const fetched_subject_portrait = await fetch_freshest_portraits(
  //   df,
  //   mappedIndividuals,
  //   250,
  // );

  // const human = fetched_subject_portrait.map(toBasics).at(0)! as WikiHuman;

  // const fhf = await fetch_freshest_portraits(df, [human].map(w2b), 250);

  // const human = fetched_subject_portrait
  //   .map<WikiHuman>((e) => {
  //     const entity: ItemEntity = e.wb;
  //     const portrait = e.portrait ?? { img: { src: "tbd" } };
  //     const m: WikiHuman = {
  //       id: "",
  //       dob: "",
  //       era: "",
  //       yob: "",
  //       name: "",
  //       death: "",
  //       serial: "",
  //       osfName: "",
  //       knownFor: "",
  //       props: [],
  //       adultbasic: "",
  //       portrait,
  //       adultregion: "",
  //       inventory: "",
  //       entity,
  //       sr: undefined,
  //     };
  //     return m;
  //   })
  //   .at(0)!;

  // await refresh_portrait_thumbs_in_place(df, [human].map(w2b), 250);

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
