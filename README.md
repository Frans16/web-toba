# web-toba

A personal portfolio project: a modern, SEO-friendly redesign of the
Kabupaten Toba (Toba Regency, Indonesia) government portal
(tobakab.go.id), built one page/feature at a time.

**Not affiliated with Antikode in any way, and not an official
government site.** This is an independent redesign for portfolio
purposes only; see the live site's footer disclaimer.

## Stack

- [Astro](https://astro.build) (static output) + [Tailwind CSS v4](https://tailwindcss.com)
- Typed content in `src/data/*.ts`, no CMS, no backend, no database
- Original design system (never Antikode's), documented in
  [`docs/design-system.md`](docs/design-system.md)

## Getting started

```bash
npm install
npm run dev     # local dev server
npm run build   # static output to dist/
```

The design system itself (tokens + components) is also browsable live at
`/design-system` once the dev server is running.

## Project docs

- [`AGENTS.md`](AGENTS.md) — stack, hard rules, scope, and the canonical
  design-system pointer (agent-agnostic, read this first)
- [`DESIGN.md`](DESIGN.md) — design direction: identity, mood, liveliness
  dials
- [`docs/design-system.md`](docs/design-system.md) — full design system:
  tokens, components, ornament rules, imagery sourcing
- [`docs/superpowers/specs/`](docs/superpowers/specs/) and
  [`docs/superpowers/plans/`](docs/superpowers/plans/) — per-phase design
  docs and implementation plans

## Scope

This is a phased, per-page revamp, not a one-shot full-site rebuild.
Beranda (homepage) is the first phase; see
`docs/superpowers/specs/2026-12-06-toba-revamp-plan.md` for the phase
order.
