import { defineEnvVars } from "@sveltejs/kit/env";

export const variables = defineEnvVars({
  VERCEL_GIT_COMMIT_MESSAGE: { schema: (v) => v ?? "" },
  VERCEL_GIT_COMMIT_REF: { schema: (v) => v ?? "" },
  VERCEL_GIT_COMMIT_SHA: { schema: (v) => v ?? "" },
});
