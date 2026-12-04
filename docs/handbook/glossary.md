# Glossary

Terms the handbook uses that a new person might not know. Paths are under `src/` unless noted.

| Term | Meaning | Page |
| ---- | ------- | ---- |
| **App Router** | Next.js routes under `src/app/` (`page.tsx`, `layout.tsx`, `api/**/route.ts`). | [architecture.md](architecture.md) |
| **RSC** | React Server Component; use `"use client"` only when hooks or browser APIs are required. | [patterns.md](patterns.md#server-components-and-data-loading) |
| **Cache Components** | `cacheComponents: true`; Prismic getters use `'use cache'`; `searchParams` / `params` must be awaited. | [patterns.md](patterns.md#async-searchparams--params-cache-components) |
| **Route Handler** | `src/app/api/**/route.ts` for preview, revalidate, and similar server HTTP. | [prismic.md](prismic.md#route-handlers) |
| **Getter** | `getHomePage`, `getLinksPage`, and cached wrappers; return `null` when Prismic env is missing. | [prismic.md](prismic.md#getters) |
| **Parser** | `parsePage`, `parseLinks`, etc.; map Prismic documents to `ParsedPage` / `ParsedLinksPage`. | [prismic.md](prismic.md#parsers) |
| **Parsed shape** | App types from parsers, not raw `AllDocumentTypes` fields in JSX. | [prismic.md](prismic.md#parsers) |
| **Generated types** | `src/prismic/types/prismic.generated.ts` from `pnpm types:prismic`; never hand-edit. | [prismic.md](prismic.md#generated-types) |
| **Draft mode** | Next.js draft mode plus `enableAutoPreviews` for unpublished CMS content. | [env.md](env.md#preview-and-draft-mode) |
| **Migration API scripts** | `pnpm prismic:update-home-bio`, `pnpm prismic:update-home-seo`, `pnpm prismic:update-links-content`, `pnpm prismic:update-links-building`, `pnpm prismic:update-links-latest-youtube-mix` — create Prismic Migration Release drafts ([platform.md](platform.md#package-scripts-local-workflow)). | [platform.md](platform.md#package-scripts-local-workflow) |
| **Spirals** | Generative SVG background and playground on `/` only. | [spirals.md](spirals.md) |
| **`rh<Name>`** | Root `data-testid` on tested components (e.g. `rhHomePage`, `rhBio`). | [conventions.md](conventions.md#test-ids) |
| **PO (page object)** | Optional `*.po.tsx`; render setup and mocks only. | [conventions.md](conventions.md#page-object-pattern-lightweight) |
| **Factory** | `src/tests/factories/*.factory.ts` extending `BaseFactory` with Faker. | [conventions.md](conventions.md#test-data-and-factories) |
| **`staging`** | Default integration branch; open PRs target `staging`. | [releases.md](releases.md#branching) |
| **Handbook** | `docs/handbook/*.md`; agents route via [llms.md](llms.md); CI runs `pnpm handbook:check`. | [agent-workflow.md](agent-workflow.md#handbook-drift) |

Pattern choices (getter vs client fetch, PO vs inline setup): [decisions.md](decisions.md).