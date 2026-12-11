import js from "@eslint/js";
import globals from "globals";
import tseslint from "typescript-eslint";
import { defineConfig } from "eslint/config";
import perfectionist from "eslint-plugin-perfectionist";

export default defineConfig([
  tseslint.configs.recommendedTypeChecked,
  {
    extends: ["js/recommended"],
    files: ["**/*.{js,mjs,cjs,ts,mts,cts}"],
    languageOptions: {
      globals: { ...globals.browser, ...globals.node },
      parserOptions: {
        projectService: true,
        tsconfigRootDir: import.meta.dirname,
      },
    },
    plugins: { js },
    rules: {
      "@typescript-eslint/no-floating-promises": "warn",
      "@typescript-eslint/no-misused-promises": "warn",
      "@typescript-eslint/no-undef": "off",
      "@typescript-eslint/no-unused-vars": "off",
      "@typescript-eslint/prefer-promise-reject-errors": "warn",
      "@typescript-eslint/unbound-method": "warn",
      "no-undef": "off",
      "no-unused-vars": "off",
    },
  },
  {
    files: ["**/*.{ts,mts,cts}"],
    rules: {
      "@typescript-eslint/explicit-module-boundary-types": "warn",
      "@typescript-eslint/no-deprecated": "error",
    },
  },
  {
    files: ["**/*.spec.{ts,mts,cts}"],
    rules: {
      "@typescript-eslint/no-deprecated": "warn",
    },
  },
  {
    extends: [tseslint.configs.disableTypeChecked],
    files: ["**/*.{cjs,mjs}"],
    rules: {
      "@typescript-eslint/explicit-module-boundary-types": "off",
    },
  },
  {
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
          rootDir: ".",
        },
        type: "line-length",
      },
    },
  },
  {
    ignores: [
      // "**/node_modules/**",
      "**/dist/**",
      // "**/build/**",
      // "**/.svelte-kit/**",
      // "**/.vercel/**",
      // "**/coverage/**",
      // "**/tmp/**",
      // "**/libraries/wikibase/src/mocks/**",
    ],
  },
]);
