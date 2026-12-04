# Environment and preview

Read this when you add or change an env var, Prismic preview, or values exposed through `next.config.ts`.

## Variables in `next.config` `env`

**[`next.config.ts`](../../next.config.ts)** inlines listed keys into the build (including client bundles where referenced). Keep server secrets out of this block.

| Variable | Purpose |
|----------|---------|
| `ENVIRONMENT` | Environment label (staging/production). |
| `GOOGLE_ANALYTICS_KEY` | GA measurement ID for `@next/third-parties/google`. |

Configure values in **Vercel** and mirror locally via `npx vercel env pull` or `.env.local`.

## Prismic (server and client)

| Variable | Purpose |
|----------|---------|
| `NEXT_PUBLIC_PRISMIC_REPOSITORY_NAME` or `PRISMIC_REPOSITORY_NAME` | Repository slug. |
| `PRISMIC_ACCESS_TOKEN` | Access token for private repositories. |
| `NEXT_PUBLIC_PRISMIC_PAGE_CUSTOM_TYPE` or `PRISMIC_PAGE_CUSTOM_TYPE` | Home document type API ID (default `home`). |
| `PRISMIC_CUSTOM_TYPES_API_TOKEN` | Custom Types API token for codegen remote fetch. |
| `PRISMIC_REVALIDATE_SECRET` | Shared secret for **`POST /api/revalidate`** (Prismic publish webhook query param `secret`). |

Keep secrets off `NEXT_PUBLIC_*` unless the Prismic SDK needs them in the browser (repository name is typically public).

CI sets **`NEXT_PUBLIC_PRISMIC_REPOSITORY_NAME=wadehammes`** so Prismic routes compile without your local `.env`.

## Vercel Analytics and Speed Insights

No repo env vars. Enable **Web Analytics** and **Speed Insights** on the Vercel project; SDKs mount from [layout.tsx](../../src/app/layout.tsx). See [integrations.md](integrations.md).

## Preview and draft mode

Route Handlers:

- **Enable preview**: [src/app/api/preview/route.ts](../../src/app/api/preview/route.ts) — `redirectToPreviewURL`.
- **Disable preview**: [src/app/api/exit-preview/route.ts](../../src/app/api/exit-preview/route.ts) — `exitPreview()`.

The Prismic client uses **`enableAutoPreviews`** so fetches use the preview ref when draft mode is on. Layout overlay and toolbar: [prismic.md](prismic.md#layout-integration).

Preview API routes use `Cache-Control: private, no-store` in `next.config.ts`.

## Adding a new env var

1. Decide server-only vs client-safe.
2. Add to Vercel (all relevant environments) and `.env.local`.
3. If the client bundle needs it, add to `next.config.ts` `env` and document here.
4. Update CSP or `images.remotePatterns` in `next.config.ts` when the integration loads new origins ([integrations.md](integrations.md)).

CI, scripts, and `next.config` highlights: [platform.md](platform.md).