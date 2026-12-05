/* =========================================================================
   Content
   ========================================================================= */
const projects = [
  {
    number: "01",
    title: "Google Student Ambassador",
    shortTitle: "Google Student Ambassador (2026 Batch 2)",
    category: "Community & Tech",
    filter: "community",
    year: "2026",
    role: "Google Student Ambassador",
    timeline: "2026 · Batch 2",
    highlight: "Campus tech workshops & digital literacy",
    summary: "Representing BINUS University and connecting Google's technology ecosystem with the student community.",
    overview: "Representing BINUS University as a bridge between Google's technology ecosystem, AI developments, and the student community. Hosting tech workshops, driving digital literacy, and empowering students to use Google tools for academic, creative, and career growth.",
    image: "assets/images/projects/1.jpeg"
  },
  {
    number: "02",
    title: "Published Works",
    shortTitle: "Published Works (Halo Penulis Group)",
    category: "Published Writing",
    filter: "writing",
    year: "2025–2026",
    role: "Selected Author (Penulis Terpilih)",
    timeline: "2025–2026 · National anthologies",
    highlight: "Two HPSBN-registered print anthologies",
    summary: "National writing competition selections published in registered print anthologies.",
    overview: "Officially recognized as Selected Author (Penulis Terpilih) in national writing competitions hosted by Halo Penulis Group and Penerbit Halo Adil Sejahtera. Both works were published in HPSBN-registered print anthologies.",
    image: "assets/images/projects/2.jpeg",
    books: [
      { title: "Kisah Kita Tanpa Titik", event: "Lomba Menulis Batch 08 Vol. 03", date: "July 22–29, 2026", registration: "202-2026-00048-0 to 00051-0", certificate: "assets/certificates/kisah-kita-tanpa-titik.jpg" },
      { title: "Sepucuk Rasa yang Kusimpan", event: "Lomba Surat Batch 22 Vol. 02", date: "July 30–August 6, 2026", registration: "202-2026-00058-9 & 00068-8", certificate: "assets/certificates/sepucuk-rasa-yang-kusimpan.jpg" }
    ]
  },
  {
    number: "03",
    title: "Personal Portfolio & Interactive Web",
    shortTitle: "Personal Portfolio & Interactive Web",
    category: "Web & Campus",
    filter: "web",
    year: "2026",
    role: "Designer & Developer",
    timeline: "2026 · Ongoing",
    highlight: "Mind Compiler canvas animation",
    summary: "A personal interactive platform bringing Digital Psychology together with a cinematic, editorial interface.",
    overview: "Designed and developed a centralized interactive platform combining Digital Psychology concepts, a cinematic dark editorial interface, and custom canvas animations in the Mind Compiler module.",
    image: "assets/images/projects/3.jpeg"
  },
  {
    number: "04",
    title: "Campus & Marketing Projects",
    shortTitle: "Campus & Marketing Projects (BINUS @Bandung)",
    category: "Web & Campus",
    filter: "web",
    year: "2025–Now",
    role: "Marketing Part Timer",
    timeline: "2025–Now · BINUS @Bandung",
    highlight: "Student engagement & campus promotion",
    summary: "Visual campaigns and student-facing communication as part of the BINUS @Bandung marketing and promotion team.",
    overview: "Contributing visual campaigns, student engagement media, and digital communication projects as part of the BINUS @Bandung marketing and promotion team.",
    image: "assets/images/projects/4.jpeg"
  }
];

const experiences = [
  { date: "2026 · Batch 2", title: "Google Student Ambassador", organization: "Bina Nusantara University", description: "Bridging Google's tech ecosystem, AI developments, and the campus community through tech workshops and digital literacy." },
  { date: "2025 – Now", title: "Marketing Part Timer", organization: "BINUS @Bandung", description: "Campus promotion, public communication, and student engagement initiatives." },
  { date: "2024 – Present", title: "Photographer", organization: "MotionPic Studio", description: "Commercial studio setups, portraiture, lighting control, and creative visual media production." },
  { date: "2026", title: "Published Author (Penulis Terpilih)", organization: "Halo Penulis Group", description: "National writing competition awardee with HPSBN-registered print anthologies." }
];

const capabilities = [
  {
    label: "Digital Psychology & HCI",
    meta: "01 / CAPABILITY",
    seed: 11,
    art: {
      style: "marble",
      colors: ["#06141B", "#11212D", "#253745", "#4A5C6A", "#9BA8AB", "#CCD0CF"],
      scale: 0.68,
      warp: 3.2,
      angle: -0.45,
      gloss: 0.42,
      veins: 0.45
    },
    files: [
      { name: "Human Behavior", meta: "Research" },
      { name: "Digital Experience", meta: "UX Strategy" },
      { name: "Human-Computer Interaction", meta: "HCI Lab" }
    ]
  },
  {
    label: "Web & Interactive Tech",
    meta: "02 / CAPABILITY",
    seed: 29,
    art: {
      style: "streak",
      colors: ["#06141B", "#11212D", "#253745", "#4A5C6A", "#9BA8AB", "#253745", "#CCD0CF"],
      scale: 0.72,
      warp: 1.65,
      angle: -0.58,
      gloss: 0.30,
      veins: 0
    },
    files: [
      { name: "HTML · CSS · JS", meta: "Frontend" },
      { name: "Interactive Interfaces", meta: "UI Motion" },
      { name: "Canvas Animation", meta: "2D Graphics" }
    ]
  },
  {
    label: "Visual Media & Photography",
    meta: "03 / CAPABILITY",
    seed: 47,
    art: {
      style: "marble",
      colors: ["#06141B", "#253745", "#11212D", "#4A5C6A", "#CCD0CF", "#9BA8AB"],
      scale: 0.62,
      warp: 3.5,
      angle: 0.78,
      gloss: 0.48,
      veins: 0.35
    },
    files: [
      { name: "Portraiture & Lighting", meta: "Studio" },
      { name: "Visual Storytelling", meta: "Direction" },
      { name: "Photo Editing", meta: "Post-Prod" }
    ]
  },
  {
    label: "Creative Writing & Comms",
    meta: "04 / CAPABILITY",
    seed: 73,
    art: {
      style: "streak",
      colors: ["#11212D", "#06141B", "#253745", "#4A5C6A", "#9BA8AB", "#CCD0CF"],
      scale: 0.66,
      warp: 1.9,
      angle: 0.42,
      gloss: 0.28,
      veins: 0.15
    },
    files: [
      { name: "Published Writing", meta: "Anthologies" },
      { name: "Workshop Hosting", meta: "GSA '26" },
      { name: "Campus Communication", meta: "BINUS" }
    ]
  }
];

