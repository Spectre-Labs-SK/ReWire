created: 2026-05-16
title: Create Phase 0 CI
area: ci
priority: medium
files: .github/workflows/

# Create Phase 0 CI

Source: ReWired Phase 0 requirements.

## Goal

Add GitHub Actions for monorepo lint and TypeScript checks.

## Acceptance Criteria

- Pull requests to `main` run lint and typecheck for workspace packages.
- CI uses pnpm.
- CI does not require secrets.
- Branch protection can later require this check before merge.
