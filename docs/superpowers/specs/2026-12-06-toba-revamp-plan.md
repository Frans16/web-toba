# Plan: Kabupaten Toba Portal Revamp (Phased, Per-Page)

## Intent

Personal portfolio project (unrelated to Antikode). Rebuild tobakab.go.id as a
modern, SEO-friendly static site, one page/feature at a time, on a shared
original design system. Beranda ships first; later phases extend the same
system to the rest of the site.

## Phase order

1. **Beranda** (homepage) — scoped and approved. See
   `2026-12-06-beranda-revamp-design.md` and the approved mockup
   (https://claude.ai/artifact/W9KF61zJWHnkx6AdY1j9Wa).
2. **Profil** (daerah profile: sejarah, visi-misi, geografi, demografi).
3. **Perangkat Daerah** (OPD directory/listing).
4. *(further pages — PPID, Publikasi, Berita detail, Hubungi Kami, etc. —
   scoped when their turn comes; not detailed here yet.)*

Each phase follows the same loop before any code is written for it:

1. Capture the real content of that live page (text, links, structure) the
   same way beranda's content was captured.
2. Brainstorm only what's page-specific (layout decisions the design system
   doesn't already answer) — the design system itself is not re-litigated
   per phase.
3. Short design note for that page (reuse the beranda design doc's
   anti-goals/constraints verbatim — they apply to every phase).
4. `superpowers:writing-plans` for the implementation plan, then build.

## Design system: shared across every phase

A single design system (tokens, components, motion) is established once,
documented in `docs/design-system.md`, and reused by every phase instead of
being redesigned per page. See that file for the actual tokens. Summary of
what it governs:

- **Color:** the "tiga bolit" (three stones) Batak red/black/ivory trio as
  the identity palette, plus a full Material 3-style semantic token set
  (primary/secondary/tertiary/error/surface, each with its "on-" and
  "-container" pair) built from that trio so every future screen has a
  correct token to reach for instead of inventing new hex values.
- **Typography:** Plus Jakarta Sans (display/headline/title) + Instrument
  Sans (body/label) + Source Code Pro (mono, for the stats/counters).
- **Motion:** two durations (state-change 150ms, surface-enter 240ms) and
  their easings, plus the count-up stat animation pattern.
- **Ornament:** the ulos triangle-weave ribbon (used as thin section
  dividers) and the gorga curvilinear line pattern (used as a large,
  low-opacity background texture on dark sections only) — never as
  hand-drawn one-offs; both are defined once as reusable SVG patterns.
- **Imagery:** CC-licensed photography only (Wikimedia Commons so far),
  attributed in the footer every time a new photo is added.

## Anti-goals (apply to every phase, not just beranda)

- Never use Antikode's design system.
- Never impersonate the real government site — every page carries the
  independent-redesign disclaimer in its footer.
- No CMS, no backend, no auth, no database, at any phase.

## Left to each phase's own design note

- Page-specific layout and content model.
- Which existing design-system components it reuses vs. the (rare) new
  component it needs — a new component still uses the shared tokens.

## Status

- Beranda: mockup approved, ready to move to `superpowers:writing-plans` and
  actual Astro build on its own branch.
- All other phases: not yet started.
