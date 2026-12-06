# Beranda Build (Astro Scaffold + Design System + Real Page) Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Scaffold the Astro + Tailwind project for the Kabupaten Toba portal revamp, port the approved design system into Tailwind config and reusable components with a `/design-system` showcase route, and build the real `/` (beranda) page with real content transcribed from the live site, matching the approved mockup (https://claude.ai/artifact/W9KF61zJWHnkx6AdY1j9Wa).

**Architecture:** Static Astro site (`output: 'static'`), Tailwind CSS v3 via `@astrojs/tailwind` (its JS-object config format matches the already-validated mockup config 1:1, avoiding a v3→v4 token-syntax rewrite). Content lives in typed `src/data/*.ts` files, consumed by Astro components in `src/design-system/`, composed into `src/pages/index.astro`. No test runner exists in this project (static-only, no CMS/backend/DB per AGENTS.md); "tests" in this plan are `npm run build` (TypeScript + Astro compile checks shape/syntax errors) plus explicit manual verification checklists for anything build-success can't catch (visual match, copy accuracy, a11y, data correctness).

**Tech Stack:** Astro (latest stable), `@astrojs/tailwind` + Tailwind CSS v3, `@astrojs/sitemap`, TypeScript (strict), Material Symbols Outlined (Google Fonts), Plus Jakarta Sans + Instrument Sans + Source Code Pro (Google Fonts).

**Spec:**
- `AGENTS.md`
- `docs/design-system.md`
- `docs/superpowers/specs/2026-12-06-beranda-revamp-design.md`
- `docs/superpowers/specs/2026-12-06-toba-revamp-plan.md`
- Approved mockup: https://claude.ai/artifact/W9KF61zJWHnkx6AdY1j9Wa
- Live-content inventory captured 2026-12-06 from https://tobakab.go.id/beranda (reproduced inline in task 6, since it isn't a file in the repo)

## Global Constraints

- Never use Antikode's design system or brand tokens (`AGENTS.md`).
- No CMS, no backend, no auth, no database — static output only (`AGENTS.md`).
- Real content only, transcribed into typed data files — no lorem-ipsum (`AGENTS.md`).
- Imagery is CC-licensed only, always attributed in the footer (`AGENTS.md`).
- Footer disclaimer, verbatim, on every page: *"Proyek redesign independen untuk portofolio pribadi, bukan situs resmi Pemerintah Kabupaten Toba."* (design doc, hard requirement).
- Known live-site data-quality bugs are fixed, not reproduced: the stats strip must show a sourced figure or an explicit "data ilustratif" label, never a bare "0"; dead `#` social links, the stray "tes sub page" nav entry, and the malformed Lapor URL are dropped (design doc).
- Scope is the single `/beranda` (→ `/`) page only; other nav sections render for visual completeness only, no functional subpages built this phase (design doc).
- Color/typography/motion/ornament tokens come only from `docs/design-system.md` — no new color, font, or motion pattern invented per-page (`toba-page-revamp` skill red flags).
- Gorga motifs are never hand-drawn as curvilinear SVG approximations; only the documented cropped-pixel-swatch or precise geometric-pattern approach is used (`docs/design-system.md` Ornament section).
- SEO defaults required: reusable `<Seo>` component (title/description/canonical/OG/Twitter + JSON-LD), `@astrojs/sitemap`, `robots.txt`, descriptive `alt` text on every image, one `<h1>` per page with a logical heading tree (`AGENTS.md`).
- Stat-counter motion respects `prefers-reduced-motion` (skips straight to final value) (`docs/design-system.md` Motion section).

## Review Focus

- A stats-strip figure renders as a bare `0` (the exact live-site bug the spec requires fixing) — pinned in Task 3.
- `prefers-reduced-motion: reduce` is set and the stat counters still animate instead of jumping straight to the final value — pinned in Task 4.
- A CC-licensed photo is used without its attribution line appearing in the footer — pinned in Task 2.
- The footer disclaimer text is missing, abbreviated, or paraphrased instead of verbatim — pinned in Task 7.
- An `<img>` on the page has no `alt` text, or the page has more than one `<h1>` — pinned in Task 8.

