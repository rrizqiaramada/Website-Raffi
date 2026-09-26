# Portfolio — Muhammad Raffi Rizqiaramada

Dark, immersive personal portfolio built with vanilla HTML/CSS/JS. No build step —
just open `index.html` in a browser, or serve the folder with any static server.

## Folder structure

```
index.html
style.css
script.js
assets/
  images/
    projects/     → project visuals (1.jpeg ... 6.jpeg)
    creative/      → Creative Corner photos (L1.jpeg ... L3.jpeg and P1.jpeg ... P3.jpeg)
  icons/           → reserved for any custom icon files you add later
```

## How to add a new project

Open `script.js` and find the `projects` array near the top. Push a new object,
following the shape of the existing ones:

```js
{
  title: "Your Project Title",
  category: "UX / Digital Psychology",
  filter: "psychology",   // must match one of: psychology, technology, creative, research, academic
  year: "2026",
  description: "Short one-line description shown on the card.",
  image: "assets/images/projects/project-07.jpg",
  tools: ["Figma", "Research"],
  overview: "...",
  problem: "...",
  process: "...",
  role: "...",
  outcome: "...",
  reflection: "...",
  link: "#"
}
```

The card, the filter, and the detail modal all render automatically from this array —
no HTML editing required. If an image file is missing, a subtle placeholder is shown
automatically.

## How to replace photos

Drop your own image into `assets/images/projects/` or `assets/images/creative/`
with the same filename referenced in `script.js` (or update the `image` path).
For the Creative Corner masonry, edit the `gallery` array in `script.js`.

## How to change social links

In `index.html`, find the `<div class="contact-links">` block near the bottom of
the Contact section and edit the `href` values for Email, LinkedIn, Instagram, and GitHub.
The `Get in touch →` button above it uses the same email — update its `href="mailto:..."` too.

## How to change profile information

- **Name / role / hero copy** — edit the text directly inside the `.hero-inner` block in `index.html`.
- **Bio, education, interests** — edit the `.about-left` block in `index.html`.
- **Identity cards, "How I Think" stages, timeline, skills** — each has its own small
  data array near the top of `script.js` (`identityCards`, `thinkStages`, `timelineData`, `skills`).

## Notes

- Respects `prefers-reduced-motion` for accessibility.
- Fully responsive (desktop / tablet / mobile) with a hamburger menu under 720px.
- Keyboard support in the photo lightbox: `Esc` closes, `←` / `→` navigate.
