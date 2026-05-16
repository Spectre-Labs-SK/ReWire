created: 2026-05-16
title: Finish ReWired monorepo tooling
area: tooling
priority: high
files: package.json pnpm-workspace.yaml turbo.json pnpm-lock.yaml

# Finish ReWired monorepo tooling

Source: `/gsd-new-project --auto` Phase 0 bootstrap.

## Goal

Install and verify the pnpm/Turborepo workspace so `apps/kid`, `apps/signal`,
`packages/db`, `packages/ui`, and `packages/config` can lint and typecheck from
the repo root.

## Acceptance Criteria

- `pnpm install` completes and produces a pnpm lockfile.
- `pnpm -r --if-present typecheck` completes.
- `pnpm -r --if-present lint` completes or has documented follow-up fixes.
- The old npm lockfile is removed or explicitly retained with rationale.
- Root `pnpm check` is usable for local verification.
