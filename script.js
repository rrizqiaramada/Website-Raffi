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
    highlight: "MIND_COMPILER.app canvas animation",
    summary: "A personal interactive platform bringing Digital Psychology together with a retro-modern OS interface.",
    overview: "Designed and developed a centralized interactive platform combining Digital Psychology concepts, retro-modern OS UI, and custom canvas animations in MIND_COMPILER.app.",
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
  { date: "2025–Now", title: "Marketing Part Timer", organization: "BINUS @Bandung", description: "Campus promotion, public communication, and student engagement initiatives." },
  { date: "2024–Present", title: "Photographer", organization: "MotionPic Studio", description: "Commercial studio setups, portraiture, lighting control, and creative visual media production." },
  { date: "2026", title: "Published Author (Penulis Terpilih)", organization: "Halo Penulis Group", description: "National writing competition awardee with HPSBN-registered print anthologies." }
];

const capabilities = [
  { title: "Digital Psychology & HCI", items: ["Human behavior", "Digital experience", "Human-computer interaction"] },
  { title: "Web & Interactive Tech", items: ["HTML · CSS · JavaScript", "Interactive interfaces", "Canvas animation"] },
  { title: "Visual Media & Photography", items: ["Portraiture & studio lighting", "Visual storytelling", "Photo editing"] },
  { title: "Creative Writing & Public Comms", items: ["Published writing", "Workshop hosting", "Campus communication"] }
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
  { label: "EMAIL", value: email },
  { label: "PHONE / WHATSAPP", value: "+62 811-2128-039" },
  { label: "SOCIAL MEDIA", value: "@muhammadrrafy" },
  { label: "WEBSITE", value: "rrizqiaramada.github.io/Website-Raffi" }
];
const colors = ["yellow", "mint", "pink", "blue"];
const app = document.querySelector("#app");
const nav = document.querySelector("#windowNav");
const menuToggle = document.querySelector("#menuToggle");
const indicator = nav.querySelector(".active-indicator");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
const photoPlaceholder = "data:image/svg+xml;charset=UTF-8," + encodeURIComponent(
  "<svg xmlns='http://www.w3.org/2000/svg' width='800' height='600'><rect width='100%' height='100%' fill='#f1eee8'/><path d='M0 500L250 220l150 130 130-100 270 250' fill='none' stroke='#d8d1c5' stroke-width='12'/></svg>"
);
let navigationTimer;
let enterTimer;
let activePhotoIndex = 0;
let selectedTopic = "";

function pageHeading(kicker, title, note = "") {
  return `<div class="page-heading"><span class="eyebrow">${kicker}</span><h1>${title}</h1>${note ? `<p class="hand-note">${note}</p>` : ""}</div>`;
}

