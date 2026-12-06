# AGENTS.md

## What this repo is

A personal portfolio project: a modern, SEO-friendly redesign of the
Kabupaten Toba (Toba Regency, Indonesia) government portal
(tobakab.go.id), built one page/feature at a time. **Not affiliated with
Antikode in any way**, and **not an official government site** — every
page must carry the independent-redesign disclaimer in its footer.

## Hard rules

- **Never use Antikode's design system or brand tokens.** This project has
  its own, documented in `docs/design-system.md`.
- **No CMS, no backend, no auth, no database.** Static site only.
- Reuse the **real content** of the live site (text, structure, links) —
  no lorem-ipsum placeholders. Content is transcribed into typed data
  files, not scraped HTML.
- Imagery is CC-licensed only (no scraping the live site's own photos),
  always attributed in the footer.
- Don't impersonate or read as the official government site anywhere.

## Stack

- **Astro** (latest stable) + **Tailwind CSS**, static output, no server
  runtime.
- Content lives in typed data files under `src/data/*.ts` per page.
- Design system (tokens + components) lives in its own folder
  (`src/design-system/` or `src/components/ui/`), documented on an in-repo
  `/design-system` showcase route.
- SEO: a reusable `<Seo>` component (title/description/canonical/OG/Twitter
  + JSON-LD), `@astrojs/sitemap`, `robots.txt`, descriptive `alt` text,
  one `<h1>` per page with a logical heading tree.

## Scope and rollout

This is a **phased, per-page** revamp, not a one-shot full-site rebuild.
See `docs/superpowers/specs/2026-12-06-toba-revamp-plan.md` for the phase
order (beranda first) and the per-phase process (capture real content →
page-specific brainstorm → design note → plan → build). The design system
itself is established once and reused across every phase — it is not
redesigned per page.

## Design system

Full tokens (color, typography, motion, ornament rules, imagery sourcing)
are in `docs/design-system.md`. Read it before styling anything — it also
documents hard-won lessons (e.g. never hand-draw gorga/ulos motifs in raw
SVG; crop real reference pixels or use precise geometric patterns instead)
that are easy to otherwise relearn the expensive way.

## Where things are

- `docs/superpowers/specs/` — design docs and the phase plan, one file per
  phase plus the overarching roadmap.
- `docs/design-system.md` — the design system itself.
- `src/data/` — typed content per page (once the Astro project exists).
- `src/design-system/` (or `src/components/ui/`) — reusable components.

## Running the project

Not yet scaffolded. Once it is: `npm install`, `npm run dev` for local dev,
`npm run build` for the static output.