---

## File Structure

```
web-toba/
├── astro.config.mjs
├── tailwind.config.mjs
├── tsconfig.json
├── package.json
├── public/
│   ├── robots.txt
│   └── images/
│       ├── hero-lake-toba.jpg
│       ├── rumah-bolon.jpg
│       └── ulos-ceremony.jpg
├── src/
│   ├── components/
│   │   └── Seo.astro
│   ├── design-system/
│   │   ├── Button.astro
│   │   ├── Badge.astro
│   │   ├── ServiceTile.astro
│   │   ├── NewsCard.astro
│   │   ├── VideoCard.astro
│   │   ├── StatCounter.astro
│   │   ├── OrnamentDivider.astro
│   │   ├── OrnamentBackground.astro
│   │   └── Footer.astro
│   ├── data/
│   │   ├── nav.ts
│   │   ├── hero.ts
│   │   ├── stats.ts
│   │   ├── news.ts
│   │   ├── videos.ts
│   │   ├── apps.ts
│   │   └── footer.ts
│   ├── layouts/
│   │   └── BaseLayout.astro
│   ├── pages/
│   │   ├── index.astro
│   │   └── design-system.astro
│   └── styles/
│       └── global.css
```

---

### Task 1: Scaffold the Astro + Tailwind project

**Files:**
- Create: `package.json`
- Create: `astro.config.mjs`
- Create: `tsconfig.json`
- Create: `tailwind.config.mjs` (skeleton only — full tokens land in Task 2)
- Create: `src/styles/global.css`
- Create: `src/layouts/BaseLayout.astro`
- Create: `src/pages/index.astro` (placeholder `<h1>Beranda</h1>` only)
- Create: `public/robots.txt` (placeholder, real sitemap line added in Task 8)

**Interfaces:**
- Produces: `BaseLayout.astro` accepts a single required prop `title: string` and renders `<html lang="id">`, imports `src/styles/global.css`, and renders a `<slot />` in `<body>`. Every later page wraps its content in `<BaseLayout>`.

- [ ] **Step 1: Initialize the Astro project**

Run: `npm create astro@latest . -- --template minimal --typescript strict --no-install --no-git` (or equivalent latest-stable non-interactive scaffold), then `npm install`.

- [ ] **Step 2: Add Tailwind integration**

Run: `npx astro add tailwind -y` (installs `@astrojs/tailwind`, `tailwindcss`, wires `astro.config.mjs`, generates `tailwind.config.mjs`).

- [ ] **Step 3: Write `src/layouts/BaseLayout.astro`** per the Produces interface above.

- [ ] **Step 4: Write placeholder `src/pages/index.astro`** using `BaseLayout` with `title="Beranda"`.

- [ ] **Step 5: Write placeholder `public/robots.txt`**

```
User-agent: *
Allow: /
```

- [ ] **Step 6: Run the build to verify the scaffold compiles**

Run: `npm run build`
Expected: exits 0, `dist/index.html` exists and contains `<h1>Beranda</h1>`.

- [ ] **Step 7: Commit**

```bash
git add package.json package-lock.json astro.config.mjs tsconfig.json tailwind.config.mjs src/styles/global.css src/layouts/BaseLayout.astro src/pages/index.astro public/robots.txt
git commit -m "chore: scaffold Astro + Tailwind project"
```

---

### Task 2: Port design tokens into Tailwind config + global styles + CC imagery

**Files:**
- Modify: `tailwind.config.mjs`
- Modify: `src/styles/global.css`
- Create: `public/images/hero-lake-toba.jpg`, `public/images/rumah-bolon.jpg`, `public/images/ulos-ceremony.jpg`

