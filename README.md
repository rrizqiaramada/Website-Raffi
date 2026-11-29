# Portfolio — Muhammad Raffi Rizqiaramada

A responsive scrapbook-inspired portfolio built with vanilla HTML, CSS, and
JavaScript. There is no build step: open `index.html` directly or serve the
folder with any static server.

## Pages

The site uses hash-based client-side routes, so it works on static hosting:

- `#/home` — portfolio overview, Mind Compiler, and four quick-jump cards
- `#/about` — editorial bio, experience timeline, and capability groups
- `#/works` — filterable case-study folders
- `#/project/0` through `#/project/3` — the four individual case studies
- `#/playground` — filterable photography gallery and editorial lightbox
- `#/contact` — copyable contact cards and collaboration topic selector

The Home page includes the auto-playing Psychology × Computer Science
`MIND_COMPILER.app` window. Its canvas animation and playback controls remain
isolated in `mind-compiler.js`; it runs only while visible and can be manually
paused. Hash route changes use an OS-style sliding navigation indicator and
staggered page transitions.

The boot animation appears once per browser session, with a timed progress
sequence and a skippable curtain reveal. Gallery images open in an editorial
lightbox; Escape closes it, and the arrow keys move between photos.

## Folder structure

```
index.html
style.css
script.js
mind-compiler.js  → Home-page three-chapter canvas animation
assets/
  images/
    projects/     → project visuals
    creative/     → original photography source files
  photography/    → gallery frames (frame-01.jpeg ... frame-06.jpeg)
  certificates/   → optional published-work certificate images
```

## Updating content

- **Case studies** — edit the `projects` array near the top of `script.js`.
  Published-work certificate frames are configured in its `books` entries.
- **Photography** — replace the images in `assets/photography/` or edit the
  `gallery` array and its lighting, mood, and story notes in `script.js`.
- **About content** — edit the `experiences` and `capabilities` arrays in
  `script.js`.
- **Contact details** — edit `email` and `contactItems` in `script.js`.
- **Name, navigation, and footer** — update the shared shell in `index.html`.
- **Mind Compiler animation** — update chapter copy in `mind-compiler.js` and
  component presentation in the `mind-compiler` styles in `style.css`.

The layout adapts to mobile, tablet, and desktop sizes and respects
`prefers-reduced-motion`.
