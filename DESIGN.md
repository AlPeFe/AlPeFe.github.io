# Design: alpefe.me

Static HTML, CSS and JS. No build step. `assets/nav.js` swaps pages in place.

Text first. Type and colour come from [AlPeFe/brand](https://github.com/AlPeFe/brand): background `#141513`, ink `#f4f5f0`, pink `#f2b8d8` only for the current or hovered item. Ark Pixel 12px for names and short titles at multiples of 12px, OpenMono for everything else. Dark everywhere except `about/`. No sound.

- `index.html` is the name, one line and the links. Nothing else.
- `projects/` is a list of names. Marking one (hover, focus or tap) shows its screenshots, one description, the stack and the source link (`assets/projects.js`). Screenshots are real captures from the public repositories, named `assets/shots/<name in lowercase>-<n>.webp`. A project without one shows only its text.
- `stack/` is uneven blocks on a 12 column grid, offset in height and width, with space between them and no rules. It is wider than the other pages (1360px) and flows items in two sub-columns so it stays short. Public skills link to GitHub; private ones say "private" and link nowhere. No employer or client names.
- `gear/`, `blog/` and `404.html` are plain lists ruled with thin lines.
- `about/` does not follow the site style. It is a light page in a clean retro, 90s Heisei Japan manner: warm paper, ink and cobalt blue, self-hosted Instrument Serif (OFL). First a personal, text-driven "about me" with no photo behind it, then, under its own title, a board of 20 straight horizontal photos from `photos.alpefe.me` that open large. It has its own `assets/about.css` (linked inside `.wrap`, scoped to the page) and `assets/about.js` (the large view, with keyboard and swipe). Image URLs are written in the HTML.
- The landing has a `hanni` link that opens one clip on TikTok in a new tab. TikTok's embedded player did not load, and the video is another account's, so it is not copied into the repo.
- `photos/` keeps the gallery and lightbox (`assets/photos.js`) under a text header.

No cards, pills, numbered menus, stripes or textures.