function mindCompilerWindow() {
  return `
    <section class="mind-compiler page-pad" data-mind-compiler aria-label="Psychology meets computer science">
      <div class="mind-window">
        <header class="mind-titlebar">
          <div class="mind-app-title">
            <span class="mind-app-icon" aria-hidden="true">MC</span>
            <span>MIND_COMPILER.app <span class="mind-title-sub">— Psychology × Computer Science</span></span>
          </div>
          <span class="mind-live"><i aria-hidden="true">●</i> LIVE LOOP</span>
          <button class="mind-toggle" type="button" data-mind-toggle aria-pressed="false" aria-label="Play animation">Play <span aria-hidden="true">▶</span></button>
        </header>
        <div class="mind-panels">
          <section class="mind-visual-panel" aria-label="Synapse to circuit animation">
            <div class="mind-panel-heading"><span>01 / SIGNAL MAP</span><span data-mind-phase>ORGANIC SIGNAL</span></div>
            <div class="mind-canvas-frame">
              <canvas data-mind-canvas role="img" aria-label="Animated diagram of thought becoming a circuit"></canvas>
              <canvas class="mind-canvas-transition" data-mind-transition aria-hidden="true"></canvas>
            </div>
            <div class="mind-visual-caption"><span class="mind-caption-dot"></span> HUMAN SIGNAL <span class="mind-caption-arrow">→</span> COMPUTABLE SYSTEM</div>
          </section>
          <section class="mind-terminal" aria-label="Thought compiled into pseudocode">
            <div class="mind-terminal-heading"><span>02 / THOUGHT → LOGIC</span><span data-mind-index>01 / 03</span></div>
            <p class="mind-thought" data-mind-note></p>
            <div class="mind-code-card">
              <div class="mind-code-heading"><span>JS / PSEUDOCODE</span><span>LIVE TYPE</span></div>
              <pre class="mind-code-block"><code data-mind-code></code><span class="mind-caret" aria-hidden="true"></span></pre>
            </div>
            <div class="mind-output-row"><span class="mind-output" data-mind-output hidden></span></div>
          </section>
        </div>
        <footer class="mind-control-bar">
          <div class="mind-chapter-tabs" role="tablist" aria-label="Choose an animation chapter">
            <button type="button" role="tab" data-mind-tab="0" aria-selected="true" tabindex="0">01. EMPATHY</button>
            <button type="button" role="tab" data-mind-tab="1" aria-selected="false" tabindex="-1">02. PERCEPTION</button>
            <button type="button" role="tab" data-mind-tab="2" aria-selected="false" tabindex="-1">03. CURIOSITY</button>
          </div>
          <div class="mind-progress-wrap">
            <div class="mind-progress-track" aria-hidden="true"><span data-mind-progress></span></div>
            <div class="mind-progress-label"><span>CHAPTER PROGRESS</span><span data-mind-progress-label>01 / 03 · 0%</span></div>
          </div>
        </footer>
      </div>
    </section>
  `;
}

function pillarCard(title, detail, href, tone, number) {
  return `<a class="pillar-card ${tone}" href="${href}"><span class="mono">0${number} / QUICK JUMP</span><strong>${title}</strong><small>${detail}</small><span class="pillar-arrow" aria-hidden="true">↗</span></a>`;
}

function homePage() {
  return `
    <section class="home-hero page-pad">
      <span class="scribble sticker sticker-top">Curious by nature ✳</span>
      <span class="scribble sticker sticker-side">B29 · Bandung</span>
      <span class="shape-sticker star-sticker" aria-hidden="true">✳</span>
      <p class="eyebrow hero-label">Digital Psychology — BINUS University @Bandung (B29)</p>
      <h1 class="hero-name">MUHAMMAD RAFFI<br><span>RIZQIARAMADA</span></h1>
      <p class="hero-tagline">Exploring the space between <mark>human behavior</mark>,<br class="desktop-break"> technology, and digital experiences.</p>
      <div class="hero-actions"><a class="ink-button" href="#/works">Explore My Work <span>↗</span></a><a class="text-link" href="#/about">About Me ↓</a></div>
      <span class="hero-index mono">PORTFOLIO / 2026</span>
    </section>
    ${mindCompilerWindow()}
    <section class="home-pillars page-pad">
      <div class="section-topline"><span class="eyebrow">A FEW OPEN TABS</span><span class="mono">PICK A STARTING POINT</span></div>
      <div class="pillar-grid">
        ${pillarCard("Google Student Ambassador", "(2026)", "#/project/0", "yellow-note", 1)}
        ${pillarCard("Published Works", "(2025–2026)", "#/project/1", "pink-note", 2)}
        ${pillarCard("Creative Photography", "(2024–Now)", "#/playground", "mint-note", 3)}
        ${pillarCard("Personal Website & Tech", "Interactive web", "#/project/2", "blue-note", 4)}
      </div>
    </section>
    <section class="talk-section page-pad ruled-section home-talk">
      <span class="eyebrow">HAVE A GOOD ONE IN MIND?</span><span class="smiley" aria-hidden="true">☺</span>
      <h2>LET'S TALK<span class="title-period">.</span></h2>
      <p class="hand-note">A small hello can start something good.</p><a class="ink-button" href="#/contact">Get in touch <span>↗</span></a>
    </section>
  `;
}

