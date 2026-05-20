# ReWired TODO

## Active

- Set up the ReWired Supabase project and link this repo.
- Write migration `001` with full Phase 0 schema.
- Add RLS policies from `.planning/REQUIREMENTS.md`.
- Deploy mock `generate-level` Edge Function.
- Wire real Supabase-backed kid services after the ReWired project exists.
- Start the existing `ReWire_Pixel` AVD or connect a device, then run Android
  visual verification for `apps/kid`.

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
- Installed workspace dependencies with pnpm and verified root `pnpm check`.
- Finished repo-local Phase 0 package setup for the autonomous day build.
- Configured Expo SDK 55 app shells for `apps/kid` and `apps/signal`.
- Added GitHub Actions for monorepo lint and TypeScript checks.
- Converted `packages/ui` token/component inventory into real RN/Web components.
- Added typed local Phase 0 kid service stubs with no Supabase or Claude calls.
- Verified repo-local Phase 0 foundation checks for the day build.
- Smoked the kid Expo Web proof screen at `http://localhost:8091/home`.
