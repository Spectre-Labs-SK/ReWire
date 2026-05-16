created: 2026-05-16
title: Set up Supabase for ReWire
area: backend
priority: high
files: .codex/config.toml supabase/

Set up Supabase for ReWire before enabling Supabase MCP/config.

- Create or choose the ReWire Supabase project.
- Add project-local config only after the ReWire project ref exists.
- Keep secrets out of git; use local env/platform secret storage.
- Install/link the Supabase CLI during this task, not during generic monorepo
  bootstrap. The root workspace currently omits `supabase` from devDependencies
  because the ReWired project is not linked yet and the CLI package requires a
  native install approval step.