const gallery = [
  { image: "assets/photography/frame-01.jpeg", title: "Frame 01", category: "Landscape & Mood", lighting: "Available light; held soft to keep the scene calm.", mood: "Quiet, open, and observant.", story: "A small pause to notice the atmosphere around a place." },
  { image: "assets/photography/frame-02.jpeg", title: "Frame 02", category: "Candid & Street", lighting: "Natural ambient light with the moment left unposed.", mood: "Everyday movement, caught in passing.", story: "A candid detail that turns an ordinary scene into a memory." },
  { image: "assets/photography/frame-03.jpeg", title: "Frame 03", category: "Studio & Portrait", lighting: "Shaped light that draws attention to the subject.", mood: "Intentional, warm, and personal.", story: "Portraiture built around expression and connection." },
  { image: "assets/photography/frame-04.jpeg", title: "Frame 04", category: "Landscape & Mood", lighting: "The available light sets the contrast and pace.", mood: "A little cinematic, a little contemplative.", story: "A study in how light changes the feeling of a frame." },
  { image: "assets/photography/frame-05.jpeg", title: "Frame 05", category: "Candid & Street", lighting: "Natural light; framing follows the scene as it unfolds.", mood: "Unscripted and close to daily life.", story: "Visual notes from the in-between moments." },
  { image: "assets/photography/frame-06.jpeg", title: "Frame 06", category: "Studio & Portrait", lighting: "Controlled studio light for a clean, deliberate frame.", mood: "Thoughtful and expressive.", story: "A portrait shaped through composition, light, and attention." }
];

const photoFilters = ["All Frames", "Landscape & Mood", "Candid & Street", "Studio & Portrait"];
const email = "rrizqiaramada@gmail.com";
const contactItems = [
  { label: "Email", value: email },
  { label: "Phone / WhatsApp", value: "+62 811-2128-039" },
  { label: "Social media", value: "@muhammadrrafy" },
  { label: "Website", value: "rrizqiaramada.github.io/Website-Raffi" }
];
const topics = ["Creative Collab", "Tech Workshop", "Photography", "Digital Psychology"];

const workFilters = [
  { key: "all", label: "All" },
  { key: "community", label: "Community & Tech" },
  { key: "writing", label: "Published Writing" },
  { key: "web", label: "Web & Campus" }
];

const pillars = [
  { title: "Google Student Ambassador", detail: "2026 · Batch 2", note: "Campus tech workshops & digital literacy.", href: "#/project/0" },
  { title: "Published Works", detail: "2025–2026", note: "Two HPSBN-registered print anthologies.", href: "#/project/1" },
  { title: "Creative Photography", detail: "2024–Now", note: "Composition, lighting control & mood curation.", href: "#/photography" },
  { title: "Web & Tech", detail: "Interactive web", note: "Personal portfolio & canvas-driven interfaces.", href: "#/project/2" }
];

/* =========================================================================
   Icons & primitives
   ========================================================================= */
const ICON = {
  arrow: `<svg viewBox="0 0 16 16" aria-hidden="true" focusable="false"><path d="M6 3.5 10.5 8 6 12.5"/></svg>`,
  plus: `<svg viewBox="0 0 16 16" aria-hidden="true" focusable="false"><path d="M8 3v10M3 8h10"/></svg>`,
  close: `<svg viewBox="0 0 16 16" aria-hidden="true" focusable="false"><path d="M4 4l8 8M12 4l-8 8"/></svg>`,
  copy: `<svg viewBox="0 0 16 16" aria-hidden="true" focusable="false"><rect x="5.5" y="5.5" width="7.5" height="7.5" rx="1.6"/><path d="M10.5 3.2H4.6A1.6 1.6 0 0 0 3 4.8v5.7"/></svg>`,
  check: `<svg viewBox="0 0 16 16" aria-hidden="true" focusable="false"><path d="M3.5 8.5 6.5 11.5 12.5 5"/></svg>`,
  glyph: `<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M12 2.5v19M2.5 12h19M6.2 6.2l11.6 11.6M17.8 6.2 6.2 17.8"/></svg>`
};

const pill = (text, extra = "") => `<span class="info-pill ${extra}"><i class="dot" aria-hidden="true"></i>${text}</span>`;
const linkPill = (text, href, extra = "") => `<a class="info-pill ${extra}" href="${href}"><i class="dot" aria-hidden="true"></i>${text}</a>`;
const actionLink = (label, href, extra = "") => `<a class="action-btn ${extra}" href="${href}"><span>${label}</span><span class="action-badge">${ICON.arrow}</span></a>`;
const actionSpan = label => `<span class="action-btn"><span>${label}</span><span class="action-badge">${ICON.arrow}</span></span>`;
const crosses = (which = ["tl", "tr"]) => which.map(pos => `<span class="cross ${pos}" aria-hidden="true"></span>`).join("");
const pad = n => String(n).padStart(2, "0");

/* =========================================================================
   State & DOM
   ========================================================================= */
