# Olamide Ogunade — Portfolio

Portfolio site for Olamide Ogunade, a Nigerian figurative painter working in charcoal and acrylic on canvas.

Plain static site (HTML, CSS, JS). No build step. Designed as a dark exhibition catalogue: a charcoal ground, bone-coloured paper tones, a gilt accent, and one deep tint per painting that the page takes on as you view it.

## Structure
- `index.html`: page layout (hero, works, about, in space, contact)
- `styles.css`: styling
- `script.js`: the list of works (`WORKS`), lightbox, nav, and the floating-bubble animation
- `images/`: web-optimised artwork photos

## Add a new painting
1. Put the image in `images/`. Aim for around 1600px on the long side, as JPEG.
2. Add an entry to the `WORKS` array at the top of `script.js` (title, year, medium, size, image, alt, text, tint). `tint` is a deep colour taken from the painting.

## Run locally
Open `index.html` in a browser, or run `npx serve .`

## Deploy
Import the repo on Vercel (framework preset: **Other**, no build command, output directory `.`), or turn on GitHub Pages from `main`.
