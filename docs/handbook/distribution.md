# Sitemaps and public output

This chapter describes how **sitemap XML** is produced for crawlers.

## XML sitemap

- **Route**: [src/app/sitemap.ts](../../src/app/sitemap.ts) — Next.js [MetadataRoute sitemap](https://nextjs.org/docs/app/api-reference/file-conventions/metadata/sitemap) served at `/sitemap.xml` (no post-build step).
- **URLs**: Home (`SITE_URL`) and **`/links`** ([src/app/links/page.tsx](../../src/app/links/page.tsx)). Preview APIs, slice simulator, and other non-indexable routes stay out of the sitemap.
- **`lastModified`**: Each entry uses the matching published Prismic document `lastPublicationDate` when available (`getPublishedHomePage`, `getPublishedLinksPage`); otherwise the generation time.

When you add **routes that must appear in search indexes**, add a row in [sitemap.ts](../../src/app/sitemap.ts) (or split into segment sitemaps if the route list grows).

## Robots and metadata

- **Robots**: [src/app/robots.ts](../../src/app/robots.ts) references `https://www.wadehammes.com/sitemap.xml`.
- **Manifest / social**: See [manifest.ts](../../src/app/manifest.ts), [opengraph-image.png](../../src/app/opengraph-image.png), and related files under `src/app/` for PWA and sharing metadata.

## Static assets

`public/images/` holds assets served at `/images/*` with long-cache headers configured in [next.config.ts](../../next.config.ts).
