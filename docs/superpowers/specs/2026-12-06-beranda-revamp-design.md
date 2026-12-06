# Design: Tobakab Beranda Revamp (Personal Portfolio)

## Intent & why

Personal portfolio project (unrelated to Antikode, no client involved). Rebuild
the homepage ("beranda") of the official Kabupaten Toba government portal
(https://tobakab.go.id/beranda) as a modern, SEO-optimized static page, using
the real content from the live page but with an original design system. This
demonstrates a redesign skill: take a dated, document-heavy government portal
and turn it into something clean, fast, and search-engine friendly.

## Scope

**In scope:** the single `/beranda` (homepage) page only — hero, nav menu
(rendered, links may point to out-of-scope pages), news/video highlight
sections, service/app tiles, stats strip, footer. Rebuilt with real content
gathered from the live site (see Content below).

**Out of scope:** Profil, Perangkat Daerah, PPID, Publikasi, Berita detail
pages, Hubungi Kami page, and all document/PDF listings. These remain only as
nav labels for visual completeness; their links are not functional pages in
this project.

## Goals

- Modern visual design with an original design system (tokens + reusable
  components), inspired by Toba/Batak visual identity, **not** Antikode's
  design system.
- Strong SEO defaults: semantic HTML, full meta tags (title, description,
  canonical, Open Graph, Twitter Card), `GovernmentOrganization` JSON-LD,
  `sitemap.xml`, `robots.txt`, clean heading hierarchy, fast Core Web Vitals.
- Reuse the real content already published on the live beranda (news
  headlines, video titles, service tiles, footer links, address) rather than
  lorem-ipsum placeholders.
- Project scaffolding includes `AGENTS.md` and `CLAUDE.md` documenting stack,
  structure, and conventions for future sessions.

## Non-goals

- No CMS, no backend, no auth, no database.
- No attempt to replicate every nav section/document archive of the real
  site — homepage only.
- Not a pixel clone of the old design — the brief is to modernize it.

## Anti-goals / constraints

- Never use Antikode's brand system/design tokens for this.
- Must not read as an official or impersonated government site. The footer
  will carry a visible disclaimer: *"Proyek redesign independen untuk
  portofolio pribadi, bukan situs resmi Pemerintah Kabupaten Toba."* This is
  a hard requirement, not optional polish, since the source is a real public
  institution.
- Known data quality issues on the live page are **fixed**, not reproduced:
  the "Fakta Seputar Toba" stat strip currently shows all zeros (unfilled
  placeholders) — these must either show a sourced figure or an explicit
  "data ilustratif" label, never a fake "0". Dead social links (`#`), the
  stray "tes sub page" nav entry, and the malformed Lapor URL are dropped.

## Approaches considered

| Approach | Trade-off |
|---|---|
| **Astro + Tailwind** (chosen) | Ships ~zero JS by default, best-in-class static SEO output, simplest fit for a content-heavy single page. |
| Next.js (static export) | More widely recognized framework, but heavier default JS payload and manual SEO/sitemap wiring for no real benefit here. |
| Vite + React SPA | Rejected — client-rendered only, directly conflicts with the SEO-friendly goal. |

Decided with Frans in conversation: **Astro + Tailwind**.

## Content source

Full real-content inventory of the live `/beranda` page (nav tree, hero copy,
video list, news lists — Berita Terkini/Pemerintahan/Daerah/Populer, service
tiles with URLs and descriptions, stats strip, footer columns, social links)
was captured via a live fetch on 2026-12-06 and is the source of truth for
seeding this rebuild. It is reproduced in the handoff conversation and will be
transcribed into typed data files (not scraped HTML) during implementation.

## Decided design

- **Stack:** Astro (latest stable) + Tailwind CSS, static output, no server
  runtime.
- **Content model:** single-page scope doesn't need Astro Content
  Collections; homepage sections (news items, video items, service tiles,
  footer links) live in typed data files under `src/data/*.ts`, sourced from
  the real inventory above.
- **Design system:** lives in its own folder (`src/design-system/` or
  `src/components/ui/`), tokens ported from `docs/design-system.md` into
  Tailwind config, documented on an in-repo `/design-system` showcase route
  (nice portfolio artifact, shows tokens + every component in isolation).
  Components: Button, Card, Badge/Tag, NavMenu (with dropdown), ServiceTile,
  NewsCard, VideoCard, StatCounter, OrnamentDivider, OrnamentBackground,
  Footer.
- **SEO:** reusable `<Seo>` component (title/description/canonical/OG/Twitter
  + JSON-LD), `@astrojs/sitemap` integration, static `robots.txt` pointing to
  the real sitemap, descriptive `alt` text on every image, one `<h1>` per
  page with a logical heading tree.
- **Imagery:** no scraping of the live site's copyrighted photos; CC-licensed
  photography (Wikimedia Commons so far), attributed in the footer every
  time. See `docs/design-system.md`'s Imagery section for the sources
  already cleared.
- **AGENTS.md / CLAUDE.md:** created at repo root, documenting the stack,
  folder structure, design-system conventions, the "never use Antikode's
  design system" rule, and how to run/build the project.

## Status

Mockup approved: https://claude.ai/artifact/W9KF61zJWHnkx6AdY1j9Wa. Its final
design system (the "tiga bolit" red/black/ivory palette, Plus Jakarta Sans +
Instrument Sans, Material Symbols icons, ulos ribbon + gorga background
ornament) is documented in `docs/design-system.md` and is now the shared
system for every later phase too — see
`docs/superpowers/specs/2026-12-06-toba-revamp-plan.md`. Next step: build
this page for real as its own branch, starting with
`superpowers:writing-plans`.

## Left to the builder

- Icon library wiring for Material Symbols in Astro (web font vs. an Astro
  icon component wrapper).
- Specific stat-strip figures sourced publicly for Toba Regency (area,
  population, founding year, employee/kecamatan/desa counts) vs. an
  "illustrative" label where a reliable public figure isn't available —
  the mockup's figures are placeholders pending a real source check.
- Exact component prop APIs.
