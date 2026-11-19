# Portfolio — Muhammad Raffi Rizqiaramada

A responsive scrapbook-inspired portfolio built with vanilla HTML, CSS, and
JavaScript. There is no build step: open `index.html` directly or serve the
folder with any static server.

## Pages

The site uses hash-based client-side routes, so it works on static hosting:

- `#/home` — introduction and featured work
- `#/about` — story, education, interests, and skills
- `#/works` — filterable experience and project cards
- `#/project/0` through `#/project/5` — individual case studies
- `#/playground` — creative photography
- `#/contact` — contact details and social links

The Home page includes the auto-playing Psychology × Computer Science
Mind Compiler window. Its canvas animation and playback controls are isolated
in `mind-compiler.js`; it runs only while visible and can be manually paused.

The boot animation appears once per browser session, with a timed progress
sequence and a skippable curtain reveal. To replay it on every refresh while
testing, set `previewEveryRefresh` to `true` in `script.js`. Gallery images open
in a lightbox; Escape closes it, and the arrow keys move between photos.

## Folder structure

```
index.html
style.css
script.js
mind-compiler.js  → Home-page three-chapter canvas animation
assets/
  images/
    projects/     → project visuals (1.jpeg ... 6.jpeg)
    creative/     → photos (L1.jpeg ... L3.jpeg and P1.jpeg ... P3.jpeg)
```

## Updating content

- **Projects and case studies** — edit the `projects` array near the top of
  `script.js`. Each entry supplies its own card and detail page.
- **Gallery** — edit the `gallery` array in `script.js` and keep image paths
  relative to the project root.
- **Skills, interests, process, and timeline** — edit the matching arrays in
  `script.js`.
- **Contact details and social links** — update `email` and the social URLs in
  `script.js`.
- **Name, navigation, and footer** — update the shared shell in `index.html`.
- **Mind Compiler animation** — update chapter copy in `mind-compiler.js` and
  component presentation in the `mind-compiler` styles in `style.css`.

The layout adapts to mobile, tablet, and desktop sizes and respects
`prefers-reduced-motion`.