const app = document.querySelector("#app");
const nav = document.querySelector("#siteNav");
const header = document.querySelector("#siteHeader");
const menuToggle = document.querySelector("#menuToggle");
const indicator = nav.querySelector(".nav-indicator");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
const photoPlaceholder = "data:image/svg+xml;charset=UTF-8," + encodeURIComponent(
  "<svg xmlns='http://www.w3.org/2000/svg' width='800' height='600'><rect width='100%' height='100%' fill='#11212D'/><path d='M0 480 250 240l150 120 130-90 270 230' fill='none' stroke='#253745' stroke-width='10'/><circle cx='600' cy='160' r='40' fill='none' stroke='#4A5C6A' stroke-width='6'/></svg>"
);
let navigationTimer;
let enterTimer;
let selectedTopic = "";
let revealObserver;

/* =========================================================================
   Page templates
   ========================================================================= */
function pageHead(kicker, titleHTML, note = "", level = "h1") {
  return `
    <section class="slide">
      <div class="frame page-head-frame">
        ${crosses()}
        <header class="page-head">
          <div>${pill(kicker)}<${level} class="split">${titleHTML}</${level}></div>
          ${note ? `<p>${note}</p>` : ""}
        </header>
      </div>
    </section>`;
}

/* ---------- HOME ---------- */
function heroSlide() {
  return `
    <section class="slide hero" aria-labelledby="heroTitle">
      <div class="frame hero-frame">
        ${crosses()}
        <div class="hero-glow" aria-hidden="true"></div>
        <h1 class="hero-title" id="heroTitle" data-enter="1"><span>MUHAMMAD RAFFI</span><span>RIZQIARAMADA</span></h1>

        <div class="hero-grid">
          <div class="hero-left" data-enter="2">
            <p>Digital Psychology student at BINUS University @Bandung — exploring the space between human behavior, technology, and digital experiences.</p>
            <div class="hero-actions">${actionLink("Explore Work", "#/works")}<a class="text-link" href="#/about">About me</a></div>
          </div>

          <div class="hero-visual" data-enter="3" aria-hidden="true">
            <div class="glass-stack">
              <div class="pane pane-back"></div>
              <div class="pane pane-mid"></div>
              <div class="pane pane-front">
                <div class="pane-content">
                  <div class="pane-row"><span class="pane-label"><i class="dot"></i>Human signal</span><span class="mono">RR / 26</span></div>
                  <svg class="pane-wave" viewBox="0 0 200 60" preserveAspectRatio="none">
                    <defs><linearGradient id="paneWaveFill" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#CCD0CF" stop-opacity=".22"/><stop offset="1" stop-color="#CCD0CF" stop-opacity="0"/></linearGradient></defs>
                    <path class="wave-fill" d="M0 50 C 28 48, 40 22, 68 30 S 108 54, 130 36 S 168 8, 200 12 L200 60 L0 60 Z"/>
                    <path class="wave-line" vector-effect="non-scaling-stroke" d="M0 50 C 28 48, 40 22, 68 30 S 108 54, 130 36 S 168 8, 200 12"/>
                  </svg>
                  <div class="pane-row"><strong>Psychology × Tech</strong><span class="mono">Bandung, ID</span></div>
                </div>
              </div>
            </div>
            <div class="hero-floor"></div>
          </div>

          <aside class="hero-right" data-enter="4" aria-label="Highlights">
            <div class="hero-metrics">
              <div class="metric"><span class="metric-bar" aria-hidden="true"></span><div><span class="metric-value">B29</span><span class="metric-label">Digital Psychology<br>BINUS University @Bandung</span></div></div>
              <div class="metric-dot"><i class="dot live" aria-hidden="true"></i><span>Google Student Ambassador '26</span></div>
            </div>
            <figure class="portrait-vignette tint">
              <span class="backlight" aria-hidden="true"></span>
              <img src="assets/photography/frame-03.jpeg" alt="Studio portrait photographed by Raffi" loading="eager">
              <figcaption class="mono">Behind the lens</figcaption>
            </figure>
          </aside>
        </div>

        <div class="hero-foot" data-enter="4"><span class="mono">Portfolio — 2026</span><span class="mono scroll-cue">Scroll to explore</span></div>
      </div>
    </section>`;
}

function mindCompilerCard() {
  return `
    <div class="mind-wrap reveal">
      <article class="mind-card glass" data-mind-compiler aria-label="Mind Compiler — psychology meets computer science">
        <header class="mind-head">
          <div class="mind-id">
            <span class="mind-glyph">${ICON.glyph}</span>
            <div><strong>Mind Compiler</strong><small>Human signal → computable system</small></div>
          </div>
          <div class="mind-head-actions">
            ${pill("Live loop", "mind-live")}
            <button class="mind-toggle" type="button" data-mind-toggle aria-pressed="false" aria-label="Play animation"><span class="ico-play" aria-hidden="true"></span>Play</button>
          </div>
        </header>
        <div class="mind-panels">
          <section class="mind-visual" aria-label="Signal map animation">
            <div class="mind-label-row"><span class="mono">01 / Signal map</span><span class="mono" data-mind-phase>Organic signal</span></div>
            <div class="mind-canvas-frame">
              <canvas data-mind-canvas role="img" aria-label="Animated diagram of human thought becoming a structured system"></canvas>
              <canvas class="mind-canvas-transition" data-mind-transition aria-hidden="true"></canvas>
              ${crosses(["tl", "br"])}
            </div>
            <div class="mind-caption"><span class="mono">Human signal</span><span class="rule" aria-hidden="true"></span><span class="mono">Computable system</span></div>
          </section>
          <section class="mind-terminal" aria-label="Thought compiled into pseudocode">
            <div class="mind-label-row"><span class="mono">02 / Thought → Logic</span><span class="mono" data-mind-index>01 / 03</span></div>
            <p class="mind-thought" data-mind-note></p>
            <div class="mind-code">
              <div class="mind-code-head"><span class="mono">js / pseudocode</span><span class="mono">live type</span></div>
              <pre><code data-mind-code></code><span class="mind-caret" aria-hidden="true"></span></pre>
            </div>
            <div class="mind-output-row"><span class="mind-output" data-mind-output hidden></span></div>
          </section>
        </div>
        <footer class="mind-foot">
          <div class="mind-tabs" role="tablist" aria-label="Choose an animation chapter">
            <button type="button" role="tab" data-mind-tab="0" aria-selected="true" tabindex="0">01. EMPATHY</button>
            <button type="button" role="tab" data-mind-tab="1" aria-selected="false" tabindex="-1">02. PERCEPTION</button>
            <button type="button" role="tab" data-mind-tab="2" aria-selected="false" tabindex="-1">03. CURIOSITY</button>
          </div>
          <div class="mind-progress">
            <div class="mind-progress-track" aria-hidden="true"><span data-mind-progress></span></div>
            <div class="mind-progress-label"><span class="mono">Chapter progress</span><span class="mono" data-mind-progress-label>01 / 03 · 0%</span></div>
          </div>
        </footer>
      </article>
    </div>`;
}

