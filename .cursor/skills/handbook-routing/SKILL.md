---
name: handbook-routing
description: >-
  Which handbook chapter to read before coding. Use at the start of substantive
  tasks (features, refactors, Prismic, Spirals, CSS, tests).
---

# Handbook routing

Source of truth: **`docs/handbook/`**. Task map: **[`llms.md`](../../docs/handbook/llms.md)**.

## Workflow

1. Read [`non-negotiables.md`](../../docs/handbook/non-negotiables.md).
2. Open **`llms.md`** and read matching chapters **before** the first code change.
3. Reuse documented patterns; extend existing components and Prismic parsers.
4. When behavior changes, update matching **`docs/handbook/*.md`** (and root **README** if prerequisites or stack change).

**Substantive:** features, refactors, App Router, Spirals, Prismic, CSS, tests. **Skip full pass:** typos and one-line fixes with unchanged behavior.

Agent entry: **[AGENTS.md](../../AGENTS.md)**; Cursor hooks in **[`.cursor/hooks/README.md`](../../.cursor/hooks/README.md)**; Claude hooks in **[`.claude/hooks/README.md`](../../.claude/hooks/README.md)**.