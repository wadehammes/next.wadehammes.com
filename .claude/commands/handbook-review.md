---
description: Review the changes in this branch against docs/handbook and AGENTS.md.
argument-hint: "[base branch or file paths]"
---

# Handbook review

Review the code this branch changes against the handbook, and report where it doesn't follow it. Don't edit any code or handbook files; this is a review. After the report, the engineer may reply **go** for a separate pass that applies the fixes and runs `pnpm lint:all`.

## 1. Find the changes

Arguments: $ARGUMENTS

- If the arguments are paths that exist, review those files and their pairs (`.po.tsx`, `.spec.ts(x)`).
- If the argument is a branch, diff against it.
- With no arguments, use the PR's base branch (`gh pr view --json baseRefName -q .baseRefName`), so a stacked branch is compared with its parent. If there's no PR, or `gh` fails, use `staging`.

Use the local base branch if it exists, otherwise `origin/<base>` (run `git fetch origin <base>` first). `git diff $(git merge-base HEAD <base>)` covers committed and uncommitted changes to tracked files. Add untracked files from `git status --porcelain`.

Keep changes under:

- `src/`
- `jest.config.ts`
- `next.config.ts`
- `docs/handbook/`, when the branch also changes handbook text (check that it is accurate, not its style)

Skip deleted files, lockfiles, snapshots, generated Prismic types (`prismicio-types.d.ts`, `customtypes/`, `src/slices/index.ts`, and `src/slices/*/model.json`), and `.claude/` edits unless the arguments ask for them. If nothing is left, say so and stop.

## 2. Read the matching chapters

Route every changed file through [`docs/handbook/llms.md`](../../docs/handbook/llms.md) before reading any code, and read every chapter it points to in full, once. Also read:

- [`docs/handbook/non-negotiables.md`](../../docs/handbook/non-negotiables.md), always. Report a broken non-negotiable before anything else.
- [`docs/handbook/conventions.md#testing`](../../docs/handbook/conventions.md#testing), always (page objects, factories, `userEvent`).
- [`docs/handbook/decisions.md#feature-playbooks-touch-order`](../../docs/handbook/decisions.md#feature-playbooks-touch-order), when the branch adds a component, API route, hook, or factory
- The hooks table and Biome plugin list in [`.cursor/hooks/README.md`](../../.cursor/hooks/README.md). Human-written code did not run through hooks; check comments, `enforce-component-template` (copy a sibling folder), and handbook Grit plugins under `tools/biome/plugins/`.

Leave a chapter to a step 3 reviewer when only that reviewer's files route to it.

Read each change with `git diff -U20 <merge base> -- <file>`. Open the whole file only when the diff isn't enough.

## 3. Run the linters

Run `pnpm exec biome check <changed files>`. If the branch changes CSS, also run `pnpm lint:css`. Run `pnpm knip` too, and report only unused files and exports that are in changed files or that this branch left unused. Don't pass `--write` or `--fix` to any of them; knip's `--fix` deletes files. Report a handbook plugin error (`plugin` in the output) as a finding under its file, and other failures in their own group. On a small diff, also run `pnpm handbook:check`.

## 4. Check the changed lines

Check each added or changed line against the chapters you read. Look for:

- Every row in non-negotiables.md, and any other rule a chapter states outright.
- Tests: a behavior change or bug fix with no spec change, a new module with no spec, test data built by hand instead of with a factory, and specs that query or mock differently from [`docs/handbook/conventions.md#testing`](../../docs/handbook/conventions.md#testing).
- Patterns that work but don't match how the handbook builds the same thing, like a new helper where a chapter names an existing one, or client fetch where a server getter/parser fits.
- Docs: `src/` behavior or conventions changed but `docs/handbook/` did not.

Report only problems on changed lines. If changed code copies an older pattern from the surrounding file, report it once and say the file already uses it. Don't flag something the handbook doesn't cover as a violation.

## 5. Report

The report is read in a terminal, so use headings and bullets, never tables. Start with `## Fix first` for wrong behavior and missing tests, then a `###` heading per file with the path shortened from the left (`src/…/Navigation.tsx`). One bullet per finding, most serious first:

```markdown
- **`:51`** `className={isOpen ? styles.open : styles.closed}`
  Why: what goes wrong if this stays, in one sentence.
  Rule: [react.md → Components](docs/handbook/react.md#components)
  Fix: `classNames(styles.menu, { [styles.open]: isOpen })`
```

Leave out Fix when there's no single fix. Mark a reviewer's finding with its name, like **`:12`** *(styling-reviewer)*. Keep the why on every finding; when a file has many findings of one kind, group them in one bullet.

End with:

- **Linters:** what Biome, Stylelint, knip, and `handbook:check` reported, or that they passed.
- **Clean files:** changed files with nothing to report, so the reader knows they were checked.
- **Handbook gaps:** code that follows a pattern the handbook doesn't cover or contradicts. Name the chapter and section you'd update and what you'd write, then ask the engineer. Don't edit the handbook.

If there are no findings, say which files you checked and which chapters you checked them against.
