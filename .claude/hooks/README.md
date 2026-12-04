# Claude Code hooks

Shared guardrails with **Cursor** (Biome handbook plugins + format-on-edit). Config: [`.claude/settings.json`](../settings.json).

| Event | Scripts |
| ----- | ------- |
| `SessionStart` | `session-handbook-routing.sh` → `docs/handbook/llms.md` |
| `PreToolUse` | `block-added-comments.sh`, `enforce-component-template.sh`, `lint-handbook-edit.mjs before` |
| `PostToolUse` | `format-biome.mjs edit`, `lint-handbook-edit.mjs after`, `handbook-sync-nudge.sh`, `check-css-nesting.sh` |
| `Stop` | `format-biome.mjs stop`, `handbook-drift-check.mjs` |

Handbook rules in Biome: [`tools/biome/plugins/`](../../tools/biome/plugins/). Review a branch: **`/handbook-review`** ([`commands/handbook-review.md`](../commands/handbook-review.md)).

Full tables and history: **[`.cursor/hooks/README.md`](../../.cursor/hooks/README.md)** and **[`docs/handbook/agent-workflow.md`](../../docs/handbook/agent-workflow.md)**.

Requires `bash`, `jq`, `git`, and `node` on `PATH`. `chmod +x .claude/hooks/*` after clone.