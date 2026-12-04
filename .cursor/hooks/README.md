# Cursor hooks

Project hooks keep agent work aligned with `docs/handbook/`. **Handbook layout and test rules** live in Biome Grit plugins under [`tools/biome/plugins/`](../../tools/biome/plugins/); hooks run those plugins on each edit via `lint-handbook-edit.mjs` and format with `format-biome.mjs`. Shell hooks cover git safety, Prismic generated types, comments, and component scaffolding.

Config: [`.cursor/hooks.json`](../hooks.json). Scripts: [`.cursor/hooks/`](./). Path → handbook chapter map: [`_lib.sh`](./_lib.sh) (`handbook_chapters_for_path`).

**Claude Code** mirrors the same Biome + handbook flow in [`.claude/settings.json`](../../.claude/settings.json); see [`.claude/hooks/README.md`](../../.claude/hooks/README.md).

Shared team files under `.cursor/` are tracked in git (`hooks.json`, `hooks/`, `rules/`, `commands/`, `skills/`). Local/runtime Cursor state stays gitignored — see root [`.gitignore`](../../.gitignore).

## Cursor hook events

| Event | Role in this repo |
|-------|-------------------|
| `sessionStart` | Injects full `docs/handbook/llms.md` routing map (start with `non-negotiables.md` in that table) |
| `beforeShellExecution` | Git safety (Co-authored-by in commits, destructive git) |
| `preToolUse` | Handbook reminder before edits; comments/types/component guards; **Biome “before”** snapshot for new violations |
| `postToolUse` | **Biome format + “after” lint** on the edited file; CSS nesting advisory; handbook-sync nudge on mapped paths |
| `stop` | **Biome format** on touched files; `handbook-drift-check.mjs`; optional `pnpm lint:all` follow-up |

## Hook scripts

| Script | Event | What it does |
|--------|-------|--------------|
| `session-handbook-routing.sh` | `sessionStart` | Injects `llms.md` task→chapter map into session context. |
| `handbook-pre-edit-reminder.sh` | `preToolUse` (`Write\|StrReplace`) | Short handbook routing blurb before every code edit. |
| `block-co-authored-by-commit.sh` | `beforeShellExecution` (`git commit`) | Blocks `Co-authored-by` / `cursoragent@cursor.com` in commit commands. |
| `block-destructive-git.sh` | `beforeShellExecution` | Blocks force push to **main** / **staging**, `git reset --hard`, `git clean -f…`. |
| `block-added-comments.sh` | `preToolUse` | Denies explanatory code comments; allows biome/stylelint directives. |
| `lint-handbook-edit.mjs before` | `preToolUse` (`Write\|StrReplace`) | Records existing Biome/handbook-plugin diagnostics on the target file. |
| `lint-handbook-edit.mjs after` | `postToolUse` (`Write\|StrReplace`) | Blocks only **new** handbook/Biome violations introduced by the edit (see script header). |
| `format-biome.mjs edit` | `postToolUse` (`Write\|StrReplace`) | Runs Biome format on the edited path when it is lintable. |
| `format-biome.mjs stop` | `stop` | Formats files touched in the session (once per stop). |
| `enforce-component-template.sh` | `preToolUse` (`Write`) | Steers new components through copying a sibling folder (not `index.ts` barrels). |
| `block-generated-types.sh` | `preToolUse` (`Write\|StrReplace`) | Denies hand-edits to `src/prismic/types/` (`pnpm types:prismic`). |
| `handbook-sync-nudge.sh` | `postToolUse` | Handbook/README pointer after edits to mapped paths. |
| `check-css-nesting.sh` | `postToolUse` | Advisory when CSS nests selectors 4+ levels deep. |
| `handbook-drift-check.mjs` | `stop` | Broken doc links, stale `pnpm` refs, code-without-docs, renames, high-churn paths. CI mirror: **`pnpm handbook:check`**. |
| `lint-all-check.sh` | `stop` | Runs **`pnpm lint:all`** once when meaningful source changed. |

## Biome handbook plugins (not separate shell hooks)

These rules are enforced in **`pnpm lint`** / CI and surfaced on agent edits by `lint-handbook-edit.mjs`. Plugin sources: [`tools/biome/plugins/*.grit`](../../tools/biome/plugins/). Regression tests: **`pnpm test:biome-plugins`**.

| Plugin | Rule |
|--------|------|
| `css-no-margin-top` | No layout `margin-top` (use flex `gap`) |
| `css-no-toplevel-media` | Nest `@media` inside selectors |
| `css-no-custom-media` | Range syntax only; no `@custom-media` |
| `js-no-placeholder-names` | No generic binding names (`foo`, `tmp`, …) |
| `js-no-react-fc` | No `React.FC` |
| `js-no-function-declarations` | Arrow components in `*.component.tsx` / contexts (see `biome.json` overrides) |
| `js-no-conditional-class-shortcut` | Use `classNames` object form |
| `js-factory-location` | `*.factory.ts` only under `src/tests/factories/` |
| `js-test-no-direct-user-event` | `userEvent.setup()` in specs |
| `js-test-no-fire-event` | No `fireEvent` |
| `js-test-page-object-no-screen-queries` | No `screen` queries in POs |

Built-in Biome rules bundled for handbook lint (also in `lint-handbook-edit.mjs`): barrels/re-exports, `noLeakedRender`, restricted imports, Jest focus/skip/conditional expect, and selected a11y rules — see [`tools/biome/handbookBuiltinRules.mjs`](../../tools/biome/handbookBuiltinRules.mjs).

## Not ported (after-avenue / kickoff only)

- **`enforce-scaffold.sh`** / **`pnpm scaffold`** — use `enforce-component-template.sh` + optional `./scripts/scaffold_component.sh`.
- **`block-query-hook-mocks.sh`** / React Query hook plugins — no React Query in this repo.
- **Legacy shell CSS/placeholder/barrel/factory hooks** — replaced by Biome plugins above; scripts may remain in the folder but are unwired from `hooks.json`.

## Requirements

- `bash`, `jq`, `git`, `node` on `PATH`
- Hook scripts executable: `chmod +x .cursor/hooks/*.sh .cursor/hooks/*.mjs`

## Adding or changing a hook

1. Prefer a **Biome Grit plugin** + `plugin-cases.mjs` entry for style/convention rules that should match CI.
2. Otherwise add or edit a script under `.cursor/hooks/` (stdin JSON; use `_lib.sh` helpers).
3. Wire it in `.cursor/hooks.json` (and [`.claude/settings.json`](../../.claude/settings.json) when Claude should match).
4. `chmod +x` and document in the tables above.
5. Update `handbook_chapters_for_path` in `_lib.sh` when new top-level areas need routing.
6. Update [conventions.md](../../docs/handbook/conventions.md#biome-handbook-plugins), [platform.md](../../docs/handbook/platform.md), and [agent-workflow.md](../../docs/handbook/agent-workflow.md) when CI or agent expectations change.

Debug via Cursor **Settings → Hooks** or the **Hooks** output channel.