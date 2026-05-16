# ReWired Project

Project: ReWired  
Owner: Spectre Labs  
Repo: rewired monorepo  
Phase: 0 - Foundation  
Initialized: 2026-05-16

## Vision

ReWired is a lifelong adaptive platform where kids code, build games, and
broadcast their creations to the adults who love them. The adults play the
games. The adults wake up.

The thesis is direct: human creativity defeats cold AI automation. A child
making something real for a human who loves them is the weapon that breaks the
trance.

## Narrative

An evil character built AI bots to run the world more efficiently. The bots
optimized away play, creativity, and connection. Adults are trapped in the
mines: productive, empty, and unreachable.

Kids are left to rewire the villain's own bots into teachers and allies.
Coding is hacking. Hacking is rescue.

## Core Characters

Main ReWired Bot is the kid tutor: a decommissioned military unit with angular
geometry, a single cyan eye, waveform voice visualization, dents, and
spraypainted ALLY markings. It delivers missions through an Incoming
Communication overlay with glitch, scanlines, waveform, and typewriter text.

ERR is the adult guide: half-corrupted, half-reformed, constantly trying and
consistently failing. ERR reports a 73 percent success rate, teaches adults
badly but earnestly, and gives kids a running joke that also matters in the
story.

## Perpetual AI System

This is not a curriculum with an ending. The system grows with the kid forever:

1. `behaviorService` logs interaction events silently.
2. `adaptiveService` reads `behavior_events` and builds `AdaptiveProfile`.
3. `contentGenerationService` calls a Supabase Edge Function.
4. The Edge Function calls Claude API later; Phase 0 returns mock JSON only.
5. Supabase stores generated levels, learning pathways, and adult insights.
6. The UI notifies asynchronously when new world content is ready.

The AI follows the person, not a syllabus. The same interest model can support
coding now, paleontology later, or piano for a connected adult.

## Product Shape

Chapter 0 is for ages 4-7: pre-code sequencing on Amazon tablets, later phase.
Chapter 1 is for ages 8-12: ReWired, blocks to Python to SQL, now.
Chapter 2 is for ages 13-17: darker, collaborative, future.
Chapter 3 is 17+: their own studio, future.

Build order:

1. Andy and Ev: Chapter 1 kid app.
2. User, D, and Sis: adult experience playing kids' games.
3. The twins: Chapter 0 on Amazon tablets.

## Platform

ReWired kid app targets Android and Expo Web for Chromebook.
ReWired Signal targets Android now, with iOS later alongside Tether.

## Infrastructure Constraints

Use one Supabase free-tier project for both ReWired apps. Tether occupies the
other free-tier project slot, so a third Supabase project is a hard stop until
upgrade.

Phase 0 must respect:

- 500 MB database limit.
- Behavior events need a six-month archive strategy in Phase 1.
- Claude API calls must only happen in Supabase Edge Functions.
- Edge Function work must be batched and efficient.
- EAS Build is reserved for release candidates.
- Local development uses `expo run:android`.

## Stack

- Expo SDK 55.
- React Native.
- TypeScript strict.
- Supabase auth, Postgres, Edge Functions, Storage, RLS.
- Claude API through Edge Functions only.
- Blockly in Phase 1.
- PostHog with hashed kid IDs.
- Zustand where needed.
- Expo Router.
- pnpm workspaces and Turborepo.

## Monorepo

The current repository root is the `rewired` monorepo root:

```text
apps/
  kid/
  signal/
packages/
  db/
  ui/
  config/
pnpm-workspace.yaml
turbo.json
```

## Design System

The visual language is hacker sci-fi terminal: phosphor green on near black,
cyan interaction accents, amber warnings, monospace only, fast glitch
transitions, scanlines, waveform voice, typewriter dialogue, cursor blink, HUD
corner brackets, and "DECRYPTING..." states instead of generic spinners.

Tone: hacker cool, confident, irreverent, and never dark. The kid should feel
like they found the terminal and became dangerous in the best possible way.

## Operating Notes

Night Build sessions must stay on a branch, never push to git, log the work to
Notion, keep moving until the prompt is complete, and end the session if a stop
condition is hit. Tool permissions still follow the local Codex sandbox.
