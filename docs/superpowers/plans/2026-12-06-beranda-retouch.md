# Beranda Visual Retouch Implementation Plan

> **For agentic workers:** Small retouch to an already-shipped page; executed inline in the same session, verified by build + browser check per task (no separate test runner exists in this project).

**Goal:** Fix four visual/quality issues on the already-built beranda page: hero dock removal + stat-strip restyle to blend with the hero, a tidied + functional video queue with real YouTube embeds, and an arrow-free app grid with a thin ulos-ribbon accent per tile.

**Architecture:** Three independent edits to existing files (`src/pages/index.astro`, `src/design-system/StatCounter.astro`, `src/design-system/VideoCard.astro`, `src/design-system/ServiceTile.astro`, `src/data/videos.ts`) — no new components, no new data shape beyond two new optional/required fields on `VideoItem`.

**Spec:** `docs/superpowers/specs/2026-12-06-beranda-retouch-design.md`

## Global Constraints

- Ornament rules from `docs/design-system.md` apply unchanged: only the geometric ulos-ribbon motif is hand-built; no curvilinear gorga at tile scale.
- Real content only: YouTube ids and fallback source URLs must be the real ones found on tobakab.go.id, not placeholders.
- Every class added must be a literal string (no `${var}`-interpolated Tailwind class), per the Tailwind v4 scanner bug found and ledgered during the original build.

## Review Focus

- Clicking a queue item while a YouTube embed is playing must reset the media area back to a thumbnail, not stack an iframe behind/over another.
- The play button for the one video with no YouTube id (Kampanye Pencegahan Korupsi) must not be dead UI — it opens the real source page instead.
- `prefers-reduced-motion` handling for the stat counters (added in the original build) must still work after the stat-strip container markup changes.

---

### Task 1: Hero — remove quick-service dock, restyle stat strip into the hero surface

**Files:**
- Modify: `src/pages/index.astro` (hero section only)
- Modify: `src/design-system/StatCounter.astro`

**Interfaces:**
- `StatCounter.astro` Props gain `tone?: 'light' | 'dark'` (default `'light'`, so the `/design-system` showcase usage is unaffected).

- [ ] Remove the `hero.quickServices` grid block (the `<ServiceTile>` loop and its wrapping `grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 ...` div) from the hero section in `index.astro`. Drop the now-unused `ServiceTile` import only if nothing else in the file uses it (the app-grid section still does — keep the import).
- [ ] Replace the stat-strip wrapper: remove the outer `bg-light-surface-bright ... rounded-md ... shadow-sm` card and the `-mt-12` overlap div. In its place, directly inside the `<section id="layanan">` (after the image/gradient block), render `<OrnamentDivider tone="ivory-on-dark" />` then a `grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-light-secondary/30 py-8` div containing `{stats.map((stat) => <StatCounter stat={stat} tone="dark" />)}`, wrapped in the existing `max-w-[96rem] mx-auto px-page-margin` container.
- [ ] In `StatCounter.astro`, add the `tone` prop and branch every token class through a literal class-map object (two keys, `light`/`dark`), covering: hover background, value text color, illustrative-label text color, unit text color, label text color, icon color. `dark` tone: value `text-light-on-primary`, illustrative/unit `text-accent`/`text-tiga-bolit-ivory/60` as appropriate, label `text-tiga-bolit-ivory/70`, icon `text-light-secondary`, hover `hover:bg-light-on-primary/5`.
- [ ] Run `npm run build`; expect exit 0.
- [ ] Open `/` in the browser, confirm: no quick-service dock tiles remain in the hero, the stat strip sits directly on the dark hero surface with no separate light card, text is legible (no low-contrast combinations), and the counters still animate on scroll with `prefers-reduced-motion` respected (toggle it in devtools).

### Task 2: Video section — tidy queue spacing, wire real YouTube embeds, fix dead play button

**Files:**
- Modify: `src/data/videos.ts`
- Modify: `src/design-system/VideoCard.astro`
- Modify: `src/pages/index.astro` (video section markup + inline script)

**Interfaces:**
- `VideoItem` gains `youtubeId?: string` and `sourceUrl: string` (required — every real video has a real tobakab.go.id page to fall back to).

