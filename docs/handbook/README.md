# next.wadehammes.com handbook

Personal site: Next.js App Router, Prismic CMS, and the Spirals generative background on the home page.

This handbook covers how the site is built: one page per part of the work, with the rules we follow and where to find examples. Agents route through [llms.md](llms.md) instead of skimming this whole index.

## Pages

| Page | Read it when you… |
| ---- | ----------------- |
| [non-negotiables.md](non-negotiables.md) | Start any change. The rules every change follows, each linked to its page |
| [decisions.md](decisions.md) | Cannot tell which of two patterns fits, or want touch order for Prismic, components, or analytics |
| [architecture.md](architecture.md) | Are new to the repo, or need the folder map and how a request becomes a page |
| [conventions.md](conventions.md) | Write TypeScript, React, CSS, or Jest specs |
| [components.md](components.md) | Add or change a component folder or export |
| [spirals.md](spirals.md) | Change the Spirals background, playground, GSAP motion, or performance |
| [spirals-modernization.md](spirals-modernization.md) | Track Spirals refactor backlog items (companion to spirals.md) |
| [patterns.md](patterns.md) | Load data in the App Router, set metadata, theme, or root layout analytics |
| [prismic.md](prismic.md) | Change getters, parsers, preview, Slice Simulator, or Prismic tests |
| [platform.md](platform.md) | Touch CI, `pnpm` scripts, `next.config`, Next upgrades, or Cursor hooks |
| [env.md](env.md) | Add an env var or change preview / revalidate secrets |
| [releases.md](releases.md) | Cut a tagged release or confirm how `staging` relates to production |
| [integrations.md](integrations.md) | Add analytics or another third-party script |
| [distribution.md](distribution.md) | Change sitemap or robots |
| [source-layout.md](source-layout.md) | Need to know where a helper, hook, or style file lives |
| [agent-workflow.md](agent-workflow.md) | Finish a task as an agent, or a hook blocked your edit |
| [glossary.md](glossary.md) | Hit a term you do not know |
| [llms.md](llms.md) | Wire another tool or paste routing instructions |

## Development setup

| Step | Where |
|------|--------|
| Node + pnpm pins | [`.tool-versions`](../../.tool-versions) (install via [mise](https://mise.jdx.dev/) or asdf) |
| Install + dev server | `pnpm install`, then **`pnpm dev`** on port **4431** ([platform.md](platform.md#package-scripts-local-workflow)) |
| Env vars | Vercel → `npx vercel env pull` or `.env.local` ([env.md](env.md)) |
| CI parity before push | `pnpm lint:all` and `pnpm build` when you touch App Router or types |

First-run prerequisites (install, env, `pnpm dev`) are in the root **[README.md](../../README.md)**; the table above adds CI and chapter links.

**Agents:** defaults in **[AGENTS.md](../../AGENTS.md)**; **Cursor** loads **[`.cursor/rules/wadehammes-handbook.mdc`](../../.cursor/rules/wadehammes-handbook.mdc)**, **[`.cursor/hooks/`](../../.cursor/hooks/README.md)**, and tracked **[`.cursor/commands/`](../../.cursor/commands/handbook-review.md)** / **[`.cursor/skills/`](../../.cursor/skills/handbook-routing/SKILL.md)**; **Claude Code** uses **[`.claude/settings.json`](../../.claude/settings.json)** with the same hook scripts.

## Keep it accurate

These pages describe what the code does today. When a change affects how we build something, update the matching page in the same PR (or a small follow-up right away). Rules apply to older code that does not follow them yet; only code you add or rewrite has to match. When a rule itself might change, describe the update and ask the engineer you are working with before editing the handbook. Broken links and typos can be fixed directly.