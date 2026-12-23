import ts from "typescript-eslint";

import baseConfig from "../../eslint.config.mjs";

export default [
  ...baseConfig,

  {
    files: ["**/*.{ts,mts,cts}"],
    rules: {
      "@typescript-eslint/no-deprecated": "off",
    },
  },
];
