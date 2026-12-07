# Design — alpefe.me

Plain HTML 2010 / low-resource net.art static site — **zero frameworks, zero external web fonts, zero rounded-card polish**. Native system serif (`Georgia` / `Times New Roman`) and monospace (`Courier New`), real HTML `<table>` layouts, `<fieldset><legend>`, underlined links, large artistic photography frontispieces, and classic 88×31 pixel buttons — lightly modernized only so tables and images stack cleanly on mobile.

## Structure
- **Navigation table (`.nav-table`)**: shared 1px bordered HTML table across all pages with `[active]` bracketed markers and a plain `light/dark` button.
- `/` landing: large framed artistic photograph frontispiece (`Fig. 01`), followed by a classic 2-column HTML `<table>` (left: status, square-bullet links & 88×31 `.gif` buttons; right: plain welcome copy, `<fieldset>` latest note box, and a 2-cell selected plates pair).
- `/projects/`, `/gear/`, `/blog/`: plain HTML `<table>` data tables (`border: 1px solid`) with alternating row tint and mobile overflow handling.
- `/stack/`, `/about/`: 2-column HTML table layouts + `<fieldset>` boxes and 88×31 buttons.
- `/photos/`: raw framed exhibition wall (`editorial` / `contact`) + progressive lightbox (`assets/photos.js`).
