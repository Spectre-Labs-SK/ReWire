# ReWired — Claude Code Context

## Project
Lifelong adaptive coding platform. Two apps:
ReWired (kid, Android + Chromebook) + ReWired Signal (adult, Android).
Expo + Supabase + Claude API + Blockly. Spectre Labs / Feu Follet.
Built from scratch. v1 CodeQuest prototype archived.

## The World
Evil AI bots kidnapped all adults to work in mines. Only kids left.
Kids rewire the villain's bots and turn them into teachers.
Coding = hacking = rescuing. Kids build games. Adults play them.
Human creativity breaks the AI trance. This is the thesis, not just the plot.

## Stack
- Expo SDK 55 + React Native 0.83.6, TypeScript ~5.9.2
- Supabase — single project (kid + adult share one). Free tier.
- Blockly (Google) — block coding, skinned for hacker aesthetic
- Claude API via Supabase Edge Functions ONLY (never client-side)
- PostHog (hashed IDs — NO child PII ever)
- Zustand (state where needed)
- EAS Build / Metro (CNG — no committed android/ or ios/)
- Monorepo: pnpm workspaces + Turborepo

## Critical Rules
1. Claude API key in Supabase secrets ONLY. Never app bundle or .env.
2. All AI generation in Edge Functions (/supabase/functions/). Never client.
3. kid_profiles scoped to user_id via RLS. No exceptions.
4. adult_profiles scoped to auth.uid() via RLS. No exceptions.
5. No analytics identifying individual children. Hashed IDs only.
6. All worlds/levels/challenges in Supabase. Never in TypeScript files.
7. Audio on every text element. Always visible. Never behind a toggle.
   Never labelled "accessibility." Just there. Normalized for everyone.
8. Supabase free tier 500MB: archive behavior_events >6 months to Storage.
9. EAS Build: use expo run:android locally during dev. EAS for releases only.
10. Two Supabase projects max: Tether + ReWired. Do not create a third.

## Product
Persistent world each kid is building. Grows as they code. Never ends.
Kids build creations → broadcast to connected adults via RESCUE CODE →
adults play the creation → adults learn their own basics via ERR →
kids see adult progress → loop closes.
No leaderboards. Personal records only. Kids compete against themselves.
Collaborative worlds (v2): hide the tool, show the output.
Profile A (blocks) and Profile B (Python) contribute to the same build.
Neither sees the other's level or tool. Both see the shared output.

## Chapter System
0: ages 4-7, Amazon tablets, pre-code sequencing (Phase 3 — not now)
1: ages 8-12, Android + Chromebook, blocks → Python → SQL (BUILD THIS)
2: ages 13-17, collaborative, any domain (future)
3: 17+, their studio (future)
Transitions: milestone-detected + kid-triggered. AI asks. Kid decides.

## Characters
MAIN BOT: kid's tutor. Angular, cyan eye, waveform voice. Competent. ALLY.
ERR: adult's guide. Half-rewired, half-broken. Tries constantly. ~73% success.
     90s adults: Clippy. Gen-Z adults: every broken chatbot. Kids: the joke.

## Adaptive Loop (perpetual — never ends)
behaviorService → logs every interaction silently (always on)
adaptiveService → AdaptiveProfile per kid (triggers after 10 sessions)
contentGenerationService → calls Edge Function
Edge Function → Claude API → levels + world content + learning_pathway
Supabase → ai_generated_levels + learning_pathways + adaptive_insights
UI → async notification: "New content ready." NEVER blocks.
→ repeat forever. Interest profiles compound over years.
  Domains expand beyond coding as the kid grows.

## Services — Kid App
- behaviorService.ts — all interactions → behavior_events
- adaptiveService.ts — builds AdaptiveProfile
- contentGenerationService.ts — calls Edge Function
- progressService.ts — kid_progress CRUD
- streakService.ts — streak calculation
- achievementService.ts — achievement unlock logic
- worldService.ts — persistent world state + contributions
- challengeService.ts — daily challenge delivery + personal records
- creationService.ts — creation save, share_token, build_events replay

## Services — Signal App
- adultAuthService.ts — magic link auth
- connectionService.ts — RESCUE CODE linking kid ↔ adult
- receptionService.ts — receives broadcasts, reactions
- errProgressService.ts — ERR teaching progression (stages 0-4)

## Key Tables
kid: user_profiles, kid_profiles, worlds, levels, kid_progress, streaks,
     achievements, behavior_events, interest_profiles, ai_generated_levels,
     learning_pathways, adaptive_insights, persistent_worlds,
     world_contributions, daily_challenges, personal_records, creations
adult: adult_profiles, adult_connections, adult_progress, rescue_reactions
future: subscriptions (RevenueCat webhook sync — free for now, table exists)

## Screen Flow — Kid App
Onboarding → RandomName → OptionalEmail → Home (world view)
→ DailyChallenge (3-min) → PlayLevel (Blockly skinned)
→ World grows → Creation saved → Broadcast? → Settings / Connections

## Screen Flow — Signal App
Onboarding → MagicLink → EnterRescueCode → Home
→ Receive broadcast → Play creation → React back
→ ERR teaches → Adult progression (stages 0-4)

## v1 Scope — Phase 0
Monorepo init (pnpm + Turborepo). Supabase schema + RLS + Edge Function scaffold.
Anonymous auth (kids) + magic link auth (adults). Random name generator.
Navigation skeleton (all screens stub). Design system (hacker terminal theme).
Base components: Button, Card, Text, Avatar, WaveformBar,
IncomingTransmission, HUDBracket, GlitchTransition. All services stubbed.

## Do NOT
- No Claude API from client. Edge Functions only.
- No leaderboards. No child comparisons. Personal records only.
- No "accessibility mode." Audio is always on for everyone.
- No collaborative worlds in v1 (that is v2).
- No RevenueCat in v1 (free now — subscriptions table exists for later).
- No levels/worlds/challenges in TypeScript. SQL migrations only.
- No new Supabase projects (Tether + ReWired = 2 max).
- No committed android/ or ios/ dirs (CNG).
- Do not build the coding environment from scratch. Use Blockly.
- Do not add npm packages without checking Expo SDK coverage first.

## AI Agents
CLAUDE.md → Claude Code reads this. AGENTS.md → Codex (OpenAI) reads this.
Same content in both files. Both used interchangeably.
Alongside: GSD, OpenWolf, One Skill to Rule Them All, Skill Observatory.

## Local Workflow
Start every task-oriented session by checking OpenWolf, GSD state, task-observer,
and `skill-observations/log.md`. Use `skills/agent-builder-advisor` at session
start when the next useful helper agent is unclear. If the session is about
bootstrapping a new app/repo from a Notion page, making a repo agent-ready, or
cleaning copied setup residue, route that work through
`.codex/agents/app-bootstrap-orchestrator.toml` for Codex and
`.claude/agents/app-bootstrap-orchestrator.md` for Claude Code.

End every substantive session by summarizing changes, verification, unresolved
GSD todos, OpenWolf/session observations, and any recommended helper agents.
If a reusable project-setup or workflow automation idea appears, mirror it into
`.planning/TODO.md` and Notion. If the idea is a repo/app bootstrap workflow,
check whether `.codex/agents/app-bootstrap-orchestrator.toml` should be updated
and mirror changes to `.claude/agents/app-bootstrap-orchestrator.md` instead of
creating a duplicate helper.

## Notion Workstation
https://www.notion.so/35d4144fa9cc81d58c7fc57a024b6ab9

## Feu Follet Studio
https://www.notion.so/35d4144fa9cc818ca675f04420bccb22
