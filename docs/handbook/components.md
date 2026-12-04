# Components

New UI lives under `src/components/<Name>/`. This page describes the files we expect in that folder and how Spirals-related pieces fit together.

## Folder layout

One directory per component under `src/components/<ComponentName>/`. Use **PascalCase** for the folder and file names.

### File types and when to use them

| File | Purpose |
|------|--------|
| **`<Name>.component.tsx`** | Main React component. Use CSS Modules or global classes as appropriate. |
| **`<Name>.interfaces.ts`** | Public props or enums when they are not already defined by a Prismic parser. |
| **`<Name>.module.css`** | Component-scoped layout and visuals. |
| **`<Name>.utils.ts`** | Pure helpers used only by this feature (e.g. Spirals geometry). |
| **`use<Something>.ts`** | Optional hook colocated with the component when not shared app-wide. |
| **`<Name>.po.tsx`** | Page object: render helpers and mock wiring only—no assertions. |
| **`<Name>.spec.tsx`** | Jest tests using Testing Library. |

When adding component tests, follow [conventions.md](conventions.md#testing) — page object in `<Name>.po.tsx`, factory in `src/tests/factories/`, spec uses `screen` and `userEvent` from [test-utils.tsx](../../test-utils.tsx).

## Scaffold

Run **`scripts/scaffold_component.sh <ComponentName>`** for a starting point:

```bash
./scripts/scaffold_component.sh MyWidget
```

The script creates the component, CSS module, and an **`index.ts` barrel file**. **Delete the barrel** and import from `<Name>.component.tsx` directly—see [conventions.md](conventions.md).

**Test IDs:** when adding tests, set **`data-testid="rh<ComponentName>"`** on the component root (for example `rhSpiralsActions`). Keep that prefix so specs and page objects stay consistent—see [conventions.md](conventions.md#test-ids).

For Prismic-driven components, type props from parser output (e.g. `ParsedPage`, `RichTextField`) rather than generic scaffold interfaces.

## Exports

Export the component as both a **named export** and a **default export** so imports stay consistent with existing folders:

```tsx
export const Bio = ({ copy }: BioProps) => { /* ... */ };
export default Bio;
```

## Dynamic imports

Use **`next/dynamic`** or **`React.lazy`** when a component is heavy or client-only.

- **`SpiralsSVG`** is imported from **[`HomePageSpiralsLayer`](../../src/components/HomePage/HomePageSpiralsLayer.component.tsx)** (not `React.lazy`) so Turbopack + React Compiler share one client chunk graph; GSAP mounts only when **`initialized`**.
- Pass `ssr: false` via `dynamic()` when a module depends on `window` and must not run on the server.

## Spirals components

Full architecture, config fields, geometry, GSAP behavior, and extension guide: **[spirals.md](spirals.md)**.

| Component | Role |
|-----------|------|
| [SpiralsBrowserGate.component.tsx](../../src/components/Spirals/SpiralsBrowserGate.component.tsx) | Client-only gate: `use(browser())` so SSR keeps the `Suspense` fallback until hydration. |
| [SpiralsSVG.component.tsx](../../src/components/Spirals/SpiralsSVG.component.tsx) | Single `.fractal` SVG (default) or Firefox stacked layers; see [spirals.md](spirals.md). |
| [SpiralsSetLayer.component.tsx](../../src/components/Spirals/SpiralsSetLayer.component.tsx) | Firefox-only: one full-viewport `<svg class="fractal-layer">` per config with CSS set rotation. |
| [Spirals.component.tsx](../../src/components/Spirals/Spirals.component.tsx) | One set per config (`<g>` + `Spiral` arms). GSAP set motion on Chromium/Safari; **`deferSetLevelMotion`** on Firefox layers. |
| [SpiralsSVG.module.css](../../src/components/Spirals/SpiralsSVG.module.css) | Firefox `.fractalStack` viewport wrapper and layer chrome. |
| [SpiralsControls.component.tsx](../../src/components/Spirals/SpiralsControls.component.tsx) | Slide-out playground with sliders and color picker. |
| [SpiralsActions.component.tsx](../../src/components/Spirals/SpiralsActions.component.tsx) | Footer icon buttons (playground, randomize, download, theme). Custom span tooltips (not `Button` `hasTooltip`). |
| [Spirals.utils.ts](../../src/components/Spirals/Spirals.utils.ts) | `SpiralsConfig`, random generation, OKLCH helpers, shape math. |

State is centralized in [SpiralsContext.tsx](../../src/contexts/SpiralsContext.tsx)—prefer dispatching actions over prop drilling through deep trees.

## Other notable components

| Component | Role |
|-----------|------|
| [Bio.component.tsx](../../src/components/Bio/Bio.component.tsx) | Prismic rich text in the footer (`rhBio`). |
| [Header.component.tsx](../../src/components/Header/Header.component.tsx) | Site header; crown home link uses `data-nav-link` (no global invert hover). |
| [HomePage.component.tsx](../../src/components/HomePage/HomePage.component.tsx) | Client home shell: Bio, Spirals actions/controls, [`HomePageSpiralsLayer`](../../src/components/HomePage/HomePageSpiralsLayer.component.tsx) (`rhHomePage` on `PageContainer`). |
| [PageContainer/Page.component.tsx](../../src/components/PageContainer/Page.component.tsx) | Page wrapper; optional `ref` prop (React 19) for intersection observer on home; optional `testId` prop. |
| [PreviewModeOverlayGate.component.tsx](../../src/components/PreviewModeOverlay/PreviewModeOverlayGate.component.tsx) | Async RSC: reads `draftMode()`, renders overlay when preview is on. |
| [PreviewModeOverlay.component.tsx](../../src/components/PreviewModeOverlay/PreviewModeOverlay.component.tsx) | Client banner when Prismic preview is active (`rhPreviewModeOverlay`). |
| [SVG.component.tsx](../../src/components/SVG/SVG.component.tsx) | Fixed full-viewport Spirals canvas helper; optional **`fadeWithVisibility`** for stacked layers. |
| [Button.component.tsx](../../src/components/Button/Button.component.tsx) | Shared button with variants; optional pseudo-element tooltips via `hasTooltip`. |

## Links

| Component | Role |
|-----------|------|
| [LinksPage.component.tsx](../../src/components/Links/LinksPage.component.tsx) | Server `/links` shell (`rhLinksPage`): no site header; **crown home link on the top-right of the avatar** (`data-nav-link`); Prismic tagline + **`Building`** link section (kickoff, FilterMyDisco.gs, and day-job/side projects); wide column + [`LinksSections`](../../src/components/Links/LinksSections.component.tsx). Gravatar URL is built on the server route and passed in as `fallbackAvatarUrl`. |
| [LinksSection.component.tsx](../../src/components/Links/LinksSection.component.tsx) | One Prismic section: uppercase header (when titled) + single-column list via [`LinkCard`](../../src/components/Links/LinkCard.component.tsx) (external, YouTube, SoundCloud, or Mixcloud). |
| [LinksSections.component.tsx](../../src/components/Links/LinksSections.component.tsx) | Maps parsed sections to `LinksSection`. |
| [LinkCard.component.tsx](../../src/components/Links/LinkCard.component.tsx) | Client dispatcher: routes items to external, YouTube, SoundCloud, or Mixcloud cards. |
| [YouTubeLinkCard.component.tsx](../../src/components/Links/YouTubeLinkCard.component.tsx) | **Base UI `Collapsible`** per set: title row + right **play/stop icon segment** ([`MediaPlaySegment`](../../src/components/Links/MediaPlaySegment.component.tsx)), lazy-mounted YouTube embed (`next/image`). |
| [SoundCloudLinkCard.component.tsx](../../src/components/Links/SoundCloudLinkCard.component.tsx) | Same collapsible + segment pattern for SoundCloud (`next/image` artwork). |
| [MixcloudLinkCard.component.tsx](../../src/components/Links/MixcloudLinkCard.component.tsx) | Same collapsible + segment pattern for Mixcloud (`next/image` artwork from oEmbed). |
| [MediaThumbnail.component.tsx](../../src/components/Links/MediaThumbnail.component.tsx) | YouTube/SoundCloud/Mixcloud row art with a per-URL random polygon `clip-path` ([`mediaThumbnailClipPath.ts`](../../src/helpers/mediaThumbnailClipPath.ts)). |
| [LinkFavicon.component.tsx](../../src/components/Links/LinkFavicon.component.tsx) | Favicon beside external link labels (`next/image`; [favicon.ts](../../src/helpers/favicon.ts)). |
| [ProfileAvatar.component.tsx](../../src/components/Links/ProfileAvatar.component.tsx) | Circular profile photo in the padded rail (`next/image`). Prismic `profile_image` wins; otherwise `fallbackAvatarUrl` from the server route ([buildGravatarUrl](../../src/helpers/gravatar.ts) + [SITE_EMAIL](../../src/constants/site.ts)). Falls back to the gradient placeholder if the image errors. |

New expandable rows on `/links` should use **Base UI `Collapsible`** and mount embeds inside **`Activity`** like the media cards. From `src/components/Links/YouTubeLinkCard.component.tsx` (trimmed):

```tsx
<Collapsible.Root open={open} onOpenChange={setOpen}>
  <Collapsible.Trigger>...</Collapsible.Trigger>
  <Collapsible.Panel keepMounted={false}>
    {open ? <Activity mode="visible">...</Activity> : null}
  </Collapsible.Panel>
</Collapsible.Root>
```

Not a standalone `<button>` plus `display: none` for the embed panel when the row should behave like a collapsible for keyboard and screen-reader users.

`/links` is intentionally plain: mono type, wide two-column layout on desktop, sticky profile rail, **one vertical rule** between rail and links, and **soft row dividers** only (no background grid). External rows use the same **invert-on-hover** treatment as global `a` styles in [global.css](../../src/styles/global.css). Media rows keep a play/stop control and lazy embed. Scoped `--links-*` tokens live on [LinksPage.module.css](../../src/components/Links/LinksPage.module.css) (inherited by link cards), with separate values for light and dark theme.

Remote thumbnails and avatars require matching hosts in **`images.remotePatterns`** in [next.config.ts](../../next.config.ts)—see [platform.md](platform.md#nextconfigts-highlights). Use **`next/image`** with **`unoptimized`** for these external URLs so SSR and the client share the same `src` (avoids hydration mismatches on the optimizer proxy).

Use **`next/link`**'s **`Link`** for internal navigation and set **`target`** / **`rel="noopener noreferrer"`** for external links that open in a new tab.
