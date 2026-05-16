# ReWired Requirements

## Phase 0 Goal

Establish the ReWired foundation: a pnpm/Turborepo monorepo, shared packages,
Expo app shells, Supabase schema plan, auth contracts, navigation stubs,
service scaffolds, and a reusable hacker sci-fi design system.

## Supabase Infrastructure

- Create one Supabase project shared by ReWired kid and ReWired Signal.
- Configure Supabase CLI and link this repo to the project.
- Write migration `001` for the full schema from the project brief.
- Add RLS policies for kid, adult, creation sharing, and rescue reactions.
- Configure anonymous auth for kids.
- Configure magic link auth for adults.
- Store Claude API key as a Supabase secret placeholder.
- Deploy Edge Function `generate-level`.
- `generate-level` returns hardcoded mock JSON in Phase 0.
- Configure PostHog project without sending events yet.

## Monorepo Setup

- Initialize pnpm workspaces and Turborepo.
- Create `packages/config` for shared TypeScript, ESLint, and Prettier config.
- Create `packages/db` for Supabase client and generated/stubbed types.
- Create `packages/ui` for tokens and base components.
- Create `apps/kid` for ReWired Android and Expo Web.
- Create `apps/signal` for ReWired Signal Android.
- Add GitHub Actions for lint and TypeScript checks on pull requests.
- Configure branch protection later: main requires PR and CI.

## Kid Auth

- Silent Supabase anonymous session.
- Random display name from adjective plus animal plus number.
- No PII required.
- Optional email backup stored only as a hash for recovery.
- AsyncStorage session persistence for offline launch.
- Onboarding flow: avatar, name confirm/reroll, optional email, profile row,
  then home stub.

## Signal Auth

- Email magic link only.
- RESCUE CODE entry links adult to kid profile.
- Create `adult_connection` row after valid code.
- AsyncStorage session persistence.
- No password auth.
- No social auth.

## Kid Navigation

Use Expo Router with placeholder screens only:

- `/onboarding`
- `/home`
- `/worlds`
- `/worlds/[id]`
- `/levels/[id]`
- `/play/[id]`
- `/settings`

Tabs: Home, Worlds, Settings.

Add Incoming Communication overlay as a stub component.

## Signal Navigation

Use Expo Router with placeholder screens only:

- `/onboarding`
- `/connect`
- `/home`
- `/creation/[share_token]`
- `/replay/[creation_id]`
- `/progress`
- `/learn`

Add ERR overlay as a stub component.

## Kid Services

Scaffold only in Phase 0:

- `supabaseClient.ts`
- `behaviorService.ts`
- `adaptiveService.ts`
- `contentGenerationService.ts`
- `progressService.ts`
- `streakService.ts`
- `achievementService.ts`
- `worldService.ts`
- `creationService.ts`

## Design System

- Color tokens: primary, background, surface, accent, warning, text, muted.
- Monospace only: JetBrains Mono or Space Mono.
- Typography: four sizes, two weights.
- Spacing: 4 px base grid.
- Components: Button, Card, Text, Avatar, Screen, WaveformBar,
  IncomingTransmission, HUDBracket, GlitchTransition, ERRBot.
- Touch targets at least 44 px.
- Hover states for Expo Web and Chromebook.
- Glitch transition under 200 ms.

## Out Of Scope For Phase 0

- Gameplay, levels, coding challenges.
- Real Blockly integration.
- Real Claude API calls.
- Adaptive loop triggers.
- Real PostHog events.
- ReWired Signal beyond navigation stubs.
- ERR beyond design spec and stub.
- Kid-adult broadcast flow.
- Collaborative builds.
- Chapter 0 Amazon tablet work.
- Chapter 2 or Chapter 3 work.
- RevenueCat.
- Push notifications.
- COPPA consent UI.

## Risks

- Supabase free database limit: add six-month archive in Phase 1.
- EAS Build free minutes: use local Android dev builds until release candidate.
- Expo Web compatibility gaps: document component fallback needs before Phase 1.
- Two auth modes in one Supabase project: distinguish by profile table rows.
- COPPA: do not submit to Play Store before consent flow exists.

## Success Criteria

- Kid app boots on Android emulator.
- Kid app boots on Expo Web in Chrome.
- Kid onboarding creates a profile and persists session.
- Optional email backup stores and retrieves profile data.
- Adult enters RESCUE CODE and creates a connection row.
- Schema tables exist with RLS enforced.
- Edge Function returns valid mock level JSON.
- Monorepo CI runs lint and TypeScript for both apps.
- Design tokens render on device.
- Phosphor green on near black looks right.
