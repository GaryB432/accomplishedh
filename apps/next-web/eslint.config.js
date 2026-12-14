// import svelte from "eslint-plugin-svelte";
import ts from "typescript-eslint";

import baseConfig from "../../eslint.config.mjs";
// import svelteConfig from "./svelte.config.js";

export default [
  ...baseConfig,
  // ...svelte.configs.recommended,
  {
    files: ["**/*.svelte", "**/*.svelte.ts", "**/*.svelte.js"],
    languageOptions: {
      parserOptions: {
        extraFileExtensions: [".svelte"],
        parser: ts.parser,
        projectService: true,
        // svelteConfig,
      },
    },
    rules: {
      // ...baseConfig.rules,
      "@typescript-eslint/no-unused-vars": [
        "error",
        {
          vars: "all",
          args: "after-used",
          varsIgnorePattern: "^_",
          argsIgnorePattern: "^_",
        },
      ],
      "@typescript-eslint/no-deprecated": "error",
      "@typescript-eslint/no-floating-promises": "warn",
      "@typescript-eslint/no-unsafe-argument": "warn",
      "no-undef": "off",
      "svelte/no-navigation-without-resolve": ["error", { ignoreLinks: true }],
    },
  },
  {
    ignores: ["**/.vercel", "**/.svelte-kit", "**/node_modules", "*.config.js"],
  },
];
