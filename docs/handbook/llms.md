# Handbook routing

Which page to read before a task. Written for agents and tools; people should start at [README.md](README.md). Paths are relative to `docs/handbook/` unless they start with `src/` or name a root file.

| Task or file | Read first |
| ------------ | ---------- |
| Any change, before anything else | [non-negotiables.md](non-negotiables.md) |
| Unsure which of two patterns fits (RSC vs client, getter vs parser, PO vs inline setup) | [decisions.md](decisions.md) |
| Touch order for a new component, Prismic parser, analytics, or Spirals control | [decisions.md → Feature playbooks](decisions.md#feature-playbooks-touch-order) |
| `src/components/**` (not Spirals internals) | [components.md](components.md) |
| `src/components/Spirals/**` | [spirals.md](spirals.md) and [components.md](components.md#spirals-components) |
| Spirals refactor backlog (not day-to-day behavior) | [spirals-modernization.md](spirals-modernization.md) |
| `docs/drafts/**` | Draft copy only; code wins over drafts when they disagree ([patterns.md](patterns.md#metadata)) |
| `*.ts` (non-Prismic) | [conventions.md](conventions.md) |
| `*.tsx`, `src/contexts/**`, `src/hooks/**` | [conventions.md](conventions.md), [patterns.md](patterns.md) |
| `*.module.css`, `src/styles/**` | [conventions.md](conventions.md#css-and-styling) |
| `*.spec.ts`, `*.spec.tsx`, `*.po.tsx` | [conventions.md](conventions.md#testing) |
| `src/tests/factories/**` | [conventions.md](conventions.md#test-data-and-factories) |
| `src/app/**/page.tsx`, `layout.tsx`, metadata, async `searchParams` | [patterns.md](patterns.md) |
| `src/app/api/**` | [env.md](env.md), [prismic.md](prismic.md) |
| `src/prismic/**`, content types, parsers, preview | [prismic.md](prismic.md) |
| `slice-simulator/**` | [prismic.md](prismic.md#slice-simulator) |
| Spirals config, GSAP, playground | [spirals.md](spirals.md) |
| `package.json`, `.github/**`, `.cursor/hooks/**`, `tools/biome/**`, `biome.json` | [platform.md](platform.md), [conventions.md](conventions.md#biome-handbook-plugins), [agent-workflow.md](agent-workflow.md) |
| `next.config.ts`, env vars, preview secrets | [env.md](env.md), [platform.md](platform.md) |
| Tagged release, production deploy | [releases.md](releases.md) |
| Analytics, CSP for third parties | [integrations.md](integrations.md) |
| `src/app/sitemap.ts`, `src/app/robots.ts` | [distribution.md](distribution.md) |
| `src/helpers/**`, `src/utils/**`, `src/interfaces/**` | [source-layout.md](source-layout.md) |
| Finishing a task, hook blocked an edit, `handbook:check` failed | [agent-workflow.md](agent-workflow.md) |
| Unfamiliar term | [glossary.md](glossary.md) |

Outside this folder: machine setup in root [README.md](../../README.md#prerequisites); extra detail in [README.md](README.md#development-setup); agent defaults in [AGENTS.md](../../AGENTS.md) and [`.cursor/rules/wadehammes-handbook.mdc`](../../.cursor/rules/wadehammes-handbook.mdc).

When a change seems to affect how we build something, describe the update you'd make to the matching page and ask the engineer you're working with before editing it. The pages are team agreements: a broken link or typo can be fixed directly, but a rule changes only with the engineer's go-ahead.