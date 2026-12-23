import { defineParams } from "@sveltejs/kit/params";

export const params = defineParams({
  integer: (param) => (/^\d+$/.test(param) ? param : undefined),
  syndicationFormat: (param) =>
    param === "atom" || param === "rss" ? param : undefined,
});
