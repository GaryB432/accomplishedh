import {
  VERCEL_GIT_COMMIT_MESSAGE,
  VERCEL_GIT_COMMIT_REF,
  VERCEL_GIT_COMMIT_SHA,
} from "$app/env/private";

import { isGary } from "#lib/utils.js";

import type { LayoutServerLoad } from "./$types";

export const load = ((ctx) => {
  const theme = ctx.cookies.get("colortheme");
  return {
    admin: isGary(ctx.locals),
    theme,
    vercelEnv: {
      GIT_COMMIT_MESSAGE: VERCEL_GIT_COMMIT_MESSAGE,
      GIT_COMMIT_REF: VERCEL_GIT_COMMIT_REF,
      GIT_COMMIT_SHA: VERCEL_GIT_COMMIT_SHA,
    },
  };
}) satisfies LayoutServerLoad;
