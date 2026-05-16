# ReWired

ReWired is a Spectre Labs monorepo for the kid coding app and the adult Signal
companion app.

## Workspace

```text
apps/
  kid/      ReWired kid app, Android and Expo Web
  signal/   ReWired Signal adult app, Android
packages/
  config/   Shared TypeScript, ESLint, and Prettier config
  db/       Supabase client and schema types
  ui/       Design tokens and shared UI primitives
```

## Commands

```powershell
pnpm install
pnpm check
pnpm -r --if-present typecheck
pnpm -r --if-present lint
```

## Current Phase

Phase 0 is foundation work: monorepo, Supabase schema/RLS, Expo app shells,
auth scaffolds, navigation stubs, service contracts, and the hacker sci-fi
design system.

Planning lives in `.planning/`.
