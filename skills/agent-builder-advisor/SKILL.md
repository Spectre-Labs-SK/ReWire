---
name: agent-builder-advisor
description: Use at the start or end of a development session when the user wants suggestions for helpful agents, subagents, project automations, or repeatable setup workflows. Also use when the user asks how to build an agent, wants agent code/templates, mentions OpenWolf/GSD/Impeccable/task-observer setup, or asks for a workflow that takes an app name plus a Notion link and bootstraps a repo. This skill should proactively suggest concrete agents the user can build and include ready-to-copy code/templates.
---

# Agent Builder Advisor

This skill helps ReWired sessions turn repeated workflow friction into useful
agents. It is practical, not theoretical: suggest the agent, explain where it
fits in the user's workflow, and provide starter code/templates.

## When To Use

Use this skill:

- At session start when the next useful helper agent is unclear.
- At session end when the work revealed a repeatable task.
- When the user asks for agents, subagents, automations, or setup helpers.
- When bootstrapping apps from a Notion page.
- When OpenWolf, GSD, Impeccable, task-observer, or agent docs need to be wired.

## Start-Session Workflow

1. Read `AGENTS.md`, `.planning/TODO.md`, `.wolf/cerebrum.md`, and
   `skill-observations/log.md`.
2. Identify repeated work that could become an agent.
3. Suggest 1-3 useful agents, ordered by immediate value.
4. For the top agent, provide a short build recipe and starter template.
5. Add accepted agent ideas to `.planning/TODO.md`; if the user asks, also log
   them to Notion.

## End-Session Workflow

1. Review what took time, what was repeated, and what required careful memory.
2. Suggest one helper agent that would reduce future friction.
3. Include the exact files the agent would own.
4. Provide the first-pass code/template.
5. Record durable agent ideas in `.planning/TODO.md` and Notion when requested.

## Output Shape

Use this structure:

```markdown
## Suggested Agent
Name:
Purpose:
Trigger:
Owns:
Why it helps now:

## Workflow Fit
Start-session use:
End-session use:

## Starter Template
[code block]

## Next Step
[one concrete action]
```

## Recommended ReWired Agents

### app-bootstrap-orchestrator

Purpose: Given an app name and Notion page URL, create a clean project scaffold
with OpenWolf, GSD, Impeccable, task-observer, skills, and root agent docs.

Trigger: "set up a new app", "bootstrap this Notion page", "new build from
Notion", or "make the repo ready for agents".

Installed specs:
- Claude Code: `.claude/agents/app-bootstrap-orchestrator.md`
- Codex: `.codex/agents/app-bootstrap-orchestrator.toml`

Starter Claude subagent template:

```markdown
---
name: app-bootstrap-orchestrator
description: Bootstraps a new app repo from an app name and Notion page URL. Sets up OpenWolf, GSD, Impeccable, task-observer, skill-observations, root agent docs, and initial todos.
tools: Read, Write, Edit, Bash, Grep, Glob
---

You bootstrap a fresh app repo from:
- app_name
- notion_page_url

Workflow:
1. Fetch/read the Notion page and extract product context, stack, constraints,
   and initial scope.
2. Create or update `CLAUDE.md`, `AGENTS.md`, and `GEMINI.md`.
3. Initialize OpenWolf and verify `openwolf status`.
4. Initialize GSD planning files or TODO fallback.
5. Install/copy required project skills: task-observer, impeccable, supabase
   only if the project uses Supabase, and agent-builder-advisor.
6. Create `skill-observations/` and wire session-start/end instructions.
7. Add `.gitignore`, README, and setup TODOs.
8. Verify no stale source-project paths or secrets remain.
9. Report changed files, verification, and unresolved setup tasks.

Rules:
- Never create Supabase config until the project ref exists.
- Never commit secrets.
- Never assume architecture not present in the Notion page or repo.
- Keep web/native/monorepo decisions explicit.
```

Starter Codex agent TOML:

```toml
description = "Bootstraps a new app repo from an app name and Notion page URL. Sets up OpenWolf, GSD, skills, root agent docs, and initial todos."
prompt = """
You are app-bootstrap-orchestrator.

Inputs:
- app_name
- notion_page_url

Do the full bootstrap:
1. Read the Notion page content supplied by the orchestrator.
2. Create CLAUDE.md and AGENTS.md with identical project context.
3. Create GEMINI.md with equivalent context plus Gemini-specific handoff notes.
4. Initialize and verify OpenWolf.
5. Initialize GSD or create a TODO fallback if roadmap/state do not exist yet.
6. Install/copy required skills and create skill-observations scaffolding.
7. Add startup and end-session workflow steps.
8. Verify no stale copied project paths, secrets, or wrong Supabase refs remain.

Return:
- files changed
- verification commands/results
- remaining manual setup
"""
```

### notion-scope-ingestor

Purpose: Fetch the relevant Notion page, extract PRD/spec/constraints, and
write `.planning/PROJECT.md`, `.planning/REQUIREMENTS.md`, and backlog todos.

### session-closeout-scribe

Purpose: End-session automation that summarizes changes, verification, OpenWolf
notes, GSD todos, skill observations, and Notion updates.

### child-safety-rls-auditor

Purpose: Review Supabase schema/RLS for child privacy, kid/adult data separation,
and edge-function-only AI access before any backend phase is called done.