function aboutPage() {
  return `
    <section class="subpage page-pad about-page">
      ${pageHeading("THE PERSON BEHIND THE PIXELS", "ABOUT", "People, patterns, and the things in between.")}
      <section class="about-story ruled-section">
        <div class="story-aside">
          <span class="outline-label">a short introduction</span>
          <figure class="polaroid story-photo"><span class="tape" aria-hidden="true"></span><img src="assets/photography/frame-03.jpeg" alt="Portrait photography by Raffi"><figcaption class="photo-caption">Raffi, behind the lens<small>BANDUNG · INDONESIA</small></figcaption></figure>
          <span class="scribble">a student of people<br>& little details</span>
        </div>
        <div class="story-main">
          <h2>HUMAN BEHAVIOR<br>MEETS DIGITAL INNOVATION.</h2>
          <p>Welcome to my portfolio, where human psychology meets digital innovation and visual storytelling. I am a Digital Psychology student at BINUS @Bandung University and a Google Student Ambassador 2026.</p>
          <p>I’m interested in understanding human behavior in digital environments and turning those insights into thoughtful experiences. Alongside that, I craft visual media, drive student engagement through technology, and host campus workshops that make digital tools feel approachable.</p>
          <p>Across psychology, communication, and creative production, I enjoy bridging technology with human-centric design.</p>
        </div>
      </section>
      <section class="timeline-section ruled-section">
        <span class="eyebrow">EXPERIENCE, IN TIME</span><h2>WHERE I'VE BEEN SHOWING UP</h2>
        <div class="timeline">${experiences.map((item, i) => `<article class="timeline-item ${colors[i]}"><span class="mono timeline-date">${item.date}</span><h3>${item.title}</h3><span class="timeline-org">${item.organization}</span><p>${item.description}</p></article>`).join("")}</div>
      </section>
      <section class="capabilities-section">
        <span class="eyebrow">A FLEXIBLE TOOLKIT</span><h2>CORE CAPABILITIES</h2>
        <div class="capability-grid">${capabilities.map((group, i) => `<article class="capability-note ${colors[i]}"><span class="mono">0${i + 1} / CAPABILITY</span><h3>${group.title}</h3><ul>${group.items.map(item => `<li>${item}</li>`).join("")}</ul></article>`).join("")}</div>
      </section>
    </section>
  `;
}

const workFilters = [
  { key: "all", label: "ALL" },
  { key: "community", label: "COMMUNITY & TECH" },
  { key: "writing", label: "PUBLISHED WRITING" },
  { key: "web", label: "WEB & CAMPUS" }
];

function projectCard(project) {
  return `
    <article class="folder-card work-folder" data-filter="${project.filter}">
      <span class="folder-tab">#${project.number} · ${project.year}</span>
      <div class="folder-info"><div><span class="eyebrow">${project.category}</span><h3>${project.shortTitle}</h3></div><span class="folder-arrow" aria-hidden="true">↗</span></div>
      <p>${project.summary}</p>
      <a class="folder-open" href="#/project/${Number(project.number) - 1}">Open Case Study <span aria-hidden="true">→</span></a>
    </article>
  `;
}

function worksPage() {
  return `
    <section class="subpage page-pad works-page">
      ${pageHeading("SELECTED WORK & EXPERIENCE", "WORKS", "Four folders, each with a different story.")}
      <div class="filter-row" role="group" aria-label="Filter work">
        ${workFilters.map((filter, i) => `<button class="filter-pill ${i === 0 ? "active" : ""}" type="button" data-filter-button="${filter.key}" aria-pressed="${i === 0}">${filter.label}</button>`).join("")}
      </div>
      <div class="works-grid" id="worksGrid">${projects.map(projectCard).join("")}</div>
    </section>
  `;
}

function certificateSlot(book, index) {
  return `<figure class="certificate-slot"><img alt="Certificate for ${book.title}" loading="lazy"><figcaption><span class="mono">CERTIFICATE 0${index + 1} / IMAGE SLOT</span><strong>${book.title}</strong><code>${book.certificate}</code></figcaption></figure>`;
}

