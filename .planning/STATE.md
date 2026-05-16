# ReWired State

Updated: 2026-05-16  
Branch: `nightbuild-rewired-monorepo-phase-0`  
Mode: Night Build, GSD new project auto initialization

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

## Next Gate

Install and verify workspace tooling, then start Phase 0 execution from
roadmap item `0.1 Monorepo Foundation`.

## Do Not Forget

- Do not push to git.
- Keep ReWired Supabase separate from any copied Tether configuration.
- Use one ReWired Supabase project for both ReWired apps.
- Add Supabase setup to GSD todos until the project is linked.
- Do not start Play Store work before COPPA consent UI exists.
