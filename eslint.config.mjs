import js from "@eslint/js";
import globals from "globals";
import json from "@eslint/json";
import ts from "typescript-eslint";
import yml from "eslint-plugin-yml";
import markdown from "@eslint/markdown";
import svelte from "eslint-plugin-svelte";
import perfectionist from "eslint-plugin-perfectionist";
import { defineConfig, globalIgnores } from "eslint/config";

export default defineConfig(
  globalIgnores(["**/dist/", "**/.vercel", "**/.svelte-kit", "**/legacy-web"]),

  {
    ...js.configs.recommended,
    files: ["**/*.{js,cjs,mjs,jsx}"],
  },
  ...ts.configs.recommendedTypeChecked,
  ...svelte.configs["flat/recommended"].map((config) => ({
    ...config,
    files: config.files ?? ["**/*.svelte", "**/*.svelte.ts", "**/*.svelte.js"],
  })),
  {
    files: ["**/*.json"],
    language: "json/json",
    plugins: json.configs.recommended.plugins,
    rules: json.configs.recommended.rules,
  },
  {
    files: ["**/*.jsonc"],
    language: "json/jsonc",
    plugins: json.configs.recommended.plugins,
    rules: json.configs.recommended.rules,
  },
  {
    files: ["**/*.json5"],
    language: "json/json5",
    plugins: json.configs.recommended.plugins,
    rules: json.configs.recommended.rules,
  },
  ...markdown.configs.recommended,
  ...yml.configs["flat/recommended"],

  // Data and documentation formats do not participate in TypeScript type-checking.
  {
    extends: [ts.configs.disableTypeChecked],
    files: ["**/*.{json,jsonc,json5,yml,yaml,md}"],
  },

  // Shared language & parser options for all files (including .svelte)
  {
    files: ["**/*.{js,cjs,mjs,jsx,ts,mts,cts,tsx,svelte}"],
    languageOptions: {
      globals: {
        ...globals.browser,
        ...globals.node,
      },
      parserOptions: {
        extraFileExtensions: [".svelte"],
        projectService: true,
        tsconfigRootDir: import.meta.dirname,
      },
    },
    rules: {
      // TypeScript handles undefined checks natively; no-undef causes false positives on TS/Svelte globals
      "@typescript-eslint/no-floating-promises": "warn",
      "@typescript-eslint/no-misused-promises": "warn",
      "@typescript-eslint/no-unused-vars": "off",
      "@typescript-eslint/prefer-promise-reject-errors": "warn",
      "@typescript-eslint/unbound-method": "warn",
      "no-undef": "off",
      "no-unused-vars": "off",
    },
  },

  // Svelte & Rune files (.svelte, .svelte.ts, .svelte.js)
  {
    files: ["**/*.svelte", "**/*.svelte.ts", "**/*.svelte.js"],
    languageOptions: {
      parserOptions: {
        extraFileExtensions: [".svelte"],
        parser: ts.parser,
        projectService: true,
      },
    },
    rules: {
      "@typescript-eslint/no-deprecated": "off",
      "@typescript-eslint/no-floating-promises": "warn",
      "@typescript-eslint/no-unnecessary-type-assertion": "warn",
      "@typescript-eslint/no-unsafe-argument": "warn",
      "@typescript-eslint/no-unsafe-return": "warn",
      "@typescript-eslint/restrict-template-expressions": "warn",
      "no-undef": "off",
      "svelte/no-navigation-without-resolve": ["error", { ignoreLinks: true }],
    },
  },

  // TypeScript-only rules
  {
    files: ["**/*.{ts,mts,cts}"],
    rules: {
      "@typescript-eslint/explicit-module-boundary-types": "warn",
      "@typescript-eslint/no-deprecated": "error",
    },
  },

  // Relax deprecation errors to warnings in test specs
  {
    files: ["**/*.spec.{ts,mts,cts}"],
    rules: {
      "@typescript-eslint/no-deprecated": "warn",
    },
  },

  // Disable type-checked rules on plain JS config/script files (like eslint.config.js)
  {
    extends: [ts.configs.disableTypeChecked],
    files: ["**/*.{js,cjs,mjs}"],
    rules: {
      "@typescript-eslint/explicit-module-boundary-types": "off",
    },
  },

  // Perfectionist sorting rules & global settings
  {
    files: ["**/*.{js,cjs,mjs,jsx,ts,mts,cts,tsx,svelte}"],
    plugins: {
      perfectionist,
    },
    rules: {
      "perfectionist/sort-imports": ["error"],
      "perfectionist/sort-interfaces": ["error"],
      "perfectionist/sort-objects": [
        "error",
        {
          type: "alphabetical",
        },
      ],
    },
    settings: {
      perfectionist: {
        partitionByComment: true,
        tsconfig: {
          filename: "tsconfig.json",
          rootDir: import.meta.dirname,
        },
        type: "line-length",
      },
    },
  },
);