function detailPage(index) {
  const project = projects[index];
  if (!project) return notFoundPage();
  const writingDetails = project.books ? `
    <section class="publication-section ruled-section">
      <span class="eyebrow">PRINTED & REGISTERED</span><h2>TWO SELECTED WORKS</h2>
      <div class="publication-grid">${project.books.map((book, i) => `<article class="publication-card"><span class="mono">0${i + 1} / ANTHOLOGY</span><h3>“${book.title}”</h3><p>${book.event}</p><p>${book.date}</p><p>HPSBN ${book.registration}</p></article>`).join("")}</div>
      <div class="certificate-grid">${project.books.map(certificateSlot).join("")}</div>
    </section>` : "";
  return `
    <article class="subpage page-pad detail-page">
      <a class="back-link" href="#/works">← Back to Works</a>
      <div class="detail-heading"><span class="eyebrow">#${project.number} · ${project.category} · ${project.year}</span><h1>${project.title}</h1><p>${project.summary}</p></div>
      <div class="detail-meta">
        <div class="note-card yellow-note"><span class="mono">ROLE</span><p>${project.role}</p></div>
        <div class="note-card mint-note"><span class="mono">TIMELINE</span><p>${project.timeline}</p></div>
        <div class="note-card pink-note"><span class="mono">CATEGORY</span><p>${project.category}</p></div>
        <div class="note-card blue-note"><span class="mono">HIGHLIGHT</span><p>${project.highlight}</p></div>
      </div>
      <figure class="detail-visual"><img src="${project.image}" alt="${project.title}" loading="lazy"></figure>
      <section class="detail-story"><span class="eyebrow">THE STORY</span><h2>WHAT THIS WORK MEANS</h2><p>${project.overview}</p></section>
      ${writingDetails}
      <a class="next-project ink-button" href="#/project/${(index + 1) % projects.length}">Next case study <span>↗</span></a>
    </article>
  `;
}

function folderCard(category, index) {
  const items = gallery
    .map((item, photoIndex) => ({ ...item, photoIndex }))
    .filter(item => item.category === category);
  const art = ["aurora", "ember", "verdant"][index];
  return `
    <article class="glass-folder glass-folder-${art}" data-folder-category="${category}" tabindex="0" role="button" aria-expanded="false" aria-label="Open ${category} folder">
      <span class="glass-folder-shadow" aria-hidden="true"></span>
      <div class="folder-back" aria-hidden="true">
        <span class="folder-art"></span>
      </div>
      <div class="folder-files">
        ${items.map((item, fileIndex) => `
          <button class="folder-file" type="button" data-photo="${item.photoIndex}" data-category="${item.category}" style="--file-index:${fileIndex}" aria-label="Inspect ${item.title}">
            <img src="${item.image}" alt="" loading="lazy">
            <span><strong>${item.title}</strong><small>${item.category}</small></span>
          </button>
        `).join("")}
      </div>
      <div class="folder-front">
        <span class="folder-meta">${String(index + 1).padStart(2, "0")} / COLLECTION</span>
        <strong>${category}</strong>
        <span class="folder-count">${items.length} frames</span>
      </div>
      <span class="folder-action" aria-hidden="true">＋</span>
    </article>`;
}

function playgroundPage() {
  return `
    <section class="subpage page-pad playground-page">
      ${pageHeading("PHOTOGRAPHY · 2024–NOW", "PLAYGROUND", "Dedicated to the art of visual storytelling through composition, precise lighting control, and mood curation — from commercial studio setups and portraiture to candid frames.")}
      <div class="filter-row photo-filter-row" role="group" aria-label="Filter photographs">
        ${photoFilters.map((filter, i) => `<button class="filter-pill ${i === 0 ? "active" : ""}" type="button" data-photo-filter="${filter}" aria-pressed="${i === 0}">${filter}</button>`).join("")}
      </div>
      <div class="playground-board playground-folders">
        ${photoFilters.slice(1).map((category, index) => folderCard(category, index)).join("")}
      </div>
      <p class="folder-help"><span aria-hidden="true">↗</span> Hover to lean · Click to open · Choose a frame to inspect</p>
    </section>
  `;
}