**Interfaces:**
- Consumes: nothing new.
- Produces: every Tailwind token name documented in `docs/design-system.md` becomes a usable utility class (e.g. `bg-tiga-bolit-red`, `text-light-primary`, `rounded-md`, `gap-section`, `duration-surface-enter`, `text-display-lg`, `font-display`). Later tasks reference these exact class names — do not rename any.

- [ ] **Step 1: Extend `tailwind.config.mjs` `theme.extend`** with, copied verbatim from the mockup's validated Tailwind config block (read via the `mcp__claude-artifacts__read_artifact` tool on https://claude.ai/artifact/W9KF61zJWHnkx6AdY1j9Wa, or from `docs/design-system.md`): `colors` (the full `tiga-bolit-*`, `accent`, and `light-*` Material-3-style set), `borderRadius` (`sm`/DEFAULT/`md`/`lg`/`full`), `spacing` (`gutter-xs` through `gutter-xl`, `section`, `page-margin`), `fontFamily` (`display`/`headline`/`title`/`body`/`label`/`mono`), `fontSize` (the full named scale: `display-lg`, `display-lg-mobile`, `headline-lg`, `headline-md`, `title-md`, `body-lg`, `body-md`, `label-lg`, `label-sm`, `mono-stat`, each with the documented line-height/letter-spacing/weight), `transitionDuration` (`state-change` 150ms, `surface-enter` 240ms), `transitionTimingFunction` (`state-change` ease-out, `surface-enter` cubic-bezier(0.2,0,0,1)).

- [ ] **Step 2: Add Google Fonts + Material Symbols to `src/styles/global.css`**

Add `@import` lines for Plus Jakarta Sans (500/600/700), Instrument Sans (400–700), Source Code Pro (600/700), and Material Symbols Outlined (variable, 100–700, `FILL@0..1`), plus the `.material-symbols-outlined` display/sizing rule from the mockup (`display: inline-block; width: 1em; height: 1em; ...`) after the `@tailwind` directives.

- [ ] **Step 3: Download and save the three CC-licensed source photos** into `public/images/`, keeping their mockup filenames: "Danau Toba dari Wisata Sippan" (Herryz, CC BY 4.0) → `hero-lake-toba.jpg`; "Rumah Bolon" (Herryz, CC BY-SA 4.0) → `rumah-bolon.jpg`; "Baju adat batak dari kain ulos" (Ning Gusti, CC0) → `ulos-ceremony.jpg`. Source from Wikimedia Commons (search the exact titles above). These three filenames are the contract Task 6/7 reference.

- [ ] **Step 4: Run the build to verify no Tailwind config errors**

Run: `npm run build`
Expected: exits 0, no Tailwind/PostCSS errors in output.

- [ ] **Step 5: Manual check — confirm every photo file is non-empty and license-traceable**

Run: `ls -la public/images/` and confirm all three files exist and are >0 bytes; keep the photographer/license/source triple for each (written into `src/data/footer.ts` in Task 6, rendered in Task 7) — this is what Review Focus item 3 is checking.

- [ ] **Step 6: Commit**

```bash
git add tailwind.config.mjs src/styles/global.css public/images
git commit -m "feat: port design tokens into tailwind config, add CC imagery"
```

---

### Task 3: Source real stats-strip figures

**Files:**
- Create: `src/data/stats.ts`

**Interfaces:**
- Produces:
```ts
export interface StatFigure {
  label: string;       // e.g. "Luas Wilayah"
  value: string;       // formatted display value, e.g. "2.021" or "Data ilustratif"
  unit?: string;       // e.g. "km²"
  icon: string;        // Material Symbols icon name, e.g. "map"
  isIllustrative: boolean; // true if no reliable public source was found
  source?: string;     // citation, e.g. "BPS Kabupaten Toba, 2024"
}
export const stats: StatFigure[]; // exactly 4 entries: Luas Wilayah, Penduduk, ASN/Pegawai, Kecamatan (with desa/kelurahan count folded into its label per the mockup, e.g. "231 Desa & 13 Kel.")
```

