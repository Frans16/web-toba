# Design Direction

This file is the design *direction* this project is held to: identity,
personality, palette, typography, mood, and the antislop liveliness dials.
It is read by tools and skills that check UI work against a stated
direction (e.g. `antislop`'s R-37). Full design-system detail (exact token
values, component inventory, spacing/radius/motion scale) lives in
`docs/design-system.md` — that file is the source of truth for
implementation; this one is the source of truth for intent.

## What this is

A redesign of the Kabupaten Toba (Toba Regency, Indonesia) government
portal. Public-service software: residents looking up KTP-el, perizinan,
PPID documents, APBD transparency, and local news/video. See `AGENTS.md`
for the project's hard rules (static-only, no CMS/backend, independent
redesign disclaimer, CC-licensed imagery).

## Audience

Residents and visitors of Kabupaten Toba looking for a specific service
or a specific piece of information, not browsers looking to be impressed.
Trust and clarity matter more than spectacle.

## Identity

**"Tiga bolit"** (three stones): the red/black/ivory trio from Batak Toba
textile and architectural tradition (ulos weave colors), used together as
the brand identity rather than any single color in isolation.

- `#8F2620` (red) — primary accent, CTAs, active states
- `#16232C` (near-black/dark navy) — dark surfaces
- `#F7F1E8` (warm ivory) — neutral surface, nav background
- `#B58938` (gold) — sparing tertiary accent only

Ornament (gorga carving motifs, ulos weave patterns) appears as restrained
structural texture: thin dividers, low-opacity background texture, icon
accents. It is never a dedicated "cultural showcase" section — this is a
government portal with identity, not a tourism microsite. Full ornament
rules (what's safe to hand-build vs. what must come from a real reference
image) are in `docs/design-system.md`'s Ornament section — read that
before touching any gorga/ulos asset.

## Typography

Plus Jakarta Sans (display/headline/title) + Instrument Sans (body/label),
Source Code Pro for stat figures only. Full type scale in
`docs/design-system.md`.

## Mood

Calm, trustworthy, structured. A resident should be able to find a
service and leave, not get stopped by the page. Ornament signals place
and identity without demanding attention.

## Anti-goals

- Does not read as a tourism/promotional microsite.
- Does not read as a template-generated AI landing page (hero + 3 cards +
  fake stats + generic FAQ).
- Does not look like it was cloned from a popular product's visual
  language (Linear, Stripe, Notion, etc.) or from Antikode's own design
  system — this project has its own identity, documented here and in
  `docs/design-system.md`.
- Ornament never reads as "cheap" hand-drawn squiggles — see
  `docs/design-system.md`'s hard-won ornament rules before adding any.

## Liveliness dials

- **ENERGY: 1 (calm)** — government service, not a pitch. No gradients,
  glow, or glassmorphism as decoration; the "hello" is quiet.
- **RHYTHM: 2 (consistent with a few breaks)** — mostly a consistent
  light-surface grid rhythm (news, services), deliberately broken by the
  dark video/documentation section as the one visual change of register
  on the page.
- **MOTION: 2 (scroll-reveal, transitions)** — stat counters count up on
  scroll-into-view, hover/state-change transitions on interactive
  elements, no parallax, pinning, or scroll-driven choreography.

## Source of truth

- `docs/design-system.md` — exact tokens, component inventory, spacing,
  ornament construction rules.
- `AGENTS.md` — project hard rules (stack, content sourcing, disclosure).
- `/design-system` route — live showcase of every token and component.
