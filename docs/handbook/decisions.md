# Decisions (X vs Y)

Short choose-the-right-tool guide. When a row points to a chapter, read that chapter before editing—not this page alone.

## Quick read (agents)

1. [Data loading](#data-loading)
2. [App Router and UI](#app-router-and-ui)
3. [Tests](#testing-which-layer)
4. [Glossary](glossary.md)
5. Full map: [llms.md](llms.md)

## Data loading

| If you need… | Use | Not |
| ------------ | --- | --- |
| Home or links page content | Async RSC `page.tsx` + `getCachedHomePage()` / `getCachedLinksPage()` | Client `useEffect` fetch for first paint |
| Published Prismic caching | `'use cache'`, `cacheLife`, `cacheTag`; webhook → `revalidateTag` | Time-based-only invalidation with no publish hook |
| Draft / preview content | `draftMode()` + `enableAutoPreviews` on the Prismic client | Cached published getters while preview is on |
| SoundCloud / Mixcloud artwork on `/links` | `enrichLinksPage` in the getter path | Client-side oEmbed from every card |

Details: [architecture.md](architecture.md), [patterns.md](patterns.md), [prismic.md](prismic.md).

## App Router and UI

| If you need… | Use | Not |
| ------------ | --- | --- |
| Route metadata | `generateMetadata` on `page.tsx` / `layout.tsx` | Ad-hoc `<head>` in client trees |
| Interactive Spirals / theme / embeds | `"use client"` islands; `SpiralsProvider` only on `(home)/layout` | Spirals context on `/links` or global layout |
| Hero copy on `/` | Server `Bio` child inside client `HomePage` | Fetching home document inside `HomePage` |
| Heavy or browser-only SVG / GSAP | `Suspense`, `SpiralsBrowserGate` (`use(browser())`), `Activity` for panels | Mounting Spirals on every route |
| Dynamic `searchParams` with Cache Components | Child RSC that `await searchParams` under `<Suspense>` | Sync page that spreads `{...props}` |

Details: [components.md](components.md), [patterns.md](patterns.md), [spirals.md](spirals.md).

## API and webhooks

| If you need… | Use | Not |
| ------------ | --- | --- |
| Prismic preview entry | `GET /api/preview`, `GET /api/exit-preview` | Custom preview cookies |
| Publish invalidation | `POST /api/revalidate` + `PRISMIC_REVALIDATE_SECRET` | Manual redeploy-only CMS updates |
| Expandable media row on `/links` | Base UI `Collapsible` + `Activity` for embeds ([components.md](components.md#links)) | Plain button + `display: none` only |
| New server HTTP surface | `src/app/api/<segment>/route.ts` | Client calls to third-party APIs with secrets |

This site has no `src/api/urls.ts` or React Query layer.

Details: [env.md](env.md), [prismic.md](prismic.md#cache-invalidation-publish-webhooks).

## Testing: which layer

| If you are testing… | Prefer | Avoid |
| ------------------- | ------ | ----- |
| Parser normalization | `src/prismic/parse*.spec.ts` + factories | Full page render for one field |
| Component UI | `<Name>.spec.tsx` + optional `<Name>.po.tsx` | Duplicating Prismic SDK in every spec |
| Spirals math / config | `Spirals.utils.spec.ts`, config factories | Snapshotting entire SVG trees |
| Route Handler behavior | Co-located `route` spec when added | Component test as API substitute |

Details: [conventions.md](conventions.md#testing), [prismic.md](prismic.md#testing).

## Docs and agent finish

| If you changed… | Update |
| --------------- | ------ |
| Behavior, routes, hooks, Spirals, Prismic parsers | Matching **`docs/handbook/*.md`** ([llms.md](llms.md)) |
| Env vars, preview, CSP | [env.md](env.md), [integrations.md](integrations.md), [platform.md](platform.md) |
| User-facing setup or stack in README | Root **[README.md](../../README.md)** |

Details: [agent-workflow.md](agent-workflow.md), **[AGENTS.md](../../AGENTS.md)**.

## Feature playbooks (touch order)

### New UI component

1. Copy layout from a sibling under `src/components/` — [components.md](components.md).
2. Add `rh<Name>` on the root if the component has a spec.
3. Factory in `src/tests/factories/` when props are non-trivial — [conventions.md](conventions.md#test-data-and-factories).
4. Mobile-first CSS — [conventions.md](conventions.md#css-and-styling).

### Prismic getter, parser, or content type

1. [prismic.md](prismic.md) — types, cache tags, parser output.
2. `pnpm types:prismic` when the model changed.
3. Factories and `parse*.spec.ts` for shape changes.
4. `pnpm prismic:update-home-bio` and sibling migration scripts only when you intentionally batch CMS copy — [platform.md](platform.md#package-scripts-local-workflow).

### Analytics or third-party script

1. [integrations.md](integrations.md) — layout mount pattern.
2. [next.config.ts](../../next.config.ts) CSP (`script-src`, `connect-src`, `frame-src` if needed).
3. Enable the product in Vercel when using `@vercel/analytics` / `@vercel/speed-insights`.

### Spirals behavior or playground control

1. [spirals.md](spirals.md) — config model, GSAP vs CSS motion, performance.
2. [components.md](components.md#spirals-components) for file layout.
3. Update `SpiralsConfig.factory.ts` when defaults affect tests.