function mindSlide() {
  return `
    <section class="slide" aria-labelledby="mindTitle">
      <div class="frame">
        ${crosses()}
        <div class="section-head reveal">
          <div>${pill("Psychology × Computer Science")}<h2 class="split" id="mindTitle">Where <b>human signals</b> compile into <em>thoughtful</em> <b>systems.</b></h2></div>
          <div>
            <p class="section-note">Three short chapters — empathy, perception, and curiosity — showing how understanding people becomes the logic behind good digital experiences.</p>
          </div>
        </div>
        ${mindCompilerCard()}
      </div>
    </section>`;
}

function pillarsSlide() {
  return `
    <section class="slide" aria-labelledby="pillarsTitle">
      <div class="frame">
        ${crosses()}
        <div class="section-head reveal">
          <div>${pill("Key pillars")}<h2 class="split" id="pillarsTitle">A few <em>starting points</em> to <b>explore.</b></h2></div>
          <p class="section-note">Community, writing, photography, and the web — each pillar opens straight into its own story.</p>
        </div>
        <div class="pillar-grid">
          ${pillars.map((item, i) => `
            <a class="pillar reveal d${i % 4}" href="${item.href}">
              <span class="cross tl" aria-hidden="true"></span>
              <span class="mono">${pad(i + 1)} / Pillar</span>
              <span class="pillar-arrow" aria-hidden="true">${ICON.arrow}</span>
              <strong>${item.title}</strong>
              <small>${item.note}</small>
              ${pill(item.detail)}
            </a>`).join("")}
        </div>
      </div>
    </section>`;
}

function closingSlide() {
  return `
    <section class="slide" aria-labelledby="closingTitle">
      <div class="frame closing-frame">
        ${crosses()}
        <div class="closing-glow" aria-hidden="true"></div>
        <span class="guide-h" style="top:12%" aria-hidden="true"></span>
        <span class="guide-h" style="bottom:12%" aria-hidden="true"></span>
        <span class="guide-v" style="left:10%" aria-hidden="true"></span>
        <span class="guide-v" style="right:10%" aria-hidden="true"></span>
        <span class="cross" style="top:calc(12% - 5px);left:calc(10% - 5px)" aria-hidden="true"></span>
        <span class="cross" style="top:calc(12% - 5px);right:calc(10% - 5px)" aria-hidden="true"></span>
        <span class="cross" style="bottom:calc(12% - 5px);left:calc(10% - 5px)" aria-hidden="true"></span>
        <span class="cross" style="bottom:calc(12% - 5px);right:calc(10% - 5px)" aria-hidden="true"></span>
        <div class="closing-inner reveal">
          <span class="mono">Closing statement</span>
          <h2 class="split" id="closingTitle"><b>Building</b> <em>thoughtful</em> <b>digital experiences.</b></h2>
          <p>Grounded in psychology, shaped by technology, and told through visual storytelling.</p>
          <div class="closing-pills">
            ${pill("Key focus · Human-centered tech")}
            ${linkPill("Let's connect", "#/contact")}
          </div>
          ${actionLink("Get in touch", "#/contact")}
        </div>
      </div>
    </section>`;
}

function homePage() {
  return heroSlide() + mindSlide() + pillarsSlide() + closingSlide();
}

/* ---------- ABOUT ---------- */
function aboutPage() {
  return `
    ${pageHead("About", "Exploring <em>human behavior</em> and <b>digital experiences.</b>", "People, patterns, and the things in between — a Digital Psychology student who builds, photographs, and writes.")}
    <section class="slide" aria-label="Profile">
      <div class="frame">
        ${crosses()}
        <div class="about-story">
          <figure class="portrait-frame reveal">
            ${crosses(["tl", "br"])}
            <div class="portrait-inner tint"><img src="assets/photography/frame-03.jpeg" alt="Portrait photography by Raffi"></div>
            <figcaption>${pill("Raffi, behind the lens")}<span class="mono">Bandung · Indonesia</span></figcaption>
          </figure>
          <div class="story-main reveal d1">
            <span class="mono">A short introduction</span>
            <p class="lead" style="margin-top:18px">Human psychology meets digital innovation and visual storytelling.</p>
            <p>Welcome to my portfolio, where human psychology meets digital innovation and visual storytelling. I am a Digital Psychology student at BINUS @Bandung University and a Google Student Ambassador 2026.</p>
            <p>I'm interested in understanding human behavior in digital environments and turning those insights into thoughtful experiences. Alongside that, I craft visual media, drive student engagement through technology, and host campus workshops that make digital tools feel approachable.</p>
            <p>Across psychology, communication, and creative production, I enjoy bridging technology with human-centric design.</p>
            <div class="story-tags">${pill("Digital Psychology")}${pill("Google Student Ambassador")}${pill("B29 · Bandung")}</div>
          </div>
        </div>
      </div>
    </section>
    <section class="slide" aria-labelledby="timelineTitle">
      <div class="frame">
        ${crosses()}
        <div class="section-head reveal">
          <div>${pill("Experience")}<h2 class="split" id="timelineTitle">Where I've been <em>showing up.</em></h2></div>
          <p class="section-note">Community, campus, studio, and print — a timeline of the roles that shape how I work.</p>
        </div>
        <div class="timeline">
          ${experiences.map((item, i) => `
            <article class="timeline-item reveal d${i % 4}">
              <span class="mono timeline-date">${item.date}</span>
              <div class="timeline-body">
                <div><h3>${item.title}</h3><span class="timeline-org">${item.organization}</span></div>
                <p>${item.description}</p>
              </div>
            </article>`).join("")}
        </div>
      </div>
    </section>
    <section class="slide" aria-labelledby="capTitle">
      <div class="frame">
        ${crosses()}
        <div class="section-head reveal">
          <div>${pill("Capabilities")}<h2 class="split" id="capTitle">A flexible <em>toolkit.</em></h2></div>
          <p class="section-note">Four disciplines that keep crossing paths in everything I make.</p>
        </div>
        <div class="toolkit-wrap">
          <div class="toolkit-grid" data-glass-folders></div>
          <p class="toolkit-hint mono">HOVER TO PEEK · CLICK FOLDER TO EXPAND SKILLS</p>
        </div>
      </div>
    </section>`;
}