- [ ] In `videos.ts`, add the two fields to `VideoItem` and populate all 4 entries with the real values found on tobakab.go.id: featuredVideo → `youtubeId: 'Akwylg0dpuU'`, `sourceUrl: 'https://tobakab.go.id/video/saksikan-dan-sukseskanlah-pagelaran-f1h2o-2024-toba-balige.html'`; "Kampanye Pencegahan Korupsi" → no `youtubeId` (omit the field), `sourceUrl: 'https://tobakab.go.id/video/kampanye-pencegahan-korupsi.html'`; "Ayo Kita Dukung Keketuaan Indonesia di ASEAN 2023" → `youtubeId: 'BZNJMG4a-xI'`, `sourceUrl: 'https://tobakab.go.id/video/ayo-kita-dukung-keketuaan-indonesia-di-asean-2023.html'`; "Promosi F1 Powerboat Championship F1H2O 2023 dalam Bahasa Batak" → `youtubeId: 'T5yGDJ71v-w'`, `sourceUrl: 'https://tobakab.go.id/video/promosi-f1-powerboat-championship-f1h2o-2023-dalam-bahasa-batak.html'`.
- [ ] In `VideoCard.astro` featured variant: wrap the thumbnail `<img>` + play-button overlay + duration badge in a single `<div id="main-video-media" class="relative aspect-[16/9] w-full overflow-hidden">` so it can be swapped wholesale by script. Give the play button `id="main-video-play-btn"`, `data-youtube-id={youtubeId ?? ''}`, `data-source-url={sourceUrl}`, `data-title={title}`, `data-thumbnail={thumbnail}`, `data-thumbnail-alt={thumbnailAlt}`, `data-duration={duration}` (the last four let the script rebuild the default thumbnail markup after a queue swap without needing a template string with a `${var}` Tailwind class — only inline content changes, no dynamic classes).
- [ ] In `VideoCard.astro` queue (non-featured) variant: add `data-video-thumbnail={thumbnail}`, `data-video-thumbnail-alt={thumbnailAlt}`, `data-video-youtube-id={youtubeId ?? ''}`, `data-video-source-url={sourceUrl}` to the existing button's data attributes (alongside title/meta/duration already there).
- [ ] In `index.astro`, change the queue wrapper div from `class="lg:col-span-5 flex flex-col justify-between gap-3"` to `class="lg:col-span-5 flex flex-col gap-3"` (drop `justify-between`, which was stretching 3 items unevenly across the column height — this is the queue-list tidy-up).
- [ ] Pass the new fields through in `index.astro`'s `<VideoCard>` calls: `youtubeId={featuredVideo.youtubeId}` / `sourceUrl={featuredVideo.sourceUrl}` on the featured card, and the same two props per queue item in the `.map()`.
- [ ] Rewrite the inline `<script>`'s video-queue section: on queue-item click, besides the existing title/meta/duration swap and active-class swap, also (a) reset `#main-video-media`'s inner markup to the default thumbnail+play-button+duration structure using the clicked item's `data-video-thumbnail`/`data-video-thumbnail-alt`/`data-video-duration`, and (b) update the (re-created) play button's `data-youtube-id`/`data-source-url` from the clicked item's data attributes. Add a click handler on `#main-video-media` (event-delegated, since the play button gets recreated on swap) that: reads the current play button's `data-youtube-id`; if non-empty, replaces `#main-video-media`'s innerHTML with a `<iframe>` (`src="https://www.youtube.com/embed/<id>?autoplay=1"`, `title`, `allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"`, `allowfullscreen`, sized `w-full h-full`); if empty, `window.open(sourceUrl, '_blank', 'noopener')` instead.
- [ ] Run `npm run build`; expect exit 0.
- [ ] Open `/`, scroll to the video section: confirm the queue list no longer has large uneven gaps, click the play button on the featured video and confirm a YouTube iframe loads and plays, click a queue item with a YouTube id and confirm it swaps into the featured slot with a fresh thumbnail (iframe gone) whose play button also works, and click the queue item for "Kampanye Pencegahan Korupsi" then its play button and confirm it opens the real tobakab.go.id page in a new tab instead of doing nothing.

### Task 3: App grid — remove arrow icon, add ulos-ribbon accent per tile

**Files:**
- Modify: `src/design-system/ServiceTile.astro`

- [ ] Remove the `north_east` `<span class="material-symbols-outlined ...">` icon and its now-empty `flex items-center justify-between` wrapper (collapse back to just the icon span, no flex row needed once there's only one child) — or keep a minimal wrapper if the top icon still needs its own line; either way, the arrow icon itself is deleted.
- [ ] Add a thin ulos-ribbon accent: a `<div class="absolute left-0 top-0 bottom-0 w-1" aria-hidden="true">` (or a bottom-edge strip, builder's call on edge vs. corner per the design doc) containing the same repeating-triangle SVG pattern as `OrnamentDivider`, scaled to a narrow vertical strip. Since `ServiceTile` renders inside a `<a>` with `relative` not yet set, add `relative` to the anchor's class list so the accent positions correctly against the tile instead of the grid.
- [ ] Run `npm run build`; expect exit 0.
- [ ] Open `/`, scroll to "Layanan & Aplikasi Daerah": confirm no arrow icon remains on any of the 8 tiles, and each tile shows a thin, legible tiga-bolit-colored accent strip that reads as structural ornament, not decoration competing with the icon/title/description.

---

## Final check

- [ ] `npx astro check` — expect 0 errors/warnings/hints.
- [ ] Re-run the Task 9 compliance checklist spot-checks that touch these files: every `<img>` still has `alt` text (the new iframe has no `<img>` so nothing to check there, but confirm the swapped-in thumbnail markup still sets `alt`), exactly one `<h1>` remains on `/`.
