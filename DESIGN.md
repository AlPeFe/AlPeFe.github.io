# Design — alpefe.me

Quiet, composed typographic static site — **no navbar, no cards, no decorative clutter**. Monumental display typography, generous open whitespace, hairline rules, and a clean warm cappuccino / Catppuccin pastel-pink palette.

## Structure
- **No navbar**: `/` uses giant typographic lines (`01`–`06`) as navigation; subpages use a single bare return link (`← alpefe` / `← blog`) and a borderless theme toggle in the top margin.
- `/` landing: oversized `Cabinet Grotesk` wordmark (`alpefe.`), calm asymmetric lead + plain focus list (`SYS / LAB / CAM`), giant typographic index with dim-on-hover focus, quiet footer.
- `/projects/`, `/stack/`, `/about/`: unboxed 2-column editorial bands separated by delicate `1px` hairlines.
- `/gear/`: oversized typographic hardware list (`.kv--large`) highlighting `cameras` in pastel rose.
- `/blog/` & posts: large typographic post list and composed 2-column reading layout with borderless monograph photo plates (`.post-fig`). New post: copy `blog/_template.html` to `blog/YYYY-MM-DD-title.html` and add a `<li>` to `blog/index.html`.
- `/photos/`: classic artistic exhibition gallery (`.wrap--gallery`, `assets/photos.js`, `photos/photos.json`). Borderless plates hung in an asymmetric curatorial rhythm (monumental solos, staggered diptychs, quiet triptychs) with an optional `contact` sheet toggle and full-focus exhibition lightbox. To add real photos, replace entries in `photos/photos.json` (removing `"placeholder": true`).

## Visual System
- **Palette**:
  - Light (default — clean cappuccino & pastel pink): warm cream `#faf5f0`, soft latte `#f2eae3`, espresso ink `#241c1a`, mocha `#5c4d48`, taupe `#93827b`, hairline `#e6dad1`, pastel pink `#e59ab4` / `#b85c7e`.
  - Dark (auto via `prefers-color-scheme: dark` + manual toggle — clean Catppuccin Mocha): deep espresso-charcoal `#1a171c`, muted plum-charcoal `#231f27`, steamed-milk ink `#f3ece7`, Catppuccin pastel pink `#f5c2e7`.
- **Typography** (Awwwards / Fontshare):
  - `Cabinet Grotesk` (400, 500, 700, Fontshare) — monumental display titles, index lines, gear names, and headings.
  - `Switzer` (400, 500, Fontshare) — clean, quiet editorial body copy.
  - `IBM Plex Mono` (400) — subtle indices, dates, technical specs, code, and photo captions.
- **Photography-Ready Monograph Plates**:
  - Borderless full-bleed images breathing directly on warm cappuccino / Catppuccin darkroom ground, with quiet monospace captions (`.post-fig`, `.photo-grid`, `.photo-grid--3`, `.photo-diptych`, `.photo-full`, `.photo-plate`, `.photo-meta`).
- **Progressive enhancement**: works completely without JavaScript; `assets/theme.js` adds the manual light/dark toggle, and `assets/nav.js` provides instant PJAX + View Transitions navigation with hover prefetching.
