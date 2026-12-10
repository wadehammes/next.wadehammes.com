# Platform, CI, and scripts

Read this when you touch CI, package scripts, agent hooks, or Next.js upgrades. Environment variables and preview are in [env.md](env.md). Shipping tagged releases is in [releases.md](releases.md).

## Continuous integration

PRs that target **`staging`** run [`.github/workflows/ci.yml`](../../.github/workflows/ci.yml):

1. Checkout
2. **pnpm** + **Node** from [`.tool-versions`](../../.tool-versions)
3. **`pnpm install`**
4. **`pnpm tsc:ci`** — TypeScript strict
5. **`pnpm lint:ci`** — Biome in CI reporter mode
6. **`pnpm lint:css`** — Stylelint
7. **`pnpm test:ci`** — Jest
8. **`pnpm knip:ci`** — unused exports and dependencies
9. **`pnpm build`** — production Next.js build (Cache Components / `'use cache'` rules). CI sets **`NEXT_PUBLIC_PRISMIC_REPOSITORY_NAME=wadehammes`** (public slug) so Prismic-backed routes can compile; **`GET /api/preview`** returns **503** when the repo name is missing (avoids build failures without env).
10. **`pnpm handbook:check`** — code vs `origin/staging` must include handbook updates when behavior changes

Run **`pnpm tsc:ci`**, **`pnpm lint:ci`**, **`pnpm lint:css`**, **`pnpm test:ci`**, **`pnpm knip:ci`**, and **`pnpm build`** locally before pushing when you touch types, lint, CSS, tests, or App Router data loading.

Stylelint config: [stylelint.config.mjs](../../stylelint.config.mjs) with tokens from [variables.css](../../src/styles/variables.css) and runtime vars in [runtime-variables.json](../../src/styles/runtime-variables.json).

## Package scripts (local workflow)

| Script | Purpose |
|--------|---------|
| `pnpm dev` | Next dev server on port **4431** with Turbopack (Node inspector enabled). |
| `pnpm build` / `pnpm start` | Turbopack production build and serve on 4431. |
| `pnpm lint` / `pnpm lint:fix` | Biome `check` (includes handbook Grit plugins in [`tools/biome/plugins/`](../../tools/biome/plugins/)). |
| `pnpm lint:all` | Changed files vs `origin/staging` (Biome write + Stylelint fix) + `tsc:ci` + `knip:ci` — optional **`stop`** hook follow-up. |
| `pnpm test:biome-plugins` | Node test runner over handbook plugin cases ([`tools/biome/plugins/plugin-cases.mjs`](../../tools/biome/plugins/plugin-cases.mjs)). |
| `pnpm test:ci` | Jest. |
| `pnpm types:prismic` | Regenerate `src/prismic/types/prismic.generated.ts` (`prismic-ts-codegen`). |
| `pnpm prismic:update-home-bio` | Migration API draft: home hero copy (Rhythm, Provisioner, FilterMyDisco.gs links; **Say hello.** → `/links`). |
| `pnpm prismic:update-links-content` | Migration API draft: **Building** section, move FilterMyDiscogs out of **All the links**. |
| `pnpm prismic:update-links-building` | Migration API draft: sync **Building** links (kickoff, FilterMyDisco.gs, Rhythm, Provisioner). |
| `pnpm prismic:update-links-latest-youtube-mix` | Migration API draft: prepend @wadeonwax latest YouTube video to **Past DJ sets** (override with `YOUTUBE_CHANNEL_HANDLE`). |
| `pnpm prismic:update-home-seo` | Migration API draft: home `meta_title` / `meta_description`. |
| `pnpm handbook:check` | Fail if code changed vs `origin/staging` without a `docs/handbook/*.md` update (PR gate). |

The full list lives in **[`package.json`](../../package.json)**.

## `next.config.ts` highlights

