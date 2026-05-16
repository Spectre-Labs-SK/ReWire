# Cerebrum

> OpenWolf's learning memory. Updated automatically as the AI learns from interactions.
> Do not edit manually unless correcting an error.
> Last updated: —

## User Preferences

<!-- How the user likes things done. Code style, tools, patterns, communication. -->

## Key Learnings

<!-- Project-specific conventions discovered during development. -->
- ReWire start/end session docs now explicitly route app/repo bootstrap and setup-residue work to `.claude/agents/app-bootstrap-orchestrator.md` for Claude and `.codex/agents/app-bootstrap-orchestrator.toml` for Codex.
- Project-local Claude helper agents live in `.claude/agents/*.md` with YAML frontmatter plus Markdown instructions.
- Project-local Codex helper agents live in `.codex/agents/*.toml` and use a `description` plus `developer_instructions` format.
- ReWire `apps/kid` package is named `kid` so the required root command `pnpm dev --filter=kid` resolves in Turbo.
- Expo SDK 55 reports `expo-router` bundled as `~55.0.14`; use SDK-aligned router package versions rather than the old npm major `3.x` label.
- `apps/kid/metro.config.js` must remain CommonJS for Expo/Metro and sets `watchFolders` to the monorepo root, root/project `nodeModulesPaths`, and `disableHierarchicalLookup: true` for pnpm.
- Android SDK is installed at `%ANDROID_HOME%`, but this session had no connected `adb` devices and no configured AVDs from `emulator.exe -list-avds`.

## Do-Not-Repeat

<!-- Mistakes made and corrected. Each entry prevents the same mistake recurring. -->
<!-- Format: [YYYY-MM-DD] Description of what went wrong and what to do instead. -->
- [2026-05-16] On Windows, use `pnpm.cmd` with `Start-Process`; launching `pnpm` directly can fail with "not a valid Win32 application."

## Decision Log

<!-- Significant technical decisions with rationale. Why X was chosen over Y. -->
- 2026-05-16: Mirrored `app-bootstrap-orchestrator` into `.claude/agents/app-bootstrap-orchestrator.md` so Claude Code can use it, and updated session guidance to reference both Claude and Codex specs.
- 2026-05-16: Added `app-bootstrap-orchestrator` to ReWire start/end session guidance in AGENTS.md, CLAUDE.md, GEMINI.md, and `/start-day`.
- 2026-05-16: Accepted the `app-bootstrap-orchestrator` helper-agent idea and implemented it as `.codex/agents/app-bootstrap-orchestrator.toml`.
- 2026-05-16: For Phase 0 Session 2, `apps/kid` uses Expo SDK 55 with `expo-dev-client` and Expo Router file routes only; Supabase, analytics, real screens, and Signal remain out of scope.
