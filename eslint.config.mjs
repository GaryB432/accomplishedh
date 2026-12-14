import { includeIgnoreFile } from "@eslint/compat";
import js from "@eslint/js";
import perfectionist from "eslint-plugin-perfectionist";
import svelte from "eslint-plugin-svelte";
import { defineConfig, globalIgnores } from "eslint/config";
import globals from "globals";
import path from "node:path";
import ts from "typescript-eslint";

const gitignorePath = path.resolve(import.meta.dirname, ".gitignore");

export default defineConfig(
  includeIgnoreFile(gitignorePath),
  globalIgnores(["**/dist/", "**/.svelte-kit/"]),

  js.configs.recommended,
  ts.configs.recommendedTypeChecked,
  svelte.configs["flat/recommended"],

  // Shared language & parser options for all files (including .svelte)
  {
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
      "no-undef": "off",
      "no-unused-vars": "off",
      "@typescript-eslint/no-floating-promises": "warn",
      "@typescript-eslint/no-misused-promises": "warn",
      "@typescript-eslint/no-unused-vars": "off",
      "@typescript-eslint/prefer-promise-reject-errors": "warn",
      "@typescript-eslint/unbound-method": "warn",
    },
  },

  // Svelte & Rune files (.svelte, .svelte.ts, .svelte.js)
  {
    files: ["**/*.svelte", "**/*.svelte.ts", "**/*.svelte.js"],
    languageOptions: {
      parserOptions: {
        parser: ts.parser,
      },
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