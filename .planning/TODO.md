# ReWired TODO

## Active

- Install workspace dependencies with pnpm and verify `pnpm -r typecheck`.
- Finish Phase 0 monorepo package setup.
- Set up the ReWired Supabase project and link this repo.
- Write migration `001` with full Phase 0 schema.
- Add RLS policies from `.planning/REQUIREMENTS.md`.
- Deploy mock `generate-level` Edge Function.
- Configure Expo SDK 55 app shells for `apps/kid` and `apps/signal`.
- Add GitHub Actions for monorepo lint and TypeScript checks.
- Convert `packages/ui` token/component inventory into real RN/Web components.

## Blocked Until Supabase Exists

- Store Claude API key placeholder as Supabase secret.
- Test anonymous kid auth.
- Test adult magic link auth.
- Create adult rescue-code connection row.

## Confirmed Not Needed Right Now

- Android Home todo: not needed. `ANDROID_HOME` and `ANDROID_SDK_ROOT` were
  already set before this run.

## Completed

- Built the `app-bootstrap-orchestrator` Codex subagent at
  `.codex/agents/app-bootstrap-orchestrator.toml` and marked the related skill
  observation as actioned.
