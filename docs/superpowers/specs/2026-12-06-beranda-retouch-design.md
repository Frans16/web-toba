# Design: Beranda Visual Retouch

## Intent & why

The real beranda build (phase 1) shipped functionally correct but reads as
too generic/"slop" in four spots Frans flagged after reviewing it live.
This is a targeted visual retouch of the already-built page, not a new
phase or a redesign of the approved mockup's overall structure.

## Goals

- Hero: remove the 5-tile quick-service dock, keep only the stat strip,
  and restyle the stat strip so it reads as part of the hero surface
  instead of a separate light card floating below it.
- Video section: tidy the queue list's spacing/alignment, and make the
  play button actually do something instead of being dead UI.
- App/service grid: drop the `north_east` arrow icon from every tile, and
  add a thin, legible Batak ornamental accent per tile.

## Non-goals

- Not touching news section, footer, nav, or any other already-approved
  section.
- Not re-litigating the design system's tokens (color/type/motion) — this
  stays within `docs/design-system.md`.

## Anti-goals

- No hand-drawn curvilinear gorga approximation on the tiles (the
  design-system's own documented failure mode — reads as "cheap" at small
  scale). No turning the app grid into a tourism/cultural-showcase section
  — Toba's ornament rule is "restrained and structural."

## Constraints

- `docs/design-system.md` Ornament rules apply unchanged: ornament always
  pulls from the tiga-bolit trio, travels together, and the only
  hand-build-safe motif is the geometric ulos triangle-weave (never
  curvilinear gorga at small/foreground scale).
- Real content only: the video fix uses real YouTube embeds found on the
  live tobakab.go.id video pages, not placeholder players.

## Approaches considered

**Stat strip restyle (hero):** keep the `StatCounter`/data contract from
Task 3/4 unchanged; only change the surrounding container's color tokens
so it sits on the dark hero surface (e.g. `bg-tiga-bolit-dark`/translucent
panel with light-on-primary text) instead of the ivory card. Rejected
alternative: redesigning the stat layout itself — unnecessary, the data
and counter mechanic already work, only the "frame" needs to change.

**App-grid ethnic accent — three options laid out with Frans, he picked
Option A:**
- **A (chosen):** reuse the existing, already-validated ulos-ribbon
  triangle-weave pattern (same SVG pattern as `OrnamentDivider`, just
  reused at tile scale) as a thin accent on one edge/corner of each
  `ServiceTile`.
- B (not chosen): a simplified geometric gorga-inspired corner-cut.
- C (rejected): reuse `OrnamentBackground`'s gorga pattern scaled down —
  violates the documented "never a small tiled foreground/background
  element" rule.

**Video play button — real YouTube embeds, found via live-site lookup:**
Fetched the raw HTML of the four video pages on tobakab.go.id and found:
- "Saksikan dan Sukseskanlah Pagelaran F1H2O 2024, Toba, Balige" (featured)
  → YouTube `Akwylg0dpuU`
- "Ayo Kita Dukung Keketuaan Indonesia di ASEAN 2023" → YouTube `BZNJMG4a-xI`
- "Promosi F1 Powerboat Championship F1H2O 2023 dalam Bahasa Batak" →
  YouTube `T5yGDJ71v-w`
- "Kampanye Pencegahan Korupsi" → no YouTube embed found; the live page
  embeds a Google Drive preview instead. Per Frans's answer ("boleh kalau
  ada embed-nya di YouTube"), this one keeps its thumbnail/no-embed
  behavior rather than embedding a non-YouTube player — clicking it in the
  queue swaps the featured slot to show its info, same as now, but without
  claiming an in-page play.
- Clicking the play button (or a queue item that has a YouTube id) swaps
  the featured slot's `<img>` thumbnail for a lazy-loaded YouTube iframe
  (`youtube.com/embed/<id>`), click-to-load (no autoplay-on-page-load, to
  avoid an unexpected audio/network surprise and to keep the static build
  fast).

## What's left to the builder

- Exact Tailwind classes/spacing for the restyled stat strip and the tidied
  video queue list.
- Exact placement/size of the ulos-ribbon accent on `ServiceTile` (edge vs.
  corner) — kept thin and subordinate to the tile's content per the
  "restrained and structural" rule.
