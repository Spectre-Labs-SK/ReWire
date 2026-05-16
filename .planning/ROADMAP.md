# ReWired Roadmap

## Current Milestone: Phase 0 - Foundation

Phase 0 creates the substrate the actual product can stand on: monorepo,
shared packages, Expo shells, database schema, auth scaffolds, navigation
stubs, service contracts, and design system primitives.

### 0.1 Monorepo Foundation

Status: started

- Create pnpm workspace root.
- Add Turborepo task graph.
- Add `packages/config` for shared TS, ESLint, and Prettier config.
- Add `packages/db` for Supabase client and schema type stubs.
- Add `packages/ui` for ReWired tokens and component inventory.
- Add `apps/kid` and `apps/signal` package shells.
- Add GitHub Actions for lint and TypeScript checks.

### 0.2 Supabase Foundation

Status: pending

- Create or link the single ReWired Supabase project.
- Remove any copied Tether Supabase config before linking.
- Write migration `001` with all Phase 0 tables.
- Add RLS policies for kid, adult, generated content, sharing, and reactions.
- Configure anonymous auth for kids.
- Configure magic link auth for adults.
- Add Claude API key placeholder as a Supabase secret.
- Deploy mock `generate-level` Edge Function.

### 0.3 Kid App Foundation

Status: pending

- Install Expo SDK 55 app dependencies.
- Configure Expo Router.
- Add silent anonymous auth startup.
- Add random name generator.
- Add avatar/name/email onboarding flow.
- Add home/worlds/settings tabs.
- Add placeholder world, level, play, and settings screens.
- Add Incoming Communication overlay stub.
- Add service stubs for behavior, adaptive profile, content generation,
  progress, streaks, achievements, worlds, and creations.

### 0.4 Signal App Foundation

Status: pending

- Install Expo SDK 55 app dependencies.
- Configure Android-only app target.
- Add magic link auth flow.
- Add RESCUE CODE connection screen.
- Add placeholder home, creation, replay, progress, and learn screens.
- Add ERR overlay stub.

### 0.5 Design System Foundation

Status: pending

- Convert token stubs into platform-rendered components.
- Implement Button variants.
- Implement Card with HUD brackets.
- Implement Text variants.
- Implement Avatar display.
- Implement Screen safe-area wrapper.
- Implement WaveformBar.
- Implement IncomingTransmission.
- Implement GlitchTransition under 200 ms.
- Implement ERRBot stub.
- Verify touch targets and Expo Web hover behavior.

### 0.6 CI And Verification

Status: pending

- Add GitHub Actions for lint and typecheck.
- Run monorepo lint.
- Run monorepo TypeScript checks.
- Boot kid app on Android emulator.
- Boot kid app on Expo Web.
- Verify design tokens render.
- Document Expo Web gaps before Phase 1.

## Phase 1 - First Real Loop

Phase 1 turns scaffolds into the first kid/adult loop: kid creates something,
adult receives it, ERR begins teaching, and the system starts recording
behavior in a way that can compound.

Outcomes:

- Real onboarding.
- Real Supabase profile persistence.
- First basic creation flow.
- Adult connection and reaction loop.
- Behavior events and archive strategy.
- First adaptive generation call with Claude through Supabase Edge Functions.
- COPPA consent flow before any store submission.

## Phase 2 - World Growth

Phase 2 expands adaptive content, creation replay, adult learning, and world
state. The system should begin to feel like a living place, not a course.

## Phase 3 - Chapter 0

Phase 3 introduces the ages 4-7 Boot Up experience on Amazon tablets with
pre-code sequencing and a gentler interface.

## Future Chapters

Chapter 2 supports teens with darker UI, collaboration, and any-domain learning.
Chapter 3 becomes the user's own studio instead of a bounded app.