function contactPage() {
  selectedTopic = "";
  return `
    <section class="subpage page-pad contact-page">
      ${pageHeading("A COLLABORATION HUB", "LET'S WORK", "Open for creative collaborations, tech community initiatives, visual media production, and digital psychology discussions.")}
      <div class="contact-layout">
        <div class="contact-card-grid">${contactItems.map((item, i) => `<button type="button" class="contact-copy-card ${colors[i]}" data-copy-value="${item.value}" aria-label="Copy ${item.label}: ${item.value}"><span class="mono">${item.label}</span><strong>${item.value}</strong><span class="copy-tooltip" aria-live="polite">Click to copy</span></button>`).join("")}</div>
        <section class="topic-card ruled-section">
          <span class="eyebrow">A GOOD PLACE TO START</span><h2>WHAT ARE WE BUILDING?</h2>
          <div class="topic-tags" role="group" aria-label="Choose a collaboration topic">
            ${["Creative Collab", "Tech Workshop", "Photography", "Digital Psychology"].map((topic, i) => `<button type="button" class="topic-tag ${colors[i]}" data-topic="${topic}" aria-pressed="false">${topic}</button>`).join("")}
          </div>
          <p class="topic-hint" aria-live="polite">Choose a topic to add it to your email subject.</p>
          <a class="ink-button send-email" href="mailto:${email}?subject=${encodeURIComponent("Collaboration inquiry")}">Send Email <span>↗</span></a>
        </section>
      </div>
    </section>
  `;
}

function notFoundPage() {
  return `<section class="subpage page-pad not-found">${pageHeading("THAT PAGE IS A LITTLE LOST", "OOPS!")}<a class="ink-button" href="#/home">Back home <span>↗</span></a></section>`;
}