- [ ] **Step 1: Research real public figures for Kabupaten Toba** — area (km²), population, ASN/pegawai count, number of kecamatan, number of desa/kelurahan, founding year — via web search of official/BPS sources (e.g. "Kabupaten Toba BPS luas wilayah", "Kabupaten Toba jumlah penduduk BPS", "Kabupaten Toba jumlah kecamatan desa kelurahan", "Kabupaten Toba ASN jumlah pegawai"). Record each figure found with its source name/year, or mark `isIllustrative: true` with no fabricated source if nothing reliable turns up within reasonable search effort.

- [ ] **Step 2: Write `src/data/stats.ts`** exporting `StatFigure`, `stats` per the Produces interface, using the researched values (never a bare `"0"`; an unsourced figure gets `value: "Data ilustratif"` and `isIllustrative: true` instead of a fabricated number).

- [ ] **Step 3: Run the build to verify the data file type-checks**

Run: `npm run build`
Expected: exits 0 (TypeScript compiles `stats.ts` against its own exported interface).

- [ ] **Step 4: Manual check — confirm no entry is a bare zero or an invented number**

Read back `src/data/stats.ts` and confirm: every `value` is either a researched, sourced figure or the literal string `"Data ilustratif"` with `isIllustrative: true` — this is what Review Focus item 1 is checking.

- [ ] **Step 5: Commit**

```bash
git add src/data/stats.ts
git commit -m "feat: source real Kabupaten Toba stats figures"
```

---

### Task 4: Build design-system components

**Files:**
- Create: `src/design-system/Button.astro`
- Create: `src/design-system/Badge.astro`
- Create: `src/design-system/ServiceTile.astro`
- Create: `src/design-system/NewsCard.astro`
- Create: `src/design-system/VideoCard.astro`
- Create: `src/design-system/StatCounter.astro`
- Create: `src/design-system/OrnamentDivider.astro`
- Create: `src/design-system/OrnamentBackground.astro`
- Create: `src/design-system/Footer.astro`

**Interfaces:**
- Consumes: Tailwind token classes from Task 2 (e.g. `bg-light-primary`, `text-label-lg`, `rounded-full`); `StatFigure` type from Task 3 for `StatCounter`.
- Produces (exact props every later task uses):
```ts
// Button.astro
interface Props { href: string; variant?: 'primary' | 'secondary'; }
// Badge.astro
interface Props { label: string; tone?: 'primary' | 'secondary' | 'tertiary'; }
// ServiceTile.astro
interface Props { href: string; icon: string; title: string; description: string; }
// NewsCard.astro
interface Props { href: string; image: string; imageAlt: string; category: string; date: string; title: string; excerpt?: string; source?: string; featured?: boolean; }
// VideoCard.astro
interface Props { title: string; meta: string; duration: string; thumbnail: string; thumbnailAlt: string; featured?: boolean; }
// StatCounter.astro
interface Props { stat: StatFigure; } // from src/data/stats.ts
// OrnamentDivider.astro
interface Props { tone?: 'ivory' | 'ivory-on-dark'; } // selects the ulos ribbon colorway
// OrnamentBackground.astro
interface Props { opacity?: number; } // default per docs/design-system.md (0.06–0.16)
// Footer.astro
interface Props { address: string; quickLinks: { label: string; href: string }[]; attributions: { title: string; author: string; license: string }[]; copyright: string; }
// disclaimer text is NOT a prop — it's hardcoded inside Footer.astro as the exact verbatim
// string from Global Constraints, so it can never drift or be omitted by a caller.
```

- [ ] **Step 1: Write `Button.astro`** per its Props — `primary` renders `bg-light-primary text-light-on-primary` pill, `secondary` renders `bg-light-secondary text-light-on-secondary` pill, both `rounded-full font-label text-label-lg duration-state-change`.

- [ ] **Step 2: Write `Badge.astro`** per its Props — `rounded-sm` (or `full` for pill tags per mockup usage) uppercase `label-sm` chip, color driven by `tone` mapping to the matching `-container`/`on-...-container` token pair.

