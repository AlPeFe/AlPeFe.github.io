# Design — alpefe.me

Minimalist static site inspired by Swiss and Japanese editorial typography ("Atlas Punch"): a translucent editorial sheet with vermilion registration brackets floating over a pure-SVG synoptic isobar field, cartographic graduated dividers, hairline rules, and zero framework or build step.

## Pages
- `/` landing: wordmark, telemetry bar, split hero with `SYS / LAB / CAM` focus block, graduated scale rule, numbered serif index (`01`–`05`), contact links.
- `/projects/`: curated list of public and private projects grouped by area.
- `/stack/`, `/gear/`, `/about/`: two-column key-value editorial lists (`.kv`) and clean prose.
- `/blog/`: list of posts. New post: copy `blog/_template.html` to `blog/YYYY-MM-DD-title.html` and add a `<li>` to `blog/index.html`. Files starting with `_` are ignored by GitHub Pages.

## Visual System
- **Sheet & Backdrop**: centered `740px` frosted editorial sheet (`backdrop-filter: blur(10px)`) with vermilion corner brackets over full-bleed vector synoptic isobars (`assets/isobars-light.svg` / `assets/isobars-dark.svg`) and subtle analog paper grain.
- **Palette**:
  - Light (default): warm alabaster `#f6f4ef`, deep charcoal `#141413`, muted stone `#76736b`, hairline `#dcd8ce`, vermilion accent `#c84b31`.
  - Dark (auto via `prefers-color-scheme: dark` + manual toggle): obsidian `#0f0f0e`, soft bone `#efeee9`, warm ash `#828078`, hairline `#262623`, soft vermilion `#e45e42`.
- **Typography**: `Instrument Serif` (display titles & index names), `Inter` (body), `JetBrains Mono` (indices, labels, telemetry, dates) with crisp system fallbacks.
- **Progressive enhancement**: works completely without JavaScript (including the isobar background and graduated scale rule); `assets/theme.js` adds the manual light/dark toggle, and `assets/nav.js` adds instant PJAX + View Transitions navigation with hover prefetching and full History API support.
