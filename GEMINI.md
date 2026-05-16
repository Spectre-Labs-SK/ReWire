# ReWired — Gemini Context

Read `AGENTS.md` first. It is the shared source for ReWired product rules,
stack, safety constraints, and workflow expectations.

## Gemini Operating Rules

- Treat `AGENTS.md` and `CLAUDE.md` as equivalent project context.
- Do not build from memory when Notion has a specific project page. Pull or ask
  for the relevant page first.
- Preserve OpenWolf, GSD, task-observer, and skill-observation workflows.
- Keep changes scoped and report verification clearly.
- For frontend work, use the Impeccable/design workflow before calling UI done.

## Start Session

1. Read `AGENTS.md`.
2. Check `.wolf/OPENWOLF.md`, `.wolf/cerebrum.md`, and `skill-observations/log.md`.
3. Check `.planning/TODO.md` and GSD state before choosing implementation work.
4. Suggest helper agents using `skills/agent-builder-advisor` when workflow gaps appear.
5. For new app/repo bootstrap, Notion-to-repo setup, agent-ready setup, or copied
   residue cleanup, use `.claude/agents/app-bootstrap-orchestrator.md` and
   `.codex/agents/app-bootstrap-orchestrator.toml` as the canonical helper-agent
   specs.

## End Session

End with changed files, verification, unresolved GSD todos, OpenWolf notes, and
recommended helper agents. If a reusable setup or automation idea appears,
mirror it to `.planning/TODO.md` and Notion. If it overlaps repo/app bootstrap,
update `.claude/agents/app-bootstrap-orchestrator.md` and
`.codex/agents/app-bootstrap-orchestrator.toml` rather than inventing a parallel
helper.
