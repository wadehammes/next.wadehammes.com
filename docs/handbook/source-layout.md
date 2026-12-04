# Source layout reference

Use this page when you know what you want to do (“add a helper”, “find theme tokens”) but not which folder it lives in.

## `src/interfaces/`

Reserved for shared TypeScript contracts when needed. Prefer **colocating** types with a single feature (`Button.interfaces.ts`) when they are not cross-cutting.

## `src/helpers/`

Small browser-oriented helpers:

| File | Purpose |
|------|---------|
| [helpers.ts](../../src/helpers/helpers.ts) | `isBrowser()` guard used by client components. |
| [favicon.ts](../../src/helpers/favicon.ts) | Google favicon service URLs for external link labels. |
| [gravatar.ts](../../src/helpers/gravatar.ts) | Gravatar URL builder (`node:crypto`). Import only from Server Components or Route Handlers (e.g. [links/page.tsx](../../src/app/links/page.tsx)); do not pull into `"use client"` trees. |
| [spiralsAnimation.ts](../../src/helpers/spiralsAnimation.ts) | Gecko guards: `preferSpiralsLayeredSvg()`, `preferCssSetRotation()`, `shouldRunSpiralGsapAnimations()`. Unit tests: [spiralsAnimation.spec.ts](../../src/helpers/spiralsAnimation.spec.ts). |
| [youtube.ts](../../src/helpers/youtube.ts) | YouTube URL parsing, embed, and thumbnail helpers. |
| [soundcloud.ts](../../src/helpers/soundcloud.ts) | SoundCloud URL detection, embed URLs, oEmbed fetch. |
| [mixcloud.ts](../../src/helpers/mixcloud.ts) | Mixcloud URL detection, widget embed URLs, oEmbed fetch. |
| [mixcloudWidget.client.ts](../../src/helpers/mixcloudWidget.client.ts) | Loads Mixcloud Widget API and calls `play()` after the user opens a row. |
| [mediaThumbnailClipPath.ts](../../src/helpers/mediaThumbnailClipPath.ts) | Deterministic polygon `clip-path` from a link URL seed. |
| [lruMap.ts](../../src/helpers/lruMap.ts) | LRU helpers for Spirals shape and OKLCH conversion caches (`getLruMapEntry`, `setLruMapEntry`). |

## `src/utils/`

General utilities and specs:

| File | Purpose |
|------|---------|
| [helpers.ts](../../src/utils/helpers.ts) | Random number helpers, `saveSvg` (merges Firefox fractal stack on export) |
| [helpers.spec.ts](../../src/utils/helpers.spec.ts) | Unit tests for utils |

There is no barrel `index.ts`. Import the module you need directly. Browser guards live in [src/helpers/helpers.ts](../../src/helpers/helpers.ts).

## `src/hooks/`

| File | Purpose |
|------|---------|
| [usePreferredTheme.ts](../../src/hooks/usePreferredTheme.ts) | Light/dark theme persistence and system preference sync. |
| [useMediaQuery.ts](../../src/hooks/useMediaQuery.ts) | Subscribes to `window.matchMedia`; used for responsive footer control layout. |

Add new hooks here when logic is shared across components; colocate under a component folder when used by one feature only.

## `src/contexts/`

| File | Purpose |
|------|---------|
| [SpiralsContext.tsx](../../src/contexts/SpiralsContext.tsx) | Spirals reducer, provider, and `useSpirals` hook. See [spirals.md](spirals.md). |

## `src/prismic/`

CMS layer—see [prismic.md](prismic.md) for client, getters, parsers, and generated types.

## `src/styles/`

| Path | Purpose |
|------|---------|
| [global.css](../../src/styles/global.css) | Site-wide layout, typography, CSS variables. |
| [critical.css](../../src/styles/critical.css) | Above-the-fold styles loaded in layout. |
| [variables.css](../../src/styles/variables.css) | Design tokens (colors, spacing, Spirals UI vars). |
| [runtime-variables.json](../../src/styles/runtime-variables.json) | Custom properties set at runtime (fonts, component-scoped vars) for Stylelint. |
| [icons/](../../src/styles/icons/) | SVG icons (some with companion `.module.css`). |

