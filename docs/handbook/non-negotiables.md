# Non-negotiables

The rules every change follows, on one page. Most are enforced by Biome, Stylelint, or [`.cursor/hooks/`](../../.cursor/hooks/README.md). Read this before your first change; check your work before you open a PR. Each row links to the page that explains the rule.

These apply to code you add or rewrite. Older code that breaks one can stay until you make real changes to that file.

## Building

| Always | Never | Page |
| ------ | ----- | ---- |
| `export const Foo = (props: FooProps) => {}` with explicit props | `function` declarations, `React.FC`, or `any` | [conventions.md](conventions.md#typescript) |
| Imports from `src/…` (co-located `./` only for CSS modules) | Relative `../` under `src/`, or new `index.ts` barrels | [conventions.md](conventions.md#typescript) |
| Ternary for conditional JSX (`? : null`) | `condition && <Component />` when falsy values could render | [conventions.md](conventions.md#react--jsx) |
| `classNames(styles.a, { [styles.b]: isOpen })` | Template-literal class concatenation | [conventions.md](conventions.md#react--jsx) |
| Copy a sibling component folder for new UI | Hand-rolled folders that ignore existing layout/export patterns | [components.md](components.md) |
| CSS modules with nested range `@media`, flex `gap` for spacing | `margin-top` for layout spacing, top-level `@media`, `@custom-media` | [conventions.md](conventions.md#css-and-styling) |
| `data-testid="rh<ComponentName>"` on the component root when tested | Assertions that read PO fields back into `getBy*` queries | [conventions.md](conventions.md#testing) |
| `userEvent.setup()` in specs before `user.click` / `user.type` | `fireEvent` or bare `userEvent.click` without `setup()` | [conventions.md](conventions.md#write-the-test-first) |
| `pnpm lint:css` when you change `.css` (CI runs it on every PR) | Skipping Stylelint because Biome passed on TS/JS | [platform.md](platform.md#continuous-integration) |

## Data and Prismic

| Always | Never | Page |
| ------ | ----- | ---- |
| Server getters and parsers in `src/prismic/`; UI uses **parsed** shapes | `getSingle` or raw documents inside components | [prismic.md](prismic.md) |
| Regenerate types with `pnpm types:prismic` after model changes | Hand-edits to `src/prismic/types/prismic.generated.ts` | [prismic.md](prismic.md#generated-types) |
| `'use cache'` + `cacheTag` for published CMS data; `revalidateTag` via webhook | Ad-hoc client fetch for first-paint page content | [patterns.md](patterns.md#server-components-and-data-loading) |
| `await searchParams` / `params` in a child under `<Suspense>` when Cache Components need it | Spreading page `props` into async RSC without awaiting request APIs | [patterns.md](patterns.md#async-searchparams--params-cache-components) |

## Tests

| Always | Never | Page |
| ------ | ----- | ---- |
| Factories in `src/tests/factories/` with Faker for unfixed fields | Inline CMS-shaped objects or factories next to components | [conventions.md](conventions.md#test-data-and-factories) |
| Page objects for setup/mocks only; literals in spec assertions | `screen` queries inside POs; `getByRole(..., { name: po.label })` | [conventions.md](conventions.md#page-object-pattern-lightweight) |
| `screen` / `userEvent` from [`test-utils.tsx`](../../test-utils.tsx) | Query-hook or Prismic client mocks when a parser/unit test suffices | [conventions.md](conventions.md#mocking-modules) |
| Spec updates in the same PR as behavior or parser changes | Shipping fixes without touching the relevant `*.spec.ts` | [conventions.md](conventions.md#write-the-test-first) |
| Literal strings in `getByRole` / `getByText` assertions | `getByRole("button", { name: po.label })` reading PO fields back | [conventions.md](conventions.md#page-object-pattern-lightweight) |

## Docs and shipping

| Always | Never | Page |
| ------ | ----- | ---- |
| Update matching `docs/handbook/*.md` when behavior or conventions change | Merging `src/` changes vs `origin/staging` without handbook updates (CI fails `handbook:check`) | [agent-workflow.md](agent-workflow.md) |
| Third-party scripts via root [layout.tsx](../../src/app/layout.tsx) + CSP updates | New tags without `next.config.ts` `script-src` / `connect-src` review | [integrations.md](integrations.md) |