/* ---------- WORKS ---------- */
function projectCard(project) {
  const index = Number(project.number) - 1;
  return `
    <a class="project-card glass reveal" href="#/project/${index}" data-filter="${project.filter}" aria-label="View case study: ${project.shortTitle}">
      <div class="project-media tint">
        <img src="${project.image}" alt="" loading="lazy">
        <div class="project-media-meta">${pill(`#${project.number}`)}<span class="info-pill" style="padding-left:12px">${project.year}</span></div>
      </div>
      <div class="project-body">
        <span class="mono">${project.category}</span>
        <h3>${project.shortTitle}</h3>
        <p>${project.summary}</p>
        <div class="project-foot"><span class="mono">${project.role}</span>${actionSpan("View Case Study")}</div>
      </div>
    </a>`;
}

function worksPage() {
  return `
    ${pageHead("Works", "Selected <b>work</b> &amp; <em>experience.</em>", "Four case studies across community, writing, and the web — each with its own story.")}
    <section class="slide" aria-label="Projects">
      <div class="frame">
        ${crosses()}
        <div class="filter-row" role="group" aria-label="Filter work">
          ${workFilters.map((filter, i) => `<button class="filter-pill ${i === 0 ? "active" : ""}" type="button" data-filter-button="${filter.key}" aria-pressed="${i === 0}">${filter.label}</button>`).join("")}
        </div>
        <div class="works-grid" id="worksGrid">${projects.map(projectCard).join("")}</div>
      </div>
    </section>`;
}

function certificateSlot(book, index) {
  return `
    <figure class="cert-slot reveal d${index}">
      <div class="cert-frame glass">
        ${crosses(["tl", "br"])}
        <div class="cert-empty"><span class="mono">Certificate ${pad(index + 1)}</span><strong>${book.title}</strong><code>${book.certificate}</code></div>
        <img src="${book.certificate}" alt="Certificate for ${book.title}" loading="lazy">
      </div>
      <figcaption><span class="mono">Showcase slot ${pad(index + 1)}</span><span class="mono">HPSBN</span></figcaption>
    </figure>`;
}

function detailPage(index) {
  const project = projects[index];
  if (!project) return notFoundPage();
  const next = projects[(index + 1) % projects.length];
  const writingDetails = project.books ? `
    <section class="slide" aria-labelledby="pubTitle">
      <div class="frame">
        ${crosses()}
        <div class="section-head reveal">
          <div>${pill("Printed & registered")}<h2 class="split" id="pubTitle">Two <em>selected works.</em></h2></div>
          <p class="section-note">Both anthologies were published by Penerbit Halo Adil Sejahtera with HPSBN registration.</p>
        </div>
        <div class="publication-grid">
          ${project.books.map((book, i) => `
            <article class="publication-card glass reveal d${i}">
              <span class="mono">${pad(i + 1)} / Anthology</span>
              <h3>“${book.title}”</h3>
              <dl>
                <div><dt class="mono">Event</dt><dd>${book.event}</dd></div>
                <div><dt class="mono">Date</dt><dd>${book.date}</dd></div>
                <div><dt class="mono">HPSBN</dt><dd>${book.registration}</dd></div>
              </dl>
            </article>`).join("")}
        </div>
        <div class="certificate-grid">${project.books.map(certificateSlot).join("")}</div>
      </div>
    </section>` : "";

  return `
    <section class="slide" aria-labelledby="detailTitle">
      <div class="frame page-head-frame">
        ${crosses()}
        <a class="info-pill back-link" href="#/works">${ICON.arrow}<span>Back to Works</span></a>
        <header class="detail-head">
          <div>${pill(`#${project.number} · ${project.category} · ${project.year}`)}</div>
          <h1 id="detailTitle">${project.title}</h1>
          <p>${project.summary}</p>
        </header>
        <div class="meta-strip">
          <div><span class="mono">Role</span><p>${project.role}</p></div>
          <div><span class="mono">Timeline</span><p>${project.timeline}</p></div>
          <div><span class="mono">Category</span><p>${project.category}</p></div>
          <div><span class="mono">Highlight</span><p>${project.highlight}</p></div>
        </div>
        <figure class="detail-visual glass reveal"><div class="tint"><img src="${project.image}" alt="${project.title}" loading="lazy"></div></figure>
        <section class="detail-story reveal">
          <span class="mono">The story</span>
          <div><h2 class="split">What this <em>work means.</em></h2><p>${project.overview}</p></div>
        </section>
      </div>
    </section>
    ${writingDetails}
    <section class="slide" aria-label="Next case study">
      <div class="frame" style="padding-top:56px;padding-bottom:56px">
        ${crosses()}
        <div class="detail-next">
          <div><span class="mono">Next case study</span><h2 class="split" style="margin-top:10px"><b>${next.title}</b></h2></div>
          ${actionLink("View Case Study", `#/project/${(index + 1) % projects.length}`)}
        </div>
      </div>
    </section>`;
}

/* ---------- PHOTOGRAPHY ---------- */
function photoTile(item, i) {
  return `
    <button class="photo-tile reveal" type="button" data-photo="${i}" data-category="${item.category}" aria-label="Inspect ${item.title}, ${item.category}">
      <img src="${item.image}" alt="" loading="lazy">
      <span class="photo-overlay">
        <span class="photo-top"><span class="mono">${pad(i + 1)} / ${pad(gallery.length)}</span></span>
        <span class="photo-bottom"><span><strong>${item.title}</strong><small>${item.category}</small></span><span class="photo-plus" aria-hidden="true">${ICON.plus}</span></span>
      </span>
    </button>`;
}

function photographyPage() {
  return `
    ${pageHead("Creative Photography · 2024–Now", "Composition, <em>light,</em> and <b>mood.</b>", "Dedicated to the art of visual storytelling through composition, precise lighting control, and mood curation — from commercial studio setups and portraiture to candid frames.")}
    <section class="slide" aria-label="Photography darkroom">
      <div class="frame">
        ${crosses()}
        <div class="filter-row" role="group" aria-label="Filter photographs">
          ${photoFilters.map((filter, i) => `<button class="filter-pill ${i === 0 ? "active" : ""}" type="button" data-photo-filter="${filter}" aria-pressed="${i === 0}">${filter}</button>`).join("")}
        </div>
        <div class="darkroom">${gallery.map(photoTile).join("")}</div>
        <div class="darkroom-note"><span class="mono">Darkroom · ${pad(gallery.length)} frames</span><span class="mono">Select a frame to inspect light &amp; mood</span></div>
      </div>
    </section>`;
}

/* ---------- CONTACT ---------- */
function contactPage() {
  selectedTopic = "";
  return `
    <section class="slide" aria-labelledby="contactTitle">
      <div class="frame contact-frame">
        ${crosses()}
        <div class="closing-glow" style="top:24%" aria-hidden="true"></div>
        <span class="guide-h" style="top:10%" aria-hidden="true"></span>
        <span class="guide-v" style="left:10%;bottom:54%" aria-hidden="true"></span>
        <span class="guide-v" style="right:10%;bottom:54%" aria-hidden="true"></span>
        <span class="cross" style="top:calc(10% - 5px);left:calc(10% - 5px)" aria-hidden="true"></span>
        <span class="cross" style="top:calc(10% - 5px);right:calc(10% - 5px)" aria-hidden="true"></span>
        <header class="contact-hero">
          ${pill("Contact · Open to collaborate")}
          <h1 class="split" id="contactTitle"><b>Let's create</b> something <em>impactful</em> <b>together.</b></h1>
          <p>Open for creative collaborations, tech community initiatives, visual media production, and digital psychology discussions.</p>
        </header>
        <div class="contact-layout">
          <div class="contact-cards">
            ${contactItems.map((item, i) => `
              <button type="button" class="copy-card glass reveal d${i % 4}" data-copy-value="${item.value}" aria-label="Copy ${item.label}: ${item.value}">
                <span class="copy-icon" aria-hidden="true">${ICON.copy}</span>
                <span class="mono">${item.label}</span>
                <strong>${item.value}</strong>
                <span class="copy-tooltip" aria-live="polite">Click to copy</span>
              </button>`).join("")}
          </div>
          <section class="topic-panel glass reveal d1" aria-labelledby="topicTitle">
            <span class="mono">A good place to start</span>
            <h2 class="split" id="topicTitle">What are we <em>building?</em></h2>
            <div class="topic-tags" role="group" aria-label="Choose a collaboration topic">
              ${topics.map(topic => `<button type="button" class="topic-tag" data-topic="${topic}" aria-pressed="false">${topic}</button>`).join("")}
            </div>
            <p class="topic-hint" aria-live="polite">Choose a topic to add it to your email subject.</p>
            ${actionLink("Send Email", `mailto:${email}?subject=${encodeURIComponent("Collaboration inquiry")}`, "send-email")}
          </section>
        </div>
      </div>
    </section>`;
}

function notFoundPage() {
  return `
    <section class="slide">
      <div class="frame not-found">
        ${crosses()}
        ${pill("404 · Signal lost")}
        <h1 class="split"><em>Oops.</em> <b>Nothing here.</b></h1>
        ${actionLink("Back home", "#/home")}
      </div>
    </section>`;
}

/* =========================================================================
   Routing & navigation
   ========================================================================= */
function parseRoute() {
  const parts = window.location.hash.replace(/^#\/?/, "").split("/").filter(Boolean);
  let page = parts[0] || "home";
  if (page === "playground") page = "photography";
  return { page, id: parts[1] };
}

function positionIndicator(page) {
  const active = nav.querySelector(`[data-route="${page}"]`);
  if (!active || getComputedStyle(indicator).display === "none") {
    if (!active) indicator.style.width = "0px";
    return;
  }
  indicator.style.width = `${active.offsetWidth}px`;
  indicator.style.transform = `translateX(${active.offsetLeft}px)`;
}

function setMenu(open) {
  nav.classList.toggle("open", open);
  menuToggle.setAttribute("aria-expanded", String(open));
  menuToggle.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
}

function updateNavigation(page) {
  nav.querySelectorAll("[data-route]").forEach(link => {
    const isActive = link.dataset.route === page;
    link.classList.toggle("active", isActive);
    if (isActive) link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
  });
  positionIndicator(page);
  setMenu(false);
}

function currentNavPage() {
  const { page } = parseRoute();
  return page === "project" ? "works" : page;
}

function navigate() {
  const { page, id } = parseRoute();
  const renderer = page === "project"
    ? () => detailPage(Number(id))
    : ({ home: homePage, about: aboutPage, works: worksPage, photography: photographyPage, contact: contactPage }[page] || notFoundPage);
  app.classList.remove("page-entering");
  app.classList.add("page-leaving");
  updateNavigation(currentNavPage());
  window.clearTimeout(navigationTimer);
  window.clearTimeout(enterTimer);
  navigationTimer = window.setTimeout(() => {
    if (window.destroyMindCompiler) window.destroyMindCompiler();
    if (window.destroyGlassFolders) window.destroyGlassFolders();
    window.scrollTo({ top: 0, behavior: "auto" });
    app.innerHTML = renderer();
    app.classList.remove("page-leaving");
    app.classList.add("page-entering");
    bindPageInteractions();
    enterTimer = window.setTimeout(() => app.classList.remove("page-entering"), reduceMotion.matches ? 1 : 750);
  }, reduceMotion.matches ? 0 : 200);
}

/* =========================================================================
   Page interactions
   ========================================================================= */
function setupReveal() {
  if (revealObserver) revealObserver.disconnect();
  const items = app.querySelectorAll(".reveal");
  if (reduceMotion.matches || !("IntersectionObserver" in window)) {
    items.forEach(item => item.classList.add("is-in"));
    return;
  }
  revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-in");
      revealObserver.unobserve(entry.target);
    });
  }, { threshold: 0.08, rootMargin: "0px 0px -4% 0px" });
  items.forEach(item => revealObserver.observe(item));
}

function setPressed(buttons, selected) {
  buttons.forEach(item => {
    const isSelected = item === selected;
    item.classList.toggle("active", isSelected);
    item.setAttribute("aria-pressed", String(isSelected));
  });
}

function bindPageInteractions() {
  const mindCompiler = app.querySelector("[data-mind-compiler]");
  if (mindCompiler && window.initMindCompiler) window.initMindCompiler(mindCompiler);

  const folderMount = app.querySelector("[data-glass-folders]");
  if (folderMount && window.mountGlassFolders) window.mountGlassFolders(folderMount, capabilities);

  app.querySelectorAll("img").forEach(img => {
    img.addEventListener("error", () => {
      if (img.closest(".cert-frame")) { img.hidden = true; return; }
      img.src = photoPlaceholder;
    }, { once: true });
  });

  setupReveal();

  // Works filter
  const workButtons = app.querySelectorAll("[data-filter-button]");
  workButtons.forEach(button => {
    button.addEventListener("click", () => {
      const filter = button.dataset.filterButton;
      setPressed(workButtons, button);
      app.querySelectorAll(".project-card").forEach(card => {
        card.hidden = filter !== "all" && card.dataset.filter !== filter;
        if (!card.hidden) card.classList.add("is-in");
      });
    });
  });

  // Photography filter
  const photoButtons = app.querySelectorAll("[data-photo-filter]");
  photoButtons.forEach(button => {
    button.addEventListener("click", () => {
      const filter = button.dataset.photoFilter;
      setPressed(photoButtons, button);
      app.querySelectorAll(".photo-tile").forEach(tile => {
        tile.hidden = filter !== "All Frames" && tile.dataset.category !== filter;
        if (!tile.hidden) tile.classList.add("is-in");
      });
    });
  });

  app.querySelectorAll(".photo-tile").forEach(tile => {
    tile.addEventListener("click", () => openPhoto(Number(tile.dataset.photo), tile));
  });

  // 1-click copy
  app.querySelectorAll("[data-copy-value]").forEach(button => {
    let resetTimer;
    button.addEventListener("click", async () => {
      const tooltip = button.querySelector(".copy-tooltip");
      const icon = button.querySelector(".copy-icon");
      try {
        await navigator.clipboard.writeText(button.dataset.copyValue);
        tooltip.textContent = "Copied to clipboard";
        icon.innerHTML = ICON.check;
        button.classList.add("copied");
      } catch {
        tooltip.textContent = "Copy unavailable — select the text";
      }
      window.clearTimeout(resetTimer);
      resetTimer = window.setTimeout(() => {
        tooltip.textContent = "Click to copy";
        icon.innerHTML = ICON.copy;
        button.classList.remove("copied");
      }, 2200);
    });
  });

  // Topic → mailto
  app.querySelectorAll("[data-topic]").forEach(button => {
    button.addEventListener("click", () => {
      selectedTopic = selectedTopic === button.dataset.topic ? "" : button.dataset.topic;
      app.querySelectorAll("[data-topic]").forEach(item => {
        const selected = item.dataset.topic === selectedTopic;
        item.classList.toggle("selected", selected);
        item.setAttribute("aria-pressed", String(selected));
      });
      const subject = selectedTopic ? `${selectedTopic} — Collaboration inquiry` : "Collaboration inquiry";
      app.querySelector(".send-email").href = `mailto:${email}?subject=${encodeURIComponent(subject)}`;
      app.querySelector(".topic-hint").textContent = selectedTopic ? `Email subject: ${subject}` : "Choose a topic to add it to your email subject.";
    });
  });
}

/* =========================================================================
   Lightbox
   ========================================================================= */
function openPhoto(index, trigger) {
  if (!gallery[index]) return;
  const visible = Array.from(app.querySelectorAll(".photo-tile:not([hidden])")).map(tile => Number(tile.dataset.photo));
  const sequence = visible.length ? visible : gallery.map((_, i) => i);
  let position = Math.max(0, sequence.indexOf(index));

  const lightbox = document.createElement("div");
  lightbox.className = "lightbox";
  lightbox.setAttribute("role", "dialog");
  lightbox.setAttribute("aria-modal", "true");
  lightbox.innerHTML = `
    <div class="lightbox-panel">
      <button class="round-btn lightbox-close" type="button" aria-label="Close viewer">${ICON.close}</button>
      <figure class="lightbox-figure"><img class="lightbox-image" alt=""></figure>
      <aside class="lightbox-notes">
        <span class="lightbox-category"></span>
        <h2 class="lightbox-title"></h2>
        <dl>
          <div><dt class="mono">Lighting</dt><dd data-note="lighting"></dd></div>
          <div><dt class="mono">Mood</dt><dd data-note="mood"></dd></div>
          <div><dt class="mono">Story</dt><dd data-note="story"></dd></div>
        </dl>
        <div class="lightbox-controls">
          <span class="mono lightbox-count"></span>
          <div class="lightbox-steps">
            <button class="round-btn prev" type="button" aria-label="Previous photo">${ICON.arrow}</button>
            <button class="round-btn next" type="button" aria-label="Next photo">${ICON.arrow}</button>
          </div>
        </div>
      </aside>
    </div>`;
  document.body.append(lightbox);
  document.body.classList.add("lightbox-open");

  const image = lightbox.querySelector(".lightbox-image");
  const update = () => {
    const item = gallery[sequence[position]];
    image.style.animation = "none";
    void image.offsetWidth;
    image.style.animation = "";
    image.onerror = () => { image.onerror = null; image.src = photoPlaceholder; };
    image.src = item.image;
    image.alt = `${item.title} — ${item.category}`;
    lightbox.querySelector(".lightbox-category").innerHTML = pill(item.category);
    lightbox.querySelector(".lightbox-title").textContent = item.title;
    ["lighting", "mood", "story"].forEach(key => { lightbox.querySelector(`[data-note="${key}"]`).textContent = item[key]; });
    lightbox.querySelector(".lightbox-count").textContent = `${pad(position + 1)} / ${pad(sequence.length)}`;
    lightbox.setAttribute("aria-label", `${item.title} photo details`);
  };
  const step = direction => {
    position = (position + direction + sequence.length) % sequence.length;
    update();
  };
  const close = () => {
    lightbox.remove();
    document.body.classList.remove("lightbox-open");
    document.removeEventListener("keydown", onKeyDown);
    if (trigger) trigger.focus();
  };
  const onKeyDown = event => {
    if (event.key === "Escape") close();
    else if (event.key === "ArrowRight") step(1);
    else if (event.key === "ArrowLeft") step(-1);
    else if (event.key === "Tab") {
      const focusables = Array.from(lightbox.querySelectorAll("button"));
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
    }
  };

  update();
  lightbox.querySelector(".lightbox-close").addEventListener("click", close);
  lightbox.querySelector(".prev").addEventListener("click", () => step(-1));
  lightbox.querySelector(".next").addEventListener("click", () => step(1));
  lightbox.addEventListener("click", event => { if (event.target === lightbox) close(); });
  document.addEventListener("keydown", onKeyDown);
  lightbox.querySelector(".lightbox-close").focus();
}

/* =========================================================================
   Global listeners
   ========================================================================= */
menuToggle.addEventListener("click", () => setMenu(!nav.classList.contains("open")));
document.addEventListener("click", event => {
  if (nav.classList.contains("open") && !event.target.closest("#siteNav, #menuToggle")) setMenu(false);
});
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && nav.classList.contains("open")) { setMenu(false); menuToggle.focus(); }
});
window.addEventListener("resize", () => positionIndicator(currentNavPage()));
window.addEventListener("scroll", () => header.classList.toggle("is-scrolled", window.scrollY > 12), { passive: true });
window.addEventListener("hashchange", navigate);
if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => positionIndicator(currentNavPage()));
document.querySelector("#year").textContent = new Date().getFullYear();

/* =========================================================================
   Boot curtain
   ========================================================================= */
function boot() {
  const loader = document.querySelector("#loader");
  const skip = document.querySelector("#loaderSkip");
  const progress = document.querySelector("#loaderProgress");
  const progressTrack = loader.querySelector(".progress-track");
  const percent = document.querySelector("#loaderPercent");
  const status = document.querySelector("#loaderStatus");
  const previewEveryRefresh = false;

  if ((!previewEveryRefresh && sessionStorage.getItem("portfolio-booted") === "yes") || reduceMotion.matches) {
    loader.remove();
    document.body.classList.remove("is-booting");
    navigate();
    return;
  }
  if (!previewEveryRefresh) sessionStorage.setItem("portfolio-booted", "yes");

  // ~3.2s organic pacing: each stage eases in, then breathes briefly before the next.
  const stages = [
    { start: 0, end: 1000, moveUntil: 780, from: 0, to: 32, message: "INITIALIZING INTERFACE" },
    { start: 1000, end: 2000, moveUntil: 1780, from: 32, to: 68, message: "CALIBRATING VISUALS" },
    { start: 2000, end: 2750, moveUntil: 2580, from: 68, to: 91, message: "COMPOSING LAYOUT" },
    { start: 2750, end: 3200, moveUntil: 3200, from: 91, to: 100, message: "READY" }
  ];
  const progressDuration = 3200;
  const start = performance.now();
  let animationFrame;
  let dismissTimer;
  let isDismissing = false;

  const updateProgress = value => {
    progress.style.width = `${value}%`;
    percent.textContent = pad(value);
    progressTrack.setAttribute("aria-valuenow", String(value));
  };
  const dismiss = () => {
    if (isDismissing) return;
    isDismissing = true;
    cancelAnimationFrame(animationFrame);
    window.clearTimeout(dismissTimer);
    status.textContent = "READY";
    updateProgress(100);
    loader.classList.add("loader-done");
    navigate();
    window.setTimeout(() => document.body.classList.remove("is-booting"), 320);
    window.setTimeout(() => loader.remove(), 1200);
  };
  skip.addEventListener("click", dismiss);

  const tick = now => {
    const elapsed = Math.min(now - start, progressDuration);
    const stage = stages.find(item => elapsed < item.end) || stages[stages.length - 1];
    const movement = Math.min(1, (elapsed - stage.start) / (stage.moveUntil - stage.start));
    const eased = 1 - Math.pow(1 - movement, 3);
    updateProgress(Math.round(stage.from + (stage.to - stage.from) * eased));
    if (status.textContent !== stage.message) status.textContent = stage.message;
    if (elapsed < progressDuration) animationFrame = requestAnimationFrame(tick);
    else dismissTimer = window.setTimeout(dismiss, 500); // brief hold at 100%
  };
  animationFrame = requestAnimationFrame(tick);
}

boot();
