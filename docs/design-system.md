# Toba Portal Design System

Original design system for this project. Never Antikode's design system —
see `AGENTS.md` for that hard rule. Tokens below are the ones validated in
the approved beranda mockup
(https://claude.ai/artifact/W9KF61zJWHnkx6AdY1j9Wa) and are the source of
truth to port into `tailwind.config` when the Astro project is scaffolded.

## Color

Identity palette: **"tiga bolit"** (three stones), the red/black/ivory trio
from Batak Toba textile and architectural tradition. Used together, never
individually, for anything meant to read as "the brand."

| Token | Hex | Role |
|---|---|---|
| `tiga-bolit-red` | `#8F2620` | primary accent, CTAs, active nav state |
| `tiga-bolit-dark` | `#16232C` | dark surfaces (header ornament base, footer, dark section cards) |
| `tiga-bolit-ivory` | `#F7F1E8` | warm neutral surface, nav background |
| `accent` | `#B58938` | tertiary gold accent, sparing use (labels, small ornament details) |

Full semantic token set (Material 3-style, `light-*` prefix), derived from
the trio above — use these in components instead of the raw trio colors
directly, so contrast and container pairing stay consistent:

- `light-primary` / `light-on-primary` / `light-primary-container` /
  `light-on-primary-container` (red family)
- `light-secondary` / `light-on-secondary` / `light-secondary-container` /
  `light-on-secondary-container` (dark-teal/navy family, `#1A3A4A`)
- `light-tertiary` / `light-on-tertiary` / `light-tertiary-container` /
  `light-on-tertiary-container` (gold family)
- `light-error` / `light-on-error` / `light-error-container` /
  `light-on-error-container`
- `light-background`, `light-surface` through `light-surface-container-highest`
  (an 8-step surface scale, lightest to darkest neutral)
- `light-on-surface`, `light-on-surface-variant`, `light-outline`,
  `light-outline-variant`
- `light-inverse-surface` / `light-inverse-on-surface` / `light-inverse-primary`

A dark-mode mirror (`dark-*`) is left to the builder when/if dark mode is
actually needed — not built yet, no page has required it.

## Typography

| Role | Family | Used for |
|---|---|---|
| `font-display` / `font-headline` / `font-title` | Plus Jakarta Sans (500/600/700) | H1s, section headings, card titles |
| `font-body` / `font-label` | Instrument Sans (400–700) | body copy, labels, nav, buttons |
| `font-mono` | Source Code Pro (600/700) | stat counters only |

Type scale (name → size/line-height/tracking/weight):

- `display-lg`: 44/52, -0.75px, 700 (mobile: 30/38, -0.4px)
- `headline-lg`: 32/40, -0.5px, 700
- `headline-md`: 22/28, -0.25px, 700
- `title-md`: 16/24, 0, 600
- `body-lg`: 16/24, 0, 400
- `body-md`: 14/20, 0, 400
- `label-lg`: 14/20, 0, 600
- `label-sm`: 12/16, 0.2px, 600
- `mono-stat`: 28/34, -0.5px, 700

## Shape

Radius scale: `sm` 4px, default 8px, `md` 12px, `lg` 16px, `full` 9999px.
Cards and tiles use `md`/`DEFAULT`; pills and tags use `full`.

## Spacing

Named spacing tokens on top of Tailwind's default scale: `gutter-xs` 4px
through `gutter-xl` 32px, plus `section` 48px (vertical rhythm between major
sections) and `page-margin` 36–48px (outer page gutter — tuned per
viewport; see beranda's hero/footer feedback history for why this needed
iteration).

## Motion

- Durations: `state-change` 150ms (hovers, active states), `surface-enter`
  240ms (cards/panels entering).
- Easing: `state-change` → `ease-out`; `surface-enter` →
  `cubic-bezier(0.2, 0, 0, 1)`.
- Stat counters: count up from 0 on scroll-into-view
  (`IntersectionObserver`, 25% threshold), ~1.1s, cubic ease-out, formatted
  with thousands separators where the figure needs them. Respects
  `prefers-reduced-motion` (skips straight to the final value).
- Icon/stat-tile hover: small scale + rotate on the icon only, not the whole
  tile — keeps hover feedback readable without the "parallax junk drawer"
  effect flat scale-ups give.

## Ornament (Batak motifs — hard-won rules, don't relitigate these)

- **Never hand-draw** a gorga/ulos approximation in raw SVG paths — every
  attempt at this during beranda's design read as "cheap," "childish," or
  "random squiggly noodles" regardless of path complexity. Either use a
  cropped pixel swatch from a real reference image, or a precise geometric
  SVG pattern explicitly modeled on the real weave structure (the ulos
  ribbon below is the latter — it's low-detail enough to be exact, unlike
  gorga's curvilinear carving).
- **Ulos ribbon divider**: a repeating 20×4px SVG pattern — dark base,
  alternating red/gold triangles — used as a thin horizontal strip between
  sections (header top bar, footer top bar, section dividers). This is the
  one ornament safe to hand-build in SVG because it's a true geometric
  weave motif, not a curvilinear carving.
- **Gorga background texture**: large-scale (140–160px tile), very
  low-opacity (0.06–0.16) curvilinear line pattern, used only as a subtle
  full-bleed background on dark sections (nav header, dark hero, video/doc
  section) — never as a small tiled foreground element. Scale and
  restraint are what keep it reading as texture instead of "cheap
  stitching."
- **Color discipline**: when ornament appears, it always pulls from the
  tiga-bolit trio (never an unrelated color), and the three colors travel
  together rather than appearing individually.
- **Government, not tourism**: ornament stays restrained and structural
  (dividers, background texture, icon accents) — never a dedicated large
  "cultural showcase" section. This reads as a government portal with
  identity, not a tourism microsite.

## Imagery

CC-licensed photography only, no scraping of the live government site's own
photos. Every photo gets a footer attribution line (author, license,
source). Established sources so far (Wikimedia Commons):

- "Danau Toba dari Wisata Sippan" — Herryz, CC BY 4.0
- "Rumah Bolon (the traditional house of Batak Toba)" — Herryz, CC BY-SA 4.0
- "Baju adat batak dari kain ulos" — Ning Gusti, CC0

## Iconography

Material Symbols Outlined (variable font, 100–700 weight range), used at
`title-md`/`headline-md` sizes. Chosen for broad coverage and a neutral
style that doesn't compete with the ornament system.

## Components (planned, not yet built as Astro components)

`Button`, `Tag`/`Pill`, `NavMenu` (with dropdown), `ServiceTile` (icon +
label + arrow), `StatCounter` (icon + count-up number + label),
`NewsCard` (featured + compact variants), `VideoCard` (featured + queue-item
variants), `OrnamentDivider` (ulos ribbon), `OrnamentBackground` (gorga
texture, dark sections only), `Footer`.

Each gets its own entry on the in-repo `/design-system` showcase route once
the Astro project exists (per the beranda design doc) — tokens and every
component shown in isolation.
