# Design — alpefe.me

Minimalist static site inspired by Swiss and Japanese editorial typography: generous whitespace, hairline rules, restrained contrast, and zero framework or build step.

## Pages
- `/` landing: wordmark, one-line bio, numbered index (`01`–`05`), contact links.
- `/projects/`: curated list of public and private projects grouped by area.
- `/stack/`, `/gear/`, `/about/`: two-column key-value editorial lists (`.kv`) and clean prose.
- `/blog/`: list of posts. New post: copy `blog/_template.html` to `blog/YYYY-MM-DD-title.html` and add a `<li>` to `blog/index.html`. Files starting with `_` are ignored by GitHub Pages.

## Visual System
- **Column**: single centered `580px` editorial column with generous vertical breathing room.
- **Palette**:
  - Light (default): warm alabaster `#f7f6f2`, deep charcoal `#161615`, muted stone `#78756e`, hairline `#e3e0d8`, vermilion accent `#c84b31`.
  - Dark (auto via `prefers-color-scheme: dark` + manual toggle): obsidian `#111110`, soft bone `#ecebe6`, warm ash `#7e7c75`, hairline `#252522`, soft vermilion `#e05d44`.
- **Typography**: `Instrument Serif` (display titles), `Inter` (body), `JetBrains Mono` (indices, labels, dates) with crisp system fallbacks.
- **Progressive enhancement**: works completely without JavaScript; `assets/theme.js` only adds the manual light/dark toggle.
