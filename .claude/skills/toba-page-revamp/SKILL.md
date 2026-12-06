---
name: toba-page-revamp
description: Use when starting work on a new page/feature of the Kabupaten Toba portal revamp (after beranda) — Profil, Perangkat Daerah, PPID, Publikasi, Berita detail, Hubungi Kami, or any other page listed in docs/superpowers/specs/2026-12-06-toba-revamp-plan.md. Keeps every phase on the same process and the same design system instead of re-deciding both per page.
---

# Toba page revamp (per-phase workflow)

This project revamps tobakab.go.id one page at a time, on a single shared
design system (`docs/design-system.md`). Follow this for every phase after
beranda — it exists so the process and the design system don't drift or
get re-litigated per page.

## Before anything else

Read, in this order:

1. `AGENTS.md` — hard rules (no Antikode design system, no CMS/backend,
   real content only, CC-licensed imagery, disclaimer footer).
2. `docs/design-system.md` — the tokens and components this phase must
   reuse. A new component is fine; a new color, font, or motion pattern is
   not — that's a design-system change, which needs its own conversation,
   not a per-page decision.
3. `docs/superpowers/specs/2026-12-06-toba-revamp-plan.md` — confirms this
   page's place in the phase order and the anti-goals that apply to every
   phase.

## The process for this phase

1. **Capture real content.** Fetch the live page on tobakab.go.id this
   phase covers. Record its actual text, structure, and links the same way
   beranda's content was captured — never lorem-ipsum.
2. **Brainstorm only what's page-specific.** Use `superpowers:brainstorming`,
   but scope it to layout/content decisions the design system doesn't
   already answer. Don't reopen color, type, motion, or ornament choices —
   those are settled.
3. **Short design note**, not a full design doc — reuse the beranda design
   doc's goals/non-goals/anti-goals verbatim, add only what's specific to
   this page (its content model, any page-specific layout call).
4. **`superpowers:writing-plans`** for the implementation plan, then build
   against it.
5. Before marking the phase done: verify imagery is CC-licensed and
   attributed, the footer disclaimer is present, and no new Antikode-style
   token snuck in anywhere.

## Red flags

| Thought | Reality |
|---|---|
| "This page needs its own color accent" | It doesn't — reach for the existing semantic tokens first. |
| "I'll just hand-draw a quick gorga/ulos motif for this page" | Don't — see `docs/design-system.md`'s Ornament section for why this always fails and what to do instead. |
| "Skip the content capture, I know roughly what's on that page" | Capture it for real — "roughly" is how placeholder content sneaks into a real-content project. |
