# Third-party integrations and client analytics

Read this when you add analytics, tags, or client-side tracking so layout and CSP stay aligned with production.

## Google Analytics

- **App Router**: [src/app/layout.tsx](../../src/app/layout.tsx) mounts **`GoogleAnalytics`** from `@next/third-parties/google` when `GOOGLE_ANALYTICS_KEY` is set.
- **Measurement ID** is exposed via [next.config.ts](../../next.config.ts) `env.GOOGLE_ANALYTICS_KEY`.

Prefer the existing layout pattern when adding or changing measurement IDs so third-party scripts stay in one place.

## Vercel Web Analytics and Speed Insights

- **App Router**: [src/app/layout.tsx](../../src/app/layout.tsx) mounts **`Analytics`** from `@vercel/analytics/next` and **`SpeedInsights`** from `@vercel/speed-insights/next` on every page (alongside Google Analytics when configured).
- **Packages**: `@vercel/analytics`, `@vercel/speed-insights` in **[`package.json`](../../package.json)**—no env vars in this repo; the SDKs send data only on Vercel deployments when the features are **enabled for the project** in the [Vercel dashboard](https://vercel.com/docs/analytics/quickstart) (Analytics) and [Speed Insights quickstart](https://vercel.com/docs/speed-insights/quickstart).
- **Local dev**: events log to the console in development; production traffic is not affected.

## Other third parties

Before adding a new script or external loader:

1. **Grep the repo** for similar env keys and follow the existing pattern (layout or client component).
2. Update **CSP** in [next.config.ts](../../next.config.ts) (`script-src`, `connect-src`, `frame-src`) if the origin is not already allowed.
3. Update **`images.remotePatterns`** or security headers if the integration loads remote assets.

Current CSP in [next.config.ts](../../next.config.ts) already allows Google Analytics, YouTube, SoundCloud, Mixcloud embeds, and Prismic preview domains. **Vercel Analytics / Speed Insights**: production scripts load from **`'self'`** (`/_vercel/insights/script.js`, `/_vercel/speed-insights/script.js`); local dev may load from **`va.vercel-scripts.com`** (`script-src`); vitals beacons use **`connect-src *`** (includes `vitals.vercel-analytics.com` and same-origin `/_vercel/*` proxies). Extend deliberately when adding vendors.

## Data layer

This site does not currently push custom events to `window.dataLayer`. If you add event tracking, colocate helpers with the feature that emits them and document env requirements here.
