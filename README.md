# accomplishedh

[![CI](https://github.com/GaryB432/accomplishedh/actions/workflows/ci.yml/badge.svg)](https://github.com/GaryB432/accomplishedh/actions/workflows/ci.yml)
[![Dependabot Updates](https://github.com/GaryB432/accomplishedh/actions/workflows/dependabot/dependabot-updates/badge.svg)](https://github.com/GaryB432/accomplishedh/actions/workflows/dependabot/dependabot-updates)

Source for my human-accomplishment project

## Apps

- [**cli**](/apps/cli/README.md) Command line program with back-office commands for operations
- [**extension**](/apps/extension/README.md) The webkit browser extension, currently avaiable in the Chrome and Edge stores
- [**web**](/apps/web/README.md) The web site

## Libraries

- [**shared**](/libraries/shared/README.md) Functions shared by the applications
- [**social-media**](/libraries/social-media/README.md) Functions for posting
- [**web-ui**](/libraries/web-ui/README.md) Functions shared by the extension and web applications
- [**wikibase**](/libraries/wikibase/README.md) Functions to search and read wikibase

## Strategy: Source-First, Artifact-Later

This repo uses a source-first monorepo strategy designed for fast greenfield iteration. A good shorthand is:

**Source-First, Artifact-Later (SFAL)**

It is intentionally different from reference-heavy incremental artifact workflows.

### Why

- Day-to-day `check` and `test` should not depend on `dist` outputs.
- Internal packages should resolve directly to `src` for faster iteration.
- Bundlers own runtime correctness.
- Build artifacts are for release/distribution, not the development prerequisite.

### How It Manifests

- Root scripts:
  - `pnpm -r check`
  - `pnpm -r test`
- Root [tsconfig.json](/tsconfig.json):
  - `baseUrl` + `paths` map `@accomplishedh/*` to `libraries/*/src/index.ts`
  - `ignoreDeprecations: "6.0"` for TS next baseUrl deprecation noise
  - baseline `NodeNext` settings, then per-package overrides
- Package tsconfigs:
  - libraries/apps override to `module: "ES2022"` and `moduleResolution: "Bundler"`
  - this keeps extensionless imports workable in source-first flow
  - specs are included in libraries so they are type-checked in the same resolver mode as source
- Vitest/Vite:
  - each library has a local `vite.config.ts` / vitest config block
  - runtime aliases are added when a package imports another internal package at runtime
  - CLI uses [apps/cli/vitest.config.ts](/apps/cli/vitest.config.ts) aliases so tests run against library source directly
- Extension exception:
  - no `check` script on extension by design
  - extension correctness is webpack-aware (scss/assets/loaders), so bundler tooling is the source of truth there

### Tradeoffs

- Pros:
  - minimal build coupling
  - fewer stale artifact/cache failures
  - straightforward local reasoning
- Cons:
  - less leverage from TS project-reference incremental builds
  - requires explicit runtime aliases in Vitest/Vite for some cross-package imports
  - `baseUrl` deprecation is deferred until TS 7 replacement lands

## Open Source

The project makes use of many open source packages

<!-- prettier-ignore -->
| Package | Functions |
| --- | --- |
| [`@google.visualization`](https://www.npmjs.com/package/@google.visualization) | Charts and Graphs for `web`'s administrative routes |
| [`@sveltejs/adapter-vercel`](https://www.npmjs.com/package/@sveltejs/adapter-vercel) | Special builds of `web` for the vercel environment |
| [`@inquirer/prompts`](https://www.npmjs.com/package/@inquirer/prompts) | Interactive prompts for `cli` |
| [`@sveltejs/kit`](https://www.npmjs.com/package/@sveltejs/kit) | Framewrok and ops for `web` |
| [`adm-zip`](https://www.npmjs.com/package/adm-zip) | Compresses `extension` for distribution to platform stores |
| [`ajv`](https://www.npmjs.com/package/ajv) | JSON schema validation for `extension` |
| [`cac`](https://www.npmjs.com/package/cac) | Command-line framework and help-generation for `cli` |
| [`cli-progress`](https://www.npmjs.com/package/cli-progress) | A progress indicator for `cli` |
| [`clipboardy`](https://www.npmjs.com/package/clipboardy) | Copies to the system clipboard for e.g., social-media posting |
| [`eslint`](https://www.npmjs.com/package/eslint) | Enforces code style and consistency throughout |
| [`eslint-plugin-gb`](https://www.npmjs.com/package/eslint-plugin-gb) | My favorite rules for style and consistency |
| [`picocolors`](https://www.npmjs.com/package/picocolors) | Terminal colors for `cli` |
| [`typescript`](https://www.npmjs.com/package/typescript) | Type-safe javascript throughout |
| [`vite`](https://www.npmjs.com/package/vite) | Bundles all packages except for `extension` |
| [`vitest`](https://www.npmjs.com/package/vitest) | Unit testing throughout |
| [`webpack`](https://www.npmjs.com/package/webpack) | Bundles `extension` for compression and posting |
| [`xml`](https://www.npmjs.com/package/xml) | Handles xml aspects for content syndication for `web` |

## Gratuitous Graph

```mermaid
flowchart TD
D@{ shape: bow-rect, label: "JSON Data "}
web --> shared
web --> D
web --> web-ui
cli --> D
cli --> social-media
cli --> shared
cli --> wikibase
extension --> web-ui
extension --> shared
social-media --> shared
wikibase --> shared
web-ui --> shared

```

## Wikidata

[List of all data types available - Wikidata](https://www.wikidata.org/wiki/Special:ListDatatypes)

[Help:Data type - Wikidata](https://www.wikidata.org/wiki/Help:Data_type)