function parseRoute() {
  const parts = window.location.hash.replace(/^#\/?/, "").split("/").filter(Boolean);
  return { page: parts[0] || "home", id: parts[1] };
}

function updateNavigation(page) {
  const active = nav.querySelector(`[data-route="${page}"]`);
  nav.querySelectorAll("[data-route]").forEach(link => {
    const isActive = link === active;
    link.classList.toggle("active", isActive);
    if (isActive) link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
  });
  if (active) {
    const wasHidden = getComputedStyle(nav).display === "none";
    if (wasHidden) nav.classList.add("open");
    indicator.style.width = `${active.offsetWidth}px`;
    indicator.style.transform = `translateX(${active.offsetLeft}px)`;
    if (wasHidden) nav.classList.remove("open");
  }
  nav.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.innerHTML = "MENU <span>＋</span>";
}

function navigate() {
  const { page, id } = parseRoute();
  const renderer = page === "project"
    ? () => detailPage(Number(id))
    : ({ home: homePage, about: aboutPage, works: worksPage, playground: playgroundPage, contact: contactPage }[page] || notFoundPage);
  app.classList.remove("page-entering");
  app.classList.add("page-leaving");
  updateNavigation(page === "project" ? "works" : page);
  window.clearTimeout(navigationTimer);
  window.clearTimeout(enterTimer);
  navigationTimer = window.setTimeout(() => {
    if (window.destroyMindCompiler) window.destroyMindCompiler();
    window.scrollTo({ top: 0, behavior: "auto" });
    app.innerHTML = renderer();
    app.classList.remove("page-leaving");
    app.classList.add("page-entering");
    bindPageInteractions();
    enterTimer = window.setTimeout(() => app.classList.remove("page-entering"), reduceMotion.matches ? 1 : 700);
  }, reduceMotion.matches ? 0 : 180);
}

function bindPageInteractions() {
  const mindCompiler = app.querySelector("[data-mind-compiler]");
  if (mindCompiler && window.initMindCompiler) window.initMindCompiler(mindCompiler);

  app.querySelectorAll("img").forEach(img => {
    img.addEventListener("error", () => {
      if (img.closest(".certificate-slot")) {
        img.hidden = true;
        return;
      }
      img.src = photoPlaceholder;
    }, { once: true });
  });

  app.querySelectorAll("[data-filter-button]").forEach(button => {
    button.addEventListener("click", () => {
      const filter = button.dataset.filterButton;
      app.querySelectorAll("[data-filter-button]").forEach(item => {
        const selected = item === button;
        item.classList.toggle("active", selected);
        item.setAttribute("aria-pressed", String(selected));
      });
      app.querySelectorAll(".work-folder").forEach(card => {
        card.hidden = filter !== "all" && card.dataset.filter !== filter;
      });
    });
  });

  app.querySelectorAll("[data-photo-filter]").forEach(button => {
    button.addEventListener("click", () => {
      const filter = button.dataset.photoFilter;
      app.querySelectorAll("[data-photo-filter]").forEach(item => {
        const selected = item === button;
        item.classList.toggle("active", selected);
        item.setAttribute("aria-pressed", String(selected));
      });
      app.querySelectorAll(".glass-folder").forEach(folder => {
        folder.hidden = filter !== "All Frames" && folder.dataset.folderCategory !== filter;
        if (folder.hidden) {
          folder.classList.remove("open");
          folder.setAttribute("aria-expanded", "false");
        }
      });
    });
  });

  app.querySelectorAll(".glass-folder").forEach(folder => {
    const toggleFolder = () => {
      const isOpen = folder.classList.toggle("open");
      folder.setAttribute("aria-expanded", String(isOpen));
    };
    folder.addEventListener("click", event => {
      if (!event.target.closest(".folder-file")) toggleFolder();
    });
    folder.addEventListener("keydown", event => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        toggleFolder();
      }
      if (event.key === "Escape") {
        folder.classList.remove("open");
        folder.setAttribute("aria-expanded", "false");
      }
    });
  });

  app.querySelectorAll(".folder-file").forEach(button => {
    button.addEventListener("click", event => {
      event.stopPropagation();
      openPhoto(Number(button.dataset.photo), button);
    });
  });

  app.querySelectorAll("[data-copy-value]").forEach(button => {
    button.addEventListener("click", async () => {
      const tooltip = button.querySelector(".copy-tooltip");
      try {
        await navigator.clipboard.writeText(button.dataset.copyValue);
        tooltip.textContent = "Copied!";
        button.classList.add("copied");
      } catch {
        tooltip.textContent = "Copy unavailable — select the text to copy.";
      }
      window.setTimeout(() => {
        tooltip.textContent = "Click to copy";
        button.classList.remove("copied");
      }, 2200);
    });
  });

  app.querySelectorAll("[data-topic]").forEach(button => {
    button.addEventListener("click", () => {
      selectedTopic = selectedTopic === button.dataset.topic ? "" : button.dataset.topic;
      app.querySelectorAll("[data-topic]").forEach(item => {
        const selected = item.dataset.topic === selectedTopic;
        item.classList.toggle("selected", selected);
        item.setAttribute("aria-pressed", String(selected));
      });
      const subject = selectedTopic || "Collaboration inquiry";
      const sendEmail = app.querySelector(".send-email");
      sendEmail.href = `mailto:${email}?subject=${encodeURIComponent(subject)}`;
      app.querySelector(".topic-hint").textContent = selectedTopic ? `Email subject: ${selectedTopic}` : "Choose a topic to add it to your email subject.";
    });
  });
}

