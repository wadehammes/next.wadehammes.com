export const HANDBOOK_BIOME_BUILTIN_RULES = [
  {
    title: "lint/style/noRestrictedImports",
    handbook: "docs/handbook/conventions.md#typescript",
  },
  {
    title: "lint/performance/noBarrelFile",
    handbook: "docs/handbook/conventions.md#typescript",
  },
  {
    title: "lint/performance/noReExportAll",
    handbook: "docs/handbook/conventions.md#typescript",
  },
  {
    title: "lint/suspicious/noLeakedRender",
    handbook: "docs/handbook/conventions.md#react--jsx",
  },
  {
    title: "lint/suspicious/noExplicitAny",
    handbook: "docs/handbook/conventions.md#typescript",
  },
  {
    title: "lint/suspicious/useExpect",
    handbook: "docs/handbook/conventions.md#testing",
  },
  {
    title: "lint/suspicious/noConditionalExpect",
    handbook: "docs/handbook/conventions.md#testing",
  },
  {
    title: "lint/suspicious/noFocusedTests",
    handbook: "docs/handbook/conventions.md#testing",
  },
  {
    title: "lint/suspicious/noSkippedTests",
    handbook: "docs/handbook/conventions.md#testing",
  },
];

export const HANDBOOK_BIOME_ALWAYS_HOOK_RULES = new Set([
  "plugin",
  "lint/style/noEnum",
  "lint/style/noRestrictedImports",
  "lint/performance/noBarrelFile",
  "lint/performance/noReExportAll",
]);

export const isHandbookBiomeHookRule = (title) =>
  HANDBOOK_BIOME_ALWAYS_HOOK_RULES.has(title) ||
  HANDBOOK_BIOME_BUILTIN_RULES.some((rule) => rule.title === title);