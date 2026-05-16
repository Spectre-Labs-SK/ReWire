# ReWired State

Updated: 2026-05-16  
Branch: `phase0-kid-expo-boot`  
Mode: Phase 0 Session 2 - Kid Expo Router boot

## Current Truth

- ReWire is being initialized as the `rewired` monorepo root.
- Root `CLAUDE.md` and `AGENTS.md` carry the ReWired context block.
- `GEMINI.md` exists as a companion agent guide.
- OpenWolf and GSD were initialized before monorepo creation.
- Android SDK env vars were confirmed set before this GSD run.
- A Notion Night Build log page exists for this setup session.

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

## Next Gate

Android human/device verification for `apps/kid`: connect a device or create an
AVD, run `pnpm --filter kid android`, and confirm the black `REWIRED` screen in
terminal green.

## Do Not Forget

- Do not push to git.
- Keep ReWired Supabase separate from any copied Tether configuration.
- Use one ReWired Supabase project for both ReWired apps.
- Add Supabase setup to GSD todos until the project is linked.
- Do not start Play Store work before COPPA consent UI exists.
- Android visual boot was not confirmed in-session because `adb devices` showed
  no connected devices and the SDK returned no configured AVDs.