function openPhoto(index, trigger) {
  if (!gallery[index]) return;
  activePhotoIndex = index;
  const lightbox = document.createElement("div");
  lightbox.className = "lightbox photo-lightbox";
  lightbox.setAttribute("role", "dialog");
  lightbox.setAttribute("aria-modal", "true");
  lightbox.innerHTML = `
    <button class="lightbox-close" type="button" aria-label="Close image">×</button>
    <button class="lightbox-step lightbox-prev" type="button" aria-label="Previous photo">←</button>
    <figure class="lightbox-photo"><img class="lightbox-image" alt=""><figcaption class="lightbox-caption"></figcaption></figure>
    <aside class="lightbox-notes"><span class="eyebrow">FIELD NOTES</span><h2 class="lightbox-title"></h2><p><strong>Lighting</strong><span data-note="lighting"></span></p><p><strong>Mood</strong><span data-note="mood"></span></p><p><strong>Story</strong><span data-note="story"></span></p></aside>
    <button class="lightbox-step lightbox-next" type="button" aria-label="Next photo">→</button>`;
  document.body.append(lightbox);
  document.body.classList.add("lightbox-open");
  const image = lightbox.querySelector(".lightbox-image");
  const caption = lightbox.querySelector(".lightbox-caption");
  const updatePhoto = () => {
    const item = gallery[activePhotoIndex];
    image.src = item.image;
    image.alt = item.title;
    image.onerror = () => { image.onerror = null; image.src = photoPlaceholder; };
    caption.textContent = `${item.title} · ${item.category}`;
    lightbox.querySelector(".lightbox-title").textContent = item.title;
    ["lighting", "mood", "story"].forEach(key => {
      lightbox.querySelector(`[data-note="${key}"]`).textContent = item[key];
    });
    lightbox.setAttribute("aria-label", `${item.title} photo details`);
  };
  updatePhoto();
  lightbox.querySelector(".lightbox-close").focus();
  const close = () => {
    lightbox.remove();
    document.body.classList.remove("lightbox-open");
    document.removeEventListener("keydown", onKeyDown);
    trigger.focus();
  };
  const step = direction => {
    activePhotoIndex = (activePhotoIndex + direction + gallery.length) % gallery.length;
    updatePhoto();
  };
  const onKeyDown = event => {
    if (event.key === "Escape") close();
    if (event.key === "ArrowRight") step(1);
    if (event.key === "ArrowLeft") step(-1);
  };
  lightbox.querySelector(".lightbox-close").addEventListener("click", close);
  lightbox.querySelector(".lightbox-prev").addEventListener("click", () => step(-1));
  lightbox.querySelector(".lightbox-next").addEventListener("click", () => step(1));
  lightbox.addEventListener("click", event => { if (event.target === lightbox) close(); });
  document.addEventListener("keydown", onKeyDown);
}

menuToggle.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.innerHTML = isOpen ? "CLOSE <span>×</span>" : "MENU <span>＋</span>";
});
window.addEventListener("resize", () => updateNavigation(parseRoute().page === "project" ? "works" : parseRoute().page));
window.addEventListener("hashchange", navigate);
document.querySelector("#year").textContent = new Date().getFullYear();

function boot() {
  const loader = document.querySelector("#loader");
  const skip = document.querySelector("#loaderSkip");
  const progress = document.querySelector("#loaderProgress");
  const progressTrack = document.querySelector(".progress-track");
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

  const stages = [
    { start: 0, end: 850, moveUntil: 650, from: 0, to: 30, message: "Booting workspace..." },
    { start: 850, end: 1700, moveUntil: 1500, from: 30, to: 65, message: "Sticking polaroids..." },
    { start: 1700, end: 2550, moveUntil: 2350, from: 65, to: 88, message: "Arranging folders..." },
    { start: 2550, end: 3000, moveUntil: 3000, from: 88, to: 100, message: "Ready." }
  ];
  const progressDuration = 3000;
  const start = performance.now();
  let animationFrame;
  let dismissTimer;
  let isDismissing = false;
  const updateProgress = value => {
    progress.style.width = `${value}%`;
    percent.textContent = `${value}%`;
    progressTrack.setAttribute("aria-valuenow", String(value));
  };
  const dismiss = () => {
    if (isDismissing) return;
    isDismissing = true;
    cancelAnimationFrame(animationFrame);
    window.clearTimeout(dismissTimer);
    status.textContent = "Ready.";
    updateProgress(100);
    loader.classList.add("loader-done");
    navigate();
    window.setTimeout(() => {
      document.body.classList.remove("is-booting");
      loader.remove();
    }, 800);
  };
  skip.addEventListener("click", dismiss);
  const tick = now => {
    const elapsed = Math.min(now - start, progressDuration);
    const stage = stages.find(item => elapsed < item.end) || stages[stages.length - 1];
    const movement = Math.min(1, (elapsed - stage.start) / (stage.moveUntil - stage.start));
    const eased = 1 - Math.pow(1 - movement, 3);
    updateProgress(Math.round(stage.from + (stage.to - stage.from) * eased));
    status.textContent = stage.message;
    if (elapsed < progressDuration) animationFrame = requestAnimationFrame(tick);
    else dismissTimer = window.setTimeout(dismiss, 450);
  };
  animationFrame = requestAnimationFrame(tick);
}

boot();
