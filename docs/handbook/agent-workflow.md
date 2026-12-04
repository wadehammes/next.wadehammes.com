# Agent workflow

Read this when you finish a task as an agent, when a hook blocked an edit, or when CI reports handbook drift.

## Before you edit

1. Read [non-negotiables.md](non-negotiables.md).
2. Route the task through [llms.md](llms.md) (Cursor **`sessionStart`** injects this map).
3. When two patterns could fit, read [decisions.md](decisions.md) first.

## Agent hooks (Cursor and Claude Code)

**Cursor:** [`.cursor/hooks.json`](../../.cursor/hooks.json). **Claude Code:** [`.claude/settings.json`](../../.claude/settings.json). Full script tables and Biome plugin list: **[`.cursor/hooks/README.md`](../../.cursor/hooks/README.md)** (Claude summary: **[`.claude/hooks/README.md`](../../.claude/hooks/README.md)**).

| Event | Role |
| ----- | ---- |
| `sessionStart` | Injects `llms.md` |
| `preToolUse` | Handbook reminder; blocks comments and hand-edited Prismic types; component-folder guard; **Biome handbook snapshot** (`lint-handbook-edit.mjs before`) |
| `postToolUse` | **Biome format** + **new-violation lint** (`format-biome.mjs`, `lint-handbook-edit.mjs after`); handbook-sync nudge; CSS nesting advisory |
| `beforeShellExecution` | Blocks destructive git and `Co-authored-by` in commits |
| `stop` | Session **Biome format**; `handbook-drift-check.mjs`; optional **`pnpm lint:all`** |

Handbook layout/test conventions are **Biome Grit plugins** in [`tools/biome/plugins/`](../../tools/biome/plugins/) (see [conventions.md → Biome handbook plugins](conventions.md#biome-handbook-plugins)). Change plugins and run **`pnpm test:biome-plugins`** when adding rules.

Requires `bash`, `jq`, `git`, and `node` on `PATH`. Scripts must stay executable (`chmod +x .cursor/hooks/*.sh .cursor/hooks/*.mjs` and `.claude/hooks/*`).

**`/handbook-review`** (Cursor command or Claude slash command) diffs the branch against the handbook without editing files — see [`.cursor/commands/handbook-review.md`](../../.cursor/commands/handbook-review.md).

## Handbook drift

**`pnpm handbook:check`** ([`scripts/handbook-sync-check.sh`](../../scripts/handbook-sync-check.sh)) fails when code or test infra changed vs **`origin/staging`** without a `docs/handbook/*.md` update.

The **`stop`** hook runs additional checks (broken links, stale script names, high-churn paths). Fix handbook pages in the same PR as behavior changes when practical.

## Finish checklist

- [ ] `pnpm lint` / `pnpm tsc:ci` (or `pnpm lint:all` after substantive edits).
- [ ] `pnpm test:ci` when you touched specs or test utilities.
- [ ] `pnpm build` when you touched App Router, `next.config.ts`, or Prismic data loading.
- [ ] Matching handbook pages updated ([llms.md](llms.md)).
- [ ] Root [README.md](../../README.md) only when install, env, scripts, or advertised stack changed.

## Change policy

These pages describe what the code does today and are team agreements. When a change seems to affect how we build something, name the page and section, describe the update you'd make, and ask the engineer you're working with before changing a rule. Fix broken links or typos directly. Once agreed, update the page in the same PR.