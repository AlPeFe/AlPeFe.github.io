# Design: alpefe.me

Static HTML, CSS and JS. No build step. `assets/nav.js` swaps pages in place.

Text first. Type and colour come from [AlPeFe/brand](https://github.com/AlPeFe/brand): background `#141513`, ink `#f4f5f0`, pink `#f2b8d8` only for the current or hovered item. Ark Pixel 12px for names and short titles at multiples of 12px, OpenMono for everything else. Dark everywhere except `about/`. No sound.

- `index.html` is the name, one line and the links. Nothing else. Hovering or focusing a link rolls a two-layer pink pixel wave across the column width (SVG tiles in `assets/waves/`), dissolving into 1-bit dither foam on the right while each letter floats in pixel steps.
- `projects/` is a list of names. Marking one (hover, focus or tap) shows its screenshots, one description, the stack and the source link (`assets/projects.js`). Screenshots are real captures from the public repositories, named `assets/shots/<name in lowercase>-<n>.webp`. A project without one shows only its text.
- `stack/` is uneven blocks on a 12 column grid, offset in height and width, with space between them and no rules. It is wider than the other pages (1360px) and flows items in two sub-columns so it stays short. Public skills link to GitHub; private ones say "private" and link nowhere. No employer or client names.
- `gear/`, `blog/` and `404.html` are plain lists ruled with thin lines.
- `about/` does not follow the site style. It is a sketchbook page: paper, black ink and red marker, with Reenie Beanie for handwriting and Shantell Sans for text (both OFL, self-hosted). Lines, circles and the desk creature are original SVG drawings that redraw themselves in three frames. Two things stay fixed on top and cover content on purpose: a huge red word and the creature, whose words change with the section and whose eyes follow the pointer. Below the personal notes there are 20 straight photos with hand-drawn frames that open large. `assets/about.css` is linked inside `.wrap`; `assets/about.js` drives the fixed layers and the large view.
- The landing has a `hanni` link that opens one clip on TikTok in a new tab. TikTok's embedded player did not load, and the video is another account's, so it is not copied into the repo.
- `photos/` keeps the gallery and lightbox (`assets/photos.js`) under a text header.

No cards, pills, numbered menus, stripes or textures.
