![CI](https://github.com/wadehammes/next.wadehammes.com/actions/workflows/ci.yml/badge.svg)

# next.wadehammes.com

Personal site: **Next.js** (App Router), **Prismic**, and the **Spirals** home background. TypeScript, pnpm, Biome, Jest.

## Prerequisites

1. Install **Node** and **pnpm** from [`.tool-versions`](.tool-versions) ([mise](https://mise.jdx.dev/) or asdf).
2. `pnpm install`
3. Pull env: `npx vercel env pull .env.local` (or copy from Vercel). See **[docs/handbook/env.md](docs/handbook/env.md)**.
4. `pnpm dev` — dev server on **http://localhost:4431** (see `package.json`).

Before a PR: `pnpm lint:all`, `pnpm test:ci`, and `pnpm build` when you touch routes or types. Full CI and scripts: **[docs/handbook/platform.md](docs/handbook/platform.md)**.

## Handbook

Architecture, conventions, Prismic, Spirals, CI, and more: **[docs/handbook/README.md](docs/handbook/README.md)**.

For agents and LLMs: start with **[docs/handbook/non-negotiables.md](docs/handbook/non-negotiables.md)** and **[docs/handbook/llms.md](docs/handbook/llms.md)**; defaults in **[AGENTS.md](AGENTS.md)**.