## `src/@types/`

Ambient type declarations:

| File | Purpose |
|------|---------|
| [svg.d.ts](../../src/@types/svg.d.ts) | SVGR module declarations. |
| [react.d.ts](../../src/@types/react.d.ts) | React augmentations. |
| [culori.d.ts](../../src/@types/culori.d.ts) | culori typings. |
| [jest-dom.d.ts](../../src/@types/jest-dom.d.ts) | `@testing-library/jest-dom` matchers for `@jest/globals`. |

## `src/components/`

UI components—one folder per feature. See [components.md](components.md).

## `src/app/`

App Router routes, metadata, and API handlers. See [architecture.md](architecture.md).

## `src/tests/`

Shared test infrastructure (see [conventions.md](conventions.md#testing)):

| Path | Purpose |
|------|---------|
| [test-utils.tsx](../../test-utils.tsx) (repo root) | Custom `render` / `renderHook` with app providers; re-exports `userEvent`. |
| [src/tests/basePageObject.po.ts](../../src/tests/basePageObject.po.ts) | Base class for page objects. |
| [src/tests/factories/BaseFactory.ts](../../src/tests/factories/BaseFactory.ts) | Abstract Faker factory base class. |
| [src/tests/factories/SpiralsConfig.factory.ts](../../src/tests/factories/SpiralsConfig.factory.ts) | Spirals config test data. |
| [src/tests/factories/HomeDocument.factory.ts](../../src/tests/factories/HomeDocument.factory.ts) | Prismic `HomeDocument` + `buildParsedPage()`. |
| [src/tests/factories/LinksDocument.factory.ts](../../src/tests/factories/LinksDocument.factory.ts) | Prismic `LinksDocument` + `buildParsedPage()`; supports partial `data` overrides. |
| [src/tests/factories/RichText.factory.ts](../../src/tests/factories/RichText.factory.ts) | Prismic rich text blocks for Bio/parser specs. |
| [src/tests/mocks/prismicReactMock.tsx](../../src/tests/mocks/prismicReactMock.tsx) | `PrismicRichText` stand-in implementation for JSDOM. |
| [__mocks__/@prismicio/react.tsx](../../__mocks__/@prismicio/react.tsx) | Jest manual mock wired via `jest.mock("@prismicio/react")`. |
| [src/tests/mocks/mockMatchMedia.ts](../../src/tests/mocks/mockMatchMedia.ts) | Global `matchMedia` stub; `mockMatchMediaQueries()` and `mockMatchMediaWithChangeListener()` for hook specs. |
| [src/tests/mocks/](../../src/tests/mocks/) | Other Jest doubles (router, navigation, observers, SVG, API). |
| [.jest/setupTests.ts](../../.jest/setupTests.ts) | Jest setup (`@testing-library/jest-dom`, global mocks). |
| [.jest/setEnvVars.ts](../../.jest/setEnvVars.ts) | Test env defaults. |

## Scripts

| Path | Purpose |
|------|---------|
| [scripts/scaffold_component.sh](../../scripts/scaffold_component.sh) | New component boilerplate. |

## Config at repo root

| File | Purpose |
|------|---------|
| [next.config.ts](../../next.config.ts) | Next.js, webpack/Turbopack, headers, env. |
| [biome.json](../../biome.json) | Lint and format; handbook Grit plugins in [`tools/biome/plugins/`](../../tools/biome/plugins/). |
| [jest.config.ts](../../jest.config.ts) | Jest + Next integration. |
| [prismicCodegen.config.ts](../../prismicCodegen.config.ts) | Codegen config. |
| [Makefile](../../Makefile) | `release`, `sitemap` targets. |
