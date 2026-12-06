# Design — alpefe.me

Quiet, composed **Editorial Broadsheet / Swiss Monograph** static site — **zero cards, zero boxes, zero decorative clutter**. Monumental display typography, multi-column editorial spreads separated by delicate `1px` hairlines, live photography plates, and a warm cappuccino / Catppuccin pastel-pink palette.

## Structure
- **Broadsheet Masthead (`.masthead`)**: shared hairline header across all pages (`alpefe · polaper / 42.8°N · ES` | centered section index | telemetry + theme toggle).
- `/` landing: above-the-fold asymmetric broadsheet spread (oversized `Cabinet Grotesk` wordmark, editorial statement, latest blog dispatch on left; live featured photograph from `photos.alpefe.me` on right via `assets/home-photos.js`) followed by a 3-column Swiss folio separated by vertical `1px` hairlines (`Selected Builds`, `Systems & Gear`, `Monograph` diptych).
- `/projects/`: sticky left index rail (`01 / 02 / 03`) paired with a 2-column hairline studio catalog (`.catalog-grid`) with featured full-width chapter openers.
- `/stack/`: broadsheet 3-column architecture folio (`Base — Own Hardware` | `AI Loop` | `Languages & Principle`).
- `/gear/`: sticky left index rail + 2-column hairline spec matrix highlighting `Cameras` in pastel rose.
- `/about/`: broadsheet 2-column monograph colophon (`Profile` | `Practice`).
- `/blog/` & posts: sticky left archive rail + editorial dispatch grid on `/blog/`, and composed 2-column reading layout with borderless monograph photo plates (`.post-fig`). New post: copy `blog/_template.html` to `blog/YYYY-MM-DD-title.html` and add a `.cat-cell` entry to `blog/index.html`.
- `/photos/`: classic artistic exhibition gallery (`.wrap--gallery`, `assets/photos.js`, `photos/photos.json`). Borderless plates hung in an asymmetric curatorial rhythm with an optional `contact` sheet toggle and full-focus exhibition lightbox (progressive `_grid.webp` → `_full.webp` swap + neighbor preloading).

## Visual System
- **Palette**:
  - Light (default — clean cappuccino & pastel pink): warm cream `#faf5f0`, soft latte `#f2eae3`, espresso ink `#241c1a`, mocha `#5c4d48`, taupe `#93827b`, hairline `#dfd2c7`, pastel pink `#e59ab4` / `#b85c7e`.
  - Dark (auto via `prefers-color-scheme: dark` + manual toggle — clean Catppuccin Mocha): deep espresso-charcoal `#1a171c`, muted plum-charcoal `#231f27`, steamed-milk ink `#f3ece7`, Catppuccin pastel pink `#f5c2e7`.
- **Typography** (Awwwards / Fontshare):
  - `Cabinet Grotesk` (400, 500, 700, Fontshare) — monumental display titles, specimen names, gear specs, and headings.
  - `Switzer` (400, 500, Fontshare) — clean, quiet editorial body copy.
  - `IBM Plex Mono` (400) — masthead metadata, indices, dates, technical specs, code, and photo captions.
- **Progressive enhancement**: works completely without JavaScript; `assets/theme.js` adds the manual light/dark toggle, `assets/nav.js` provides instant PJAX + View Transitions navigation with hover prefetching, and `assets/home-photos.js` hydrates the homepage photography plates from `https://photos.alpefe.me/photos.json`.