- **`cacheComponents: true`** and **`partialPrefetching: true`** — Instant Navigations (16.3): reusable loading shells, partial link prefetching, and `'use cache'` for Prismic data.
- **`reactCompiler`** — React Compiler with **`experimental.turbopackRustReactCompiler: true`** in dev/build (native Rust path in Turbopack; `babel-plugin-react-compiler` is still required). **`enablePreserveExistingMemoizationGuarantees: true`** keeps existing `memo` / `useMemo` / `useCallback` boundaries while the compiler optimizes other client components.
- **Turbopack dev: “module factory is not available”** — Often stale `.next` or HMR after config changes. Stop dev, `rm -rf .next`, hard-refresh the browser. **`SpiralsSVG`** is imported statically from **`HomePage`** (not `React.lazy`) so the Spirals tree shares the home client chunk graph with React’s JSX runtime under Turbopack + React Compiler.
- **`output: "standalone"`** — enabled for Docker and self-hosted Node builds; omitted on Vercel (`VERCEL=1`) because Vercel uses its own adapter and standalone triggers a Next.js 16.3 trace-file bug.
- **SVG via `@svgr/webpack`** — Turbopack `rules` (SVGO options preserved from the former webpack config).
- **`experimental.optimizePackageImports`** — tree-shakes `@base-ui/react`, `culori`, `gsap`.
- **`images.remotePatterns`** — allows `next/image` for `/links` assets (Gravatar, YouTube thumbnails, SoundCloud/Mixcloud artwork, Google favicons, Prismic CDN). Add a host here when a new external thumbnail domain is introduced.
- **Security headers** — CSP (including slice-simulator `frame-ancestors`), HSTS, Permissions-Policy. `script-src` allows `'self'`, Google Analytics / Tag Manager, **`va.vercel-scripts.com`** (Vercel Analytics + Speed Insights in dev), **`*.vercel-insights.com`**, embed hosts, and a broad `https:` fallback; `connect-src *` covers vitals beacons and Prismic. Vendor detail: [integrations.md](integrations.md).
- **Cache-Control** — tiered caching for HTML, static assets, images, and preview APIs.

Turbopack is the default bundler in Next.js 16. Dev and production builds use it; disk caching and memory eviction are on by default in 16.3; **Turbopack GC** (`turbopackGc`) is on by default in **16.5**. To fall back to webpack temporarily: `next dev --webpack` / `next build --webpack`.

**Upgrading Next.js** (e.g. 16.4 → 16.5): bump `next` / `@next/third-parties` in **[`package.json`](../../package.json)**, then run **`npx @next/codemod@<target> upgrade <version> --yes`** (no-op if already on target). Apply any skipped migrations manually—commonly **`next-async-request-api`** on `src/` and **`agents-md --output AGENTS.md`** to refresh the version-matched docs index in **`AGENTS.md`**. See [Next.js codemods](https://nextjs.org/docs/app/guides/upgrading/codemods).

When adding client-visible env vars, add them to the `env` block in `next.config.ts` and document them in [env.md](env.md).

## Agent hooks

Cursor and Claude Code guardrails: [agent-workflow.md](agent-workflow.md), [`.cursor/hooks/README.md`](../../.cursor/hooks/README.md), and [`.claude/hooks/README.md`](../../.claude/hooks/README.md). Convention rules live in **Biome** (`biome.json` + `tools/biome/plugins/`); hooks run format/lint on each edit and drift checks on **`stop`**. CI handbook gate: **`pnpm handbook:check`** ([`scripts/handbook-sync-check.sh`](../../scripts/handbook-sync-check.sh)).

## Repository shape

One Next.js application at the repo root (single **`package.json`**). [**`pnpm-workspace.yaml`**](../../pnpm-workspace.yaml) holds pnpm settings (`allowBuilds`, `overrides`, `minimumReleaseAgeExclude`), not a list of workspace packages. Use **`pnpm`** from the repo root; there is no `pnpm --filter` app switch.

Root **`overrides`** bump transitive Jest/jsdom/glob versions and use **`:peer`** on the Stylelint plugin so **`pnpm audit deprecations`** and **`pnpm peers check`** stay clean after **`pnpm install`** (pnpm 12 supply-chain checks).

## Tool versions

[`.tool-versions`](../../.tool-versions) pins Node and pnpm for local ASDF/mise and CI:

```
nodejs 26.13.0
pnpm 12.28.0
```

[**`package.json`**](../../package.json) also declares **`packageManager`** (`pnpm@12.28.0`). When those differ, match **`.tool-versions`** for local and CI installs; bump both together when you intentionally upgrade pnpm.
