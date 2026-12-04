---
name: component-and-po-specs
description: >-
  Component Jest specs and page objects for this site. Use for
  src/components/**/*.spec.tsx and related factories.
---

# Component and PO specs

Handbook: [conventions.md → Testing](../../docs/handbook/conventions.md#testing), [Page object pattern](../../docs/handbook/conventions.md#page-object-pattern-lightweight), [components.md](../../docs/handbook/components.md).

## Page objects (`*.po.tsx`)

- Extend [`basePageObject.po.ts`](../../src/tests/basePageObject.po.ts); **`testId = "rh<ComponentName>"`** on the component root.
- Mocks and render helpers only — no `screen` queries, no assertions, no `waitFor` in POs.

## Specs

- Import PO when useful; assert with **`screen`** / **`userEvent`** from [`test-utils.tsx`](../../test-utils.tsx).
- Use literal strings in `getByRole` / `getByText` — not PO fields read back into queries.
- Prismic shapes: factories in [`src/tests/factories/`](../../src/tests/factories/) and `parse*.spec.ts` for parsers.

Biome plugins in [`tools/biome/plugins/`](../../tools/biome/plugins/) enforce PO and `userEvent.setup()` rules; messages link to the handbook.