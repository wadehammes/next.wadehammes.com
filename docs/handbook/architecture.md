# Architecture

If you are new here, this page is your map. It explains how the site is structured, which technologies we rely on, and how a request goes from the App Router through Prismic data to UI.

## Tech stack

- **Framework**: Next.js **16.5** with the **App Router** (Turbopack default). Routes live under `src/app/` (`page.tsx`, `layout.tsx`, Route Handlers under `src/app/api/`).
- **UI**: React 19, TypeScript.
- **CMS**: Prismic. Content types are generated into `src/prismic/types/prismic.generated.ts`; getters and parsers live in `src/prismic/`.
- **Data fetching**: Server Components and Prismic getters with **`'use cache'`**, **`cacheLife`**, and **`cacheTag`** (see [patterns.md](patterns.md)). Prismic publish webhooks call **`revalidateTag`** via [`/api/revalidate`](../../src/app/api/revalidate/route.ts). No React Query in this repo.
- **Styling**: Global CSS ([src/styles/global.css](../../src/styles/global.css), [src/styles/critical.css](../../src/styles/critical.css)) plus **CSS Modules** (`.module.css`) for component-scoped rules.
- **Animation / graphics**: GSAP, custom SVG Spirals background (client-side), culori for color math.
- **Observability**: Vercel Web Analytics and Speed Insights (`@vercel/analytics`, `@vercel/speed-insights`); optional Google Analytics via `@next/third-parties/google` when `GOOGLE_ANALYTICS_KEY` is set. See [integrations.md](integrations.md).
- **UI primitives**: [@base-ui/react](https://base-ui.com/) for accessible collapsibles on `/links` media cards.
- **Tooling**: pnpm (single-package repo; see [platform.md](platform.md#repository-shape)), Biome for lint and format, Stylelint for CSS, Jest for unit tests, knip for unused exports.

## Directory map

### `src/app/`

Next.js App Router entrypoints.

- **`layout.tsx`** — Root layout: Space Mono font, global CSS, Prismic preview toolbar, Vercel Analytics + Speed Insights, Google Analytics when configured, preview-mode overlay.
- **`(home)/layout.tsx`** — Wraps `/` in **`SpiralsProvider`** so `/links` and other routes do not load Spirals client state.
- **`(home)/page.tsx`** — Home route; server-fetches Prismic, renders **`Bio`** as a Server Component child of client **`HomePage`**.
- **`links/page.tsx`** — Links route; server **`LinksPage`** with client islands for embeds and avatars.
- **`api/preview/route.ts`** / **`api/exit-preview/route.ts`** — Prismic draft/preview mode.
- **`api/revalidate/route.ts`** — Prismic webhook → **`revalidateTag('prismic-home' \| 'prismic-links')`**.
- **`slice-simulator/`** — Local Slice Machine preview (embedded iframe; relaxed CSP).
- **`robots.ts`**, **`manifest.ts`**, **`opengraph-image.png`** — SEO and PWA metadata.

### `src/components/`

One folder per feature component under `src/components/<ComponentName>/`. Layout and naming are described in [components.md](components.md).

Key pieces:

- **[HomePage.component.tsx](../../src/components/HomePage/HomePage.component.tsx)** — Client shell: Spirals footer actions, controls, lazy-loaded SVG; accepts server-rendered **`bio`** children from `(home)/page.tsx`.
- **[Bio.component.tsx](../../src/components/Bio/Bio.component.tsx)** — Renders Prismic Rich Text via `@prismicio/react`.
- **[Spirals/](../../src/components/Spirals/)** — Interactive generative background and playground UI.

### `src/prismic/`

- **Client**: [src/prismic/client.ts](../../src/prismic/client.ts) — singleton client with `enableAutoPreviews`.
- **Getters**: [getPage.ts](../../src/prismic/getPage.ts) — `getHomePage`, `getCachedHomePage`.
- **Parsers**: `parsePage.ts`, `parseImage.ts`, `parseSeoMeta.ts` normalize documents into app types.
- **Types**: `src/prismic/types/prismic.generated.ts` — generated; run `pnpm types:prismic`.
- **Constants**: [constants.ts](../../src/prismic/constants.ts) — revalidate seconds, document type IDs, config guards.

See [prismic.md](prismic.md).

### `src/contexts/`

- **[SpiralsContext.tsx](../../src/contexts/SpiralsContext.tsx)** — Reducer-driven state for spiral configs, playground open/close, and client readiness.

### `src/hooks/`

- **[usePreferredTheme.ts](../../src/hooks/usePreferredTheme.ts)** — Light/dark theme via `document.body.dataset.theme` and localStorage.
- **[useMediaQuery.ts](../../src/hooks/useMediaQuery.ts)** — `matchMedia` subscription for responsive UI (footer control tooltips at `72rem`).

### `src/helpers/` and `src/utils/`

Shared helpers split by topic. See [source-layout.md](source-layout.md).

### `src/styles/`

Global tokens and breakpoints in [variables.css](../../src/styles/variables.css) and [global.css](../../src/styles/global.css); icon SVGs under `src/styles/icons/`.

### `public/` and `scripts/`

Static assets under `public/`. Sitemap is generated at runtime by [src/app/sitemap.ts](../../src/app/sitemap.ts) (see [distribution.md](distribution.md)).

## Data flow

1. **Route**: `src/app/(home)/page.tsx` (async Server Component) calls `getCachedHomePage()`.
2. **Fetch**: `getHomePage` uses the Prismic client (`getSingle` on the home custom type) when Prismic env is configured; returns `null` otherwise.
3. **Parse**: `parseHomeDocument` extracts hero Rich Text, SEO fields, and image metadata into `ParsedPage`.
4. **Render**: `HomePage` (client) composes Bio, Spirals controls, and the lazy SVG layer.
5. **Preview**: Draft mode + `enableAutoPreviews` serve unpublished content; overlay and toolbar indicate preview state.

```mermaid
flowchart LR
  subgraph server [Server / RSC]
    Page["app/(home)/page.tsx"]
    Get[getCachedHomePage]
    Parse[parseHomeDocument]
    Page --> Get --> Parse
  end
  subgraph client [Client tree]
    HP[HomePage]
    Bio[Bio]
    Spirals[SpiralsSVG]
    Parse --> HP --> Bio
    HP --> Spirals
  end
```

## Config and deployment

- **[next.config.ts](../../next.config.ts)** — `env` exposure, images, Turbopack/SVG rules, security headers and CSP, cache headers, conditional standalone output.
- **[biome.json](../../biome.json)** — lint and format; includes CSS and handbook Grit plugins in [`tools/biome/plugins/`](../../tools/biome/plugins/). Run `pnpm lint`, `pnpm lint:fix`; plugin regressions: `pnpm test:biome-plugins`.
- **Branching**: Default branch is `staging`. Releases use `make release tag=vX.X.X`.

## Further reading

| Topic | Doc |
|-------|-----|
| CI, scripts, `next.config` | [platform.md](platform.md) |
| Env vars, preview, revalidate | [env.md](env.md) |
| Tagged releases | [releases.md](releases.md) |
| Analytics (Vercel + GA), CSP for third parties | [integrations.md](integrations.md) |
| Agent hooks and handbook drift | [agent-workflow.md](agent-workflow.md) |
| Sitemaps | [distribution.md](distribution.md) |
| Helpers, hooks, styles | [source-layout.md](source-layout.md) |
| Spirals | [spirals.md](spirals.md) |
| Theme | [patterns.md](patterns.md) |
