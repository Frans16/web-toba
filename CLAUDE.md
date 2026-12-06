# CLAUDE.md

See [AGENTS.md](./AGENTS.md) for the project's stack, hard rules, scope,
and design system — that file is the canonical source, kept agent-agnostic
on purpose so it stays accurate for any tool working in this repo.

## Claude Code-specific notes

- This project uses the `superpowers` skill plugin workflow: brainstorm →
  design doc → `superpowers:writing-plans` → build, per phase (see
  `docs/superpowers/specs/2026-12-06-toba-revamp-plan.md`). Don't skip
  straight to scaffolding or code for a new phase without that doc chain
  existing for it first.
- A project skill, `.claude/skills/toba-page-revamp/SKILL.md`, captures the
  repeatable per-phase process so it doesn't need to be re-derived each
  time a new page (Profil, Perangkat Daerah, ...) starts. Use it when
  starting work on any phase after beranda.
- Mockups/visual iteration for a not-yet-built phase happen as Claude
  Artifacts (HTML/Tailwind-CDN, no build step) before any real Astro code
  is written — this is how beranda's design was validated.
