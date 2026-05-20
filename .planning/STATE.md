# ReWired State

Updated: 2026-05-20
Branch: `daybuild-rewired-foundation-2026-05-20`
Mode: Phase 0 Day Build - Autonomous Foundation Pass

## Current Truth

- ReWire is initialized as the `rewired` monorepo root.
- Root `CLAUDE.md` and `AGENTS.md` carry the ReWired context block.
- `GEMINI.md` exists as a companion agent guide.
- OpenWolf and GSD were initialized before monorepo creation.
- Android SDK env vars were previously confirmed, but this day build does not depend on Android device verification.
- A Notion Night Build log page exists for this setup session.
- Current implementation work is repo-local only: no Supabase account setup, no device dependency, no release build, and no git push.

## Completed This Session

- Created branch `nightbuild-rewired-monorepo-phase-0`.
- Added pnpm workspace config.
- Added Turborepo config.
- Added shared config package.
- Added db package shell.
- Added ui package shell with ReWired design tokens.
- Added kid app package shell.
- Added Signal app package shell.
- Created GSD project artifacts for `/gsd-new-project --auto`.
- Captured Night Build protocol in `.planning/NIGHT_BUILD_PROTOCOL.md`.
- Created branch `phase0-kid-expo-boot` for the kid Expo boot session.
- Converted `apps/kid` from a package shell into an Expo SDK 55 app shell.
- Added Expo Router file-based routes under `apps/kid/app`.
- Added terminal-green proof-of-life home screen and onboarding stub.
- Added `apps/kid` Expo config, Babel config, and pnpm-aware Metro config.
- Verified `pnpm --filter kid exec expo install --check`, `pnpm typecheck`, and `pnpm lint`.
- Verified `pnpm dev --filter=kid` starts the Expo dev server for `kid`.
- Updated the Notion build log for Session 2.
- Created branch `daybuild-rewired-foundation-2026-05-20` for autonomous-safe Phase 0 work.
- Converted ReWired Signal from a package shell into an Expo Router app shell with placeholder routes.
- Added missing kid placeholder routes for worlds, levels, play, settings, and top-level home.
- Replaced `packages/ui` inventory-only exports with reusable React Native primitives.
- Added typed Phase 0 kid service stubs with local mock/no-op behavior.
- Added GitHub Actions Phase 0 lint/typecheck workflow.
- Verified the day build with `pnpm install --frozen-lockfile`, `pnpm check`,
  kid and Signal `expo install --check`, and a kid Expo Web smoke on
  `http://localhost:8091/home`.
- Fixed generated Expo lint noise by ignoring app-local `.expo` folders.
- Fixed the kid proof screen copy/shared primitives enough for the web smoke to
  render the black `REWIRED` screen with terminal-green content.

## Next Gate

Android human/device verification remains the native gate for `apps/kid`.
`adb` is available and the SDK has an AVD named `ReWire_Pixel`, but no device is
currently attached/running and `emulator` is not on PATH. Start the AVD by full
SDK path or add the SDK emulator directory to PATH, run `pnpm --filter kid
android`, and confirm the black `REWIRED` screen in terminal green.

## Do Not Forget

- Do not push to git.
- Keep ReWired Supabase separate from any copied Tether configuration.
- Use one ReWired Supabase project for both ReWired apps.
- Add Supabase setup to GSD todos until the project is linked.
- Do not start Play Store work before COPPA consent UI exists.
- Android visual boot was not confirmed in-session because `adb devices` showed
  no connected devices. The SDK does contain `ReWire_Pixel`, but it was not
  running and `emulator` is not on PATH.
