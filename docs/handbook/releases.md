# Releases

Read this when you tag a release or need to know how production deploys relate to `staging`.

## Tagged releases

Tagged releases use the Makefile:

```bash
make release tag=v0.0.2
```

Tags must start with **`v`**. [`.github/workflows/release.yml`](../../.github/workflows/release.yml) handles deployment automation.

## Branching

Default branch is **`staging`**. Open PRs against `staging`; merge when CI passes (including **`pnpm handbook:check`**).

## Production

Hosting and env are on **Vercel** (`wadehammes-com`). After a release workflow completes, verify the production alias. Roll back from the Vercel dashboard or CLI (`vercel rollback`) if needed.

Operational CI steps: [platform.md](platform.md#continuous-integration).