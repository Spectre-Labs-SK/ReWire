# Skill Observation Log

Observations captured during task-oriented work. Each entry identifies a
potential skill improvement or new skill opportunity.

**Status key:** OPEN = not yet actioned | ACTIONED = skill updated/created |
DECLINED = user decided not to pursue

---

No observations logged yet for ReWire.

### Observation 1: Bootstrap Agent Pattern

**Status:** ACTIONED
**Date:** 2026-05-16
**Session context:** ReWire startup infrastructure setup.
**Skill:** New skill candidate: app-bootstrap-orchestrator
**Type:** internal
**Phase/Area:** Project bootstrap / session startup

**Issue:** ReWire setup required repeating a multi-step repo bootstrap flow:
copy/fix agent docs, initialize OpenWolf, verify GSD, clean copied skills, add
task-observer scaffolding, check Android environment, and mirror todos to
Notion.

**Suggested improvement:** Build an `app-bootstrap-orchestrator` agent that
takes an app name and Notion page URL, then performs the full repo setup with
verification and Notion/GSD logging.

**Principle:** When a project-start sequence crosses docs, local tools, skills,
and Notion, it should become a first-class setup agent so future builds start
clean instead of inheriting stale project residue.

**Actioned:** Created `.codex/agents/app-bootstrap-orchestrator.toml` as a
project-local Codex subagent template for app/bootstrap setup.

### Observation 2: Android target discovery needs a verifier

**Status:** OPEN
**Date:** 2026-05-17
**Session context:** ReWire Phase 0 Android verification after merging `phase0-kid-expo-boot` to `main`.
**Skill:** New skill candidate: android-target-verifier
**Type:** internal
**Phase/Area:** Mobile verification / environment setup

**Issue:** Android Studio, the SDK, `adb`, and `emulator.exe` were installed,
but Expo still could not run because there was no attached device, no AVD under
`.android/avd`, no SDK command-line tools, and no system images. Android Studio
was also open on `C:\Users\Windows 11 Pro\AndroidStudioProjects\ReWire`, not the
actual monorepo at `Desktop\Spectre_Labs\Feu_Follet\ReWire`.

**Suggested improvement:** Build or document an Android target verifier that
checks current repo path, `adb devices -l`, AVD definitions, SDK command-line
tools, system images, and the CNG no-committed-android-dir guardrail before
attempting `pnpm --filter kid android`.

**Principle:** Mobile verification should distinguish "SDK installed" from
"runnable Android target available" and should confirm the terminal is in the
real repo before diagnosing app code.

### Observation 3: GSD update should verify PATH SDK after installer

**Status:** OPEN
**Date:** 2026-05-20
**Session context:** ReWire global Codex GSD update from 1.38.5 to 1.42.3.
**Skill:** gsd-update
**Type:** internal
**Phase/Area:** Workflow maintenance / Windows installer recovery

**Issue:** The GSD installer updated the Codex runtime successfully but warned
that PATH still resolved a stale global `gsd-sdk` shim. The recommended
`npm install -g get-shit-done-cc@latest` first failed on Windows because
`gsd-sdk.cmd` already existed, and the working recovery was rerunning the
install with `--force`, then verifying `gsd-sdk --version`.

**Suggested improvement:** Add an explicit Windows recovery branch to
`gsd-update`: when the installer reports a stale PATH SDK, run or recommend
`npm install -g get-shit-done-cc@latest --force`, then verify both the runtime
`VERSION` file and `gsd-sdk --version` match the latest release.

**Principle:** Tool updates are only complete when the runtime files and the
executables resolved from PATH agree, especially on Windows where stale command
shims can survive a successful runtime install.

### Observation 4: Expo pnpm Metro config should preserve package-local resolution

**Status:** OPEN
**Date:** 2026-05-20
**Session context:** ReWire autonomous Phase 0 day build with Expo Router web smoke verification.
**Skill:** New skill candidate: expo-pnpm-monorepo-verifier
**Type:** internal
**Phase/Area:** Mobile verification / monorepo tooling

**Issue:** Kid web export repeatedly failed on transitive dependencies from
Expo Router, Expo, and React Navigation while the app typecheck and lint passed.
The failures were caused by the Metro monorepo config forcing
`disableHierarchicalLookup = true`, which prevented Metro from resolving
package-local dependencies inside pnpm's `.pnpm` layout.

**Suggested improvement:** Add a verifier or checklist for Expo pnpm monorepos:
run a web export smoke after adding Expo Router, verify direct app dependencies
with `expo install --check`, and avoid disabling hierarchical lookup unless a
replacement resolver is explicitly configured.

**Principle:** A TypeScript-clean Expo app can still fail at bundle time when
Metro's resolver is over-constrained; monorepo verification must include an
actual bundler smoke, not just lint and typecheck.

### Observation 5: Expo web smoke commands should bypass script arg forwarding

**Status:** OPEN
**Date:** 2026-05-20
**Session context:** ReWire Phase 0 verification gate after the autonomous day build.
**Skill:** New skill candidate: expo-pnpm-monorepo-verifier
**Type:** internal
**Phase/Area:** Mobile verification / Expo web smoke

**Issue:** `pnpm --filter kid web -- --port 8091 --non-interactive` expanded
through the package script as `expo start --web "--" "--port" "8091"
"--non-interactive"`, and Expo SDK 55 rejected `--non-interactive` as an
unknown option. The working verification command was `pnpm --filter kid exec
expo start --web --port 8091 --clear`.

**Suggested improvement:** Add a command-shape note to the Expo pnpm monorepo
verifier: for smoke tests that need explicit Expo CLI flags, prefer
`pnpm --filter <app> exec expo ...` over forwarding flags through a package
script.

**Principle:** Verification commands should exercise the same app while
minimizing shell/package-manager argument forwarding quirks, especially on
Windows.