- [ ] **Step 3: Write `ServiceTile.astro`** matching the mockup's app-grid tile markup (icon top-left, `north_east`/`arrow_forward` icon top-right or inline, title, description, hover background per `docs/design-system.md` state-change duration).

- [ ] **Step 4: Write `NewsCard.astro`** with a `featured` variant (large image + larger headline, matches mockup's lead article) and default/compact variant (grid card), both using `Badge` for category.

- [ ] **Step 5: Write `VideoCard.astro`** with a `featured` variant (large thumbnail + play button overlay + duration chip) and default/queue variant (small thumbnail row item), matching the mockup's video section markup including the `data-video-*` attributes the swap script in Task 7 reads.

- [ ] **Step 6: Write `StatCounter.astro`** rendering `stat.icon`, `stat.label`, and either the animated `data-target`/`data-format` counter span (when `!stat.isIllustrative`) or the literal "Data ilustratif" label (when `stat.isIllustrative`), per `docs/design-system.md` Motion section (count up ~1.1s, cubic ease-out, thousands separator via `data-format="dot"`, and must check `prefers-reduced-motion` before animating — the actual count-up script lives once in `src/pages/index.astro`'s client script per the mockup pattern, `StatCounter` only emits the markup/data attributes it reads).

- [ ] **Step 7: Write `OrnamentDivider.astro`** — the repeating 20×4px ulos-ribbon SVG pattern from `docs/design-system.md` (dark base, alternating red/gold triangles), parameterized only by `tone` for which tone sits as the "light" triangle color (ivory vs gold), per the mockup's three divider instances.

- [ ] **Step 8: Write `OrnamentBackground.astro`** — the large-scale (140–160px tile) low-opacity (0.06–0.16) gorga curvilinear SVG pattern from `docs/design-system.md`, as an absolutely-positioned `aria-hidden` background layer, for use only on dark sections per the Ornament rules.

- [ ] **Step 9: Write `Footer.astro`** per its Props, including: the address block (`address`), the quick-link column (`quickLinks`), the copyright line (`copyright`), the CC-imagery attribution line (built from `attributions`), and the hard-required disclaimer pill with the exact verbatim text from Global Constraints hardcoded inside the component (not a prop) — this is the single place that text lives, so every page that renders `Footer` automatically satisfies that constraint.

- [ ] **Step 10: Run the build to verify every component compiles standalone**

Run: `npm run build`
Expected: exits 0 (no page references them yet, but `astro check`/build still type-checks `.astro` files with no prop errors since none are used — if the build doesn't catch unused-file errors, run `npx astro check` instead and expect 0 errors).

- [ ] **Step 11: Commit**

```bash
git add src/design-system
git commit -m "feat: build design-system components"
```

---

### Task 5: Build the `/design-system` showcase route

**Files:**
- Create: `src/pages/design-system.astro`

**Interfaces:**
- Consumes: every component from Task 4, with representative sample props for each (including one `StatCounter` fed an illustrative stat and one fed a sourced stat, to show both states).

- [ ] **Step 1: Write `src/pages/design-system.astro`** inside `BaseLayout` with `title="Design System"`, rendering: a color-token swatch grid (every `tiga-bolit-*`/`accent`/`light-*` token as a labeled square), a type-scale sample list (one line per named `fontSize` token, labeled with its name), then one live instance of every Task-4 component in isolation with a short caption.

- [ ] **Step 2: Run the build to verify the route compiles**

Run: `npm run build`
Expected: exits 0, `dist/design-system/index.html` exists.

- [ ] **Step 3: Manual check — run the dev server and visually confirm every component renders without errors**

Run: `npm run dev`, open `/design-system`, confirm no console errors and every swatch/component is visible.

- [ ] **Step 4: Commit**

```bash
git add src/pages/design-system.astro
git commit -m "feat: add /design-system showcase route"
```

---

### Task 6: Transcribe real content into typed data files

**Files:**
- Create: `src/data/nav.ts`
- Create: `src/data/hero.ts`
- Create: `src/data/news.ts`
- Create: `src/data/videos.ts`
- Create: `src/data/apps.ts`
- Create: `src/data/footer.ts`

**Interfaces:**
- Produces:
```ts
// nav.ts
export interface NavItem { label: string; href: string; }
export const navItems: NavItem[]; // in-page anchor links, matching the approved mockup exactly: Beranda(#), Profil(#profil), Perangkat Daerah(#aplikasi), PPID(#layanan), Publikasi(#dokumentasi), Berita(#berita), Hubungi Kami(#kontak)

// hero.ts
export const hero: { eyebrow: string; headline: string; description: string; searchPlaceholder: string; popularLabel: string; popularLinks: { label: string; href: string }[]; quickServices: { href: string; icon: string; title: string; description: string }[] };

// news.ts
export interface NewsItem { href: string; image: string; imageAlt: string; category: string; date: string; title: string; excerpt: string; source?: string; }
export const featuredNews: NewsItem; // "Ratusan Peserta Ramaikan Tour De Toba", 5 Des 2026
export const newsGrid: NewsItem[]; // 3 items

// videos.ts
export interface VideoItem { title: string; meta: string; duration: string; thumbnail: string; thumbnailAlt: string; }
export const featuredVideo: VideoItem;
export const videoQueue: VideoItem[]; // 3-4 items

// apps.ts
export interface AppTile { href: string; icon: string; title: string; description: string; }
export const appTiles: AppTile[]; // 8 items, real tobakab.go.id app URLs only, broken/malformed/mislabeled live-site entries excluded

// footer.ts
export const footerData: { address: string; quickLinks: { label: string; href: string }[]; attributions: { title: string; author: string; license: string }[]; copyright: string; disclaimer: string };
```

- [ ] **Step 1: Write `src/data/nav.ts`** — exactly the 7 in-page anchor links the approved mockup uses (verbatim hrefs: `#`, `#profil`, `#aplikasi`, `#layanan`, `#dokumentasi`, `#berita`, `#kontak`).

- [ ] **Step 2: Write `src/data/hero.ts`** — real headline/description copy from the approved mockup ("Satu Pintu Layanan Publik & Informasi Daerah", etc.) and the 5 quick-service dock entries (Dukcapil Daring, Perizinan OSS, Transparansi APBD, PPID & Informasi, Pengaduan Warga) with their mockup icons/descriptions, since the live site's hero text wasn't recoverable from the fetch (client-rendered slider) and the mockup is the approved source of truth for hero copy per the design doc's Status section.

- [ ] **Step 3: Write `src/data/news.ts`** — real headlines/dates/categories from the live-site fetch: featured = "Ratusan Peserta Ramaikan Tour De Toba" (Daerah, 5 Des 2026); grid = "BMKG Sampaikan 5 Kesimpulan Terkait Getaran di Bonatua Lunasi" (Daerah, 5 Des 2026), "Bupati Toba Hadiri Penyambutan Kapolres Toba yang Baru dengan Prosesi Adat dan Pedang Pora" (Pemerintahan, 3 Des 2026), "Perkuat Tertib Administrasi, TP PKK Toba Gelar Pelatihan SIM PKK" (Daerah, 5 Des 2026) — real `href`s point to the live `tobakab.go.id/daerah/...` / `/pemerintah/...` URLs captured in the fetch report (out-of-scope detail pages, linked externally per the design doc's scope note), images reuse the three files from Task 2 with accurate `imageAlt` text per image content (not the article topic, since these are stock CC photos standing in for real event photos — `alt` describes what the photo actually shows).

- [ ] **Step 4: Write `src/data/videos.ts`** — real titles/dates from the fetch: featured = "Saksikan dan Sukseskanlah Pagelaran F1H2O 2024, Toba, Balige" (Feb 13, 2024), queue = "Kampanye Pencegahan Korupsi" (Apr 22, 2024), "Ayo Kita Dukung Keketuaan Indonesia di ASEAN 2023" (Jan 25, 2023), "Promosi F1 Powerboat Championship F1H2O 2023 dalam Bahasa Batak" (Jan 11, 2023).

- [ ] **Step 5: Write `src/data/apps.ts`** — exactly 8 tiles with corrected, real, non-broken URLs: Aplikasi PKK (https://pkk.tobakab.go.id), E-Keuangan (https://ekeuangan.tobakab.go.id), LPSE (https://lpse.tobakab.go.id), JDIH (https://jdih.tobakab.go.id), OPD (use the real absolute path, not the live site's broken relative `pages/pd`), PRP2 (https://prp2.tobakab.go.id), E-Planning (https://eperencanaan.tobakab.go.id), DEKRANASDA (https://dekranasda.tobakab.go.id) — descriptions transcribed verbatim from the fetch report, with the live site's "Pengawai"-style typos corrected.

- [ ] **Step 6: Write `src/data/footer.ts`** — matching the `footerData` shape above: real address ("Jl. Sutomo Pagar Batu No. 1, Balige, Kabupaten Toba Samosir, Sumatera Utara" — no invented postal code, since none was confirmed in the fetch), quick links (in-page anchors, matching `nav.ts`), the 3 CC attributions from Task 2 Step 3, and a current-year copyright line. (The `disclaimer` field is included in the `footerData` type for documentation/reference, but `Footer.astro` does not consume it — per Task 4 Step 9, the disclaimer is hardcoded in the component itself.)

- [ ] **Step 7: Run the build to verify every data file type-checks**

Run: `npm run build`
Expected: exits 0.

- [ ] **Step 8: Manual check — diff each data file's values against the live-fetch report and the mockup**

Re-read the fetch report and the mockup HTML side-by-side with each new data file; confirm no placeholder/lorem-ipsum text slipped in and no live-site typo or broken link was carried over silently (the ones intentionally dropped/fixed are listed above; anything else should match verbatim).

- [ ] **Step 9: Commit**

```bash
git add src/data
git commit -m "feat: transcribe real beranda content into typed data files"
```

---

### Task 7: Build the real beranda page

**Files:**
- Modify: `src/pages/index.astro`

**Interfaces:**
- Consumes: all data from Task 6, all components from Task 4.

- [ ] **Step 1: Replace the placeholder `index.astro`** with the full page inside `BaseLayout`, composing, in order, matching the approved mockup's section order: (1) header/nav bar with ulos-ribbon top strip and `OrnamentBackground`, using `navItems` from `nav.ts`; (2) hero section (dark surface, `hero-lake-toba.jpg` background, gradient overlay, search form, `hero.popularLinks` pills) directly followed by the 5-tile quick-service dock (`ServiceTile` × 5 from `hero.quickServices`) and the 4-column stat strip (`StatCounter` × 4 from `stats.ts`), separated by `OrnamentDivider`; (3) news section (`NewsCard featured` + `NewsCard` × 3 grid from `news.ts`); (4) video section (dark surface, `OrnamentBackground`, `VideoCard featured` + `VideoCard` × 3 queue from `videos.ts`); (5) app-tiles section (`ServiceTile`-style grid, 8 items from `apps.ts`); (6) `Footer` from `footer.ts`. One `<h1>` only (the hero headline).

- [ ] **Step 2: Add the stat-counter count-up script** as an inline `<script>` at the bottom of `index.astro`, ported from the mockup's vanilla-JS `IntersectionObserver` + `requestAnimationFrame` pattern, gated on `!window.matchMedia('(prefers-reduced-motion: reduce)').matches`, animating only `.counter-value[data-target]` elements that are not illustrative.

- [ ] **Step 3: Add the video-queue click-to-swap script**, ported from the mockup's `.video-queue-item` click handler that swaps the featured video's title/meta/duration text and the `border-light-primary`/`bg-light-secondary/55` active classes.

- [ ] **Step 4: Run the build**

Run: `npm run build`
Expected: exits 0, `dist/index.html` contains exactly one `<h1>` and every `<img>` has a non-empty `alt` attribute (grep-check: `grep -c '<h1' dist/index.html` → `1`; `grep -o '<img[^>]*>' dist/index.html` → manually confirm each has `alt="..."`).

- [ ] **Step 5: Manual check — run the dev server and visually compare section-by-section against the mockup**

Run: `npm run dev`, open `/`, compare each section's layout/spacing/color against the mockup HTML read in this session; confirm the stat counters animate on scroll-into-view and respect `prefers-reduced-motion` (toggle it in devtools), and the video-queue click swap works.

- [ ] **Step 6: Commit**

```bash
git add src/pages/index.astro
git commit -m "feat: build real beranda page with real content"
```

---

### Task 8: SEO wiring + sitemap + robots.txt

**Files:**
- Create: `src/components/Seo.astro`
- Modify: `src/layouts/BaseLayout.astro`
- Modify: `astro.config.mjs`
- Modify: `public/robots.txt`

**Interfaces:**
- Produces:
```ts
// Seo.astro
interface Props { title: string; description: string; canonicalPath: string; ogImage?: string; }
```
`BaseLayout.astro`'s `Props` gain `description: string` (required) alongside the existing `title`, and it renders `<Seo>` in `<head>`.

- [ ] **Step 1: Write `src/components/Seo.astro`** per its Props, rendering: `<title>`, meta description, `<link rel="canonical">` (built from `Astro.site` + `canonicalPath`), Open Graph tags (`og:title`, `og:description`, `og:image`, `og:type=website`), Twitter Card tags (`summary_large_image`), and a `GovernmentOrganization` JSON-LD `<script type="application/ld+json">` block (name, url, address from `footerData.address`).

- [ ] **Step 2: Update `BaseLayout.astro`** to accept `description` and render `<Seo>`; update `index.astro` and `design-system.astro` to pass a real `description` each.

- [ ] **Step 3: Set `site` in `astro.config.mjs`** to the project's eventual deploy URL (use a placeholder like `https://toba-revamp.example` if not yet known — flagged for Frans to replace before deploy) and add the `@astrojs/sitemap` integration.

Run: `npx astro add sitemap -y`

- [ ] **Step 4: Update `public/robots.txt`** to reference the real sitemap path:

```
User-agent: *
Allow: /
Sitemap: https://toba-revamp.example/sitemap-index.xml
```

- [ ] **Step 5: Run the build to verify SEO output**

Run: `npm run build`
Expected: exits 0; `dist/sitemap-index.xml` exists; `dist/index.html` `<head>` contains a `<title>`, a `meta[name=description]`, a `link[rel=canonical]`, `og:*` tags, and one `script[type="application/ld+json"]`.

- [ ] **Step 6: Commit**

```bash
git add src/components/Seo.astro src/layouts/BaseLayout.astro astro.config.mjs public/robots.txt src/pages/index.astro src/pages/design-system.astro
git commit -m "feat: wire SEO component, sitemap, and robots.txt"
```

---

### Task 9: Final verification pass

**Files:** none (verification only).

- [ ] **Step 1: Full build**

Run: `npm run build`
Expected: exits 0, no warnings about missing alt text or broken internal links.

- [ ] **Step 2: Run through the AGENTS.md / design-doc compliance checklist manually**, confirming each: (a) footer disclaimer text present verbatim; (b) all 3 CC photo attributions present in the footer with correct author/license; (c) no Antikode color/font/token names anywhere in `tailwind.config.mjs` or components; (d) no stat shows a bare `0`; (e) no dead `#` social links anywhere on the page; (f) no "tes sub page" nav entry; (g) the Lapor malformed URL is not present anywhere; (h) exactly one `<h1>` on `/`; (i) every `<img>` has descriptive `alt` text.

- [ ] **Step 3: Record the result**

If every item passes, this phase is done per the `toba-page-revamp` skill's "before marking the phase done" checklist. If any item fails, fix it in the owning task's files and re-run Steps 1–2 before considering the phase complete.
