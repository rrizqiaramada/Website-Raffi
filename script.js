const projects = [
  {
    title: "Marketing Part Timer — BINUS Bandung",
    category: "Marketing",
    filter: "marketing",
    year: "2025–present",
    description: "Supporting campus marketing activities and communicating the BINUS Bandung experience to prospective students.",
    image: "assets/images/projects/1.jpeg",
    tools: ["Figma", "User Research", "UX Writing"],
    overview: "A hands-on role supporting promotional activities, content, and communication for BINUS Bandung.",
    problem: "Campus information needs to feel clear, approachable, and relevant to prospective students.",
    process: "Contributed to campaign preparation, audience-facing communication, and event-related marketing activities.",
    role: "Marketing Part Timer",
    outcome: "Gained practical experience in teamwork, audience communication, and campus campaign execution.",
    reflection: "This role strengthened my understanding of how communication and audience insight shape a message."
  },
  {
    title: "Photographer — MotionPic Studio",
    category: "Photography",
    filter: "photography",
    year: "2025–present",
    description: "Creating and capturing visual content through photography work with MotionPic Studio.",
    image: "assets/images/projects/2.jpeg",
    tools: ["Survey Design", "Statistics", "Academic Writing"],
    overview: "Photography work focused on producing visual material for creative and documentation needs.",
    problem: "Every visual project needs images that communicate atmosphere, subject, and story effectively.",
    process: "Prepared for shoots, worked with the team on visual direction, and selected images that best represented the moment.",
    role: "Photographer",
    outcome: "Built practical experience in visual storytelling, composition, and working within a creative team.",
    reflection: "Photography taught me to pay closer attention to light, timing, and the details that make an image feel alive."
  },
  {
    title: "Creative Photography",
    category: "Photography",
    filter: "creative",
    year: "2025",
    description: "A personal series exploring solitude and city light, shot across late nights in Jakarta.",
    image: "assets/images/projects/3.jpeg",
    tools: ["Photography", "Lightroom"],
    overview: "A photo series built around the quiet hours of a busy city — the moments between activity.",
    problem: "N/A — a personal creative exploration rather than a brief.",
    process: "Shot over several months, mostly handheld, favoring available light over staged setups.",
    role: "Photographer",
    outcome: "A 20-image series shown informally to friends and used across this portfolio.",
    reflection: "Photography keeps my observational instincts sharp — the same instinct I use in research."
  },
  {
    title: "Campus & Marketing Project",
    category: "Marketing",
    filter: "creative",
    year: "2026",
    description: "Creative direction and content for a campus promotional campaign aimed at incoming students.",
    image: "assets/images/projects/4.jpeg",
    tools: ["Content Strategy", "Canva", "Social Media"],
    overview: "A student-led campaign to help prospective students understand campus life beyond the brochure.",
    problem: "Official materials felt distant and overly polished for the audience they were meant for.",
    process: "Worked with a small team to plan content pillars, shoot short-form video, and write captions in a more human voice.",
    role: "Creative Contributor",
    outcome: "A content series that ran across the campaign's social channels.",
    reflection: "Marketing and psychology overlap more than I expected — both are about understanding an audience first."
  },
  {
    title: "Academic Projects",
    category: "Academic / UX",
    filter: "academic",
    year: "2026",
    description: "A collection of coursework projects applying psychological frameworks to interface and service design.",
    image: "assets/images/projects/5.jpeg",
    tools: ["Research", "Figma", "Prototyping"],
    overview: "Selected coursework where psychology theory was applied directly to design briefs.",
    problem: "Coursework briefs often separate theory from practice — this collection tries to close that gap.",
    process: "Applied frameworks like cognitive load theory and behavioral triggers to real prototype decisions.",
    role: "Student Designer",
    outcome: "Several prototypes and reflective write-ups submitted across two semesters.",
    reflection: "Theory only becomes useful once you've tried to break it against a real design decision."
  },
  {
    title: "Personal Experiments",
    category: "Experiments",
    filter: "technology",
    year: "2026",
    description: "Small, self-directed builds used to test ideas about behavior, interaction, and interface feel.",
    image: "assets/images/projects/6.jpeg",
    tools: ["HTML", "CSS", "JavaScript"],
    overview: "A loose collection of prototypes built purely to test an idea — not for a client or a class.",
    problem: "Some questions are easier to answer by building than by writing about them.",
    process: "Short build cycles, usually a weekend each, followed by informal user testing with classmates.",
    role: "Designer & Developer",
    outcome: "A handful of working prototypes, some of which fed directly into coursework.",
    reflection: "These experiments are where most of my actual learning happens."
  }
];

const identityCards = [
  { title: "Psychology", desc: "Understanding how people think and decide." },
  { title: "Technology", desc: "Building the systems people interact with." },
  { title: "UX / UI", desc: "Shaping experiences that feel considerate." },
  { title: "Human Behavior", desc: "Observing patterns before designing for them." },
  { title: "Digital Experience", desc: "The feeling a product leaves behind." },
  { title: "Creative Work", desc: "Photography, writing, and visual ideas." }
];

const thinkStages = [
  { name: "Observe", desc: "Understanding people before designing for them." },
  { name: "Understand", desc: "Turning observations into meaningful insights." },
  { name: "Design", desc: "Creating experiences that respond to human needs." },
  { name: "Test", desc: "Seeing how people actually interact with the experience." },
  { name: "Reflect", desc: "Learning from what worked — and what didn't." }
];

const timelineData = [
  { year: "2022–2025", title: "SMAN 18 Bandung", desc: "Completed high school while developing an interest in creative work and communication." },
  { year: "2025 - present", title: "BINUS University", desc: "Studying Digital Psychology at BINUS University." }
];

const gallery = [
  { image: "assets/images/creative/L1.jpeg", title: "Creative Photo 01", category: "Personal Photography", year: "Personal Work" },
  { image: "assets/images/creative/L2.jpeg", title: "Creative Photo 02", category: "Personal Photography", year: "Personal Work" },
  { image: "assets/images/creative/L3.jpeg", title: "Creative Photo 03", category: "Personal Photography", year: "Personal Work" },
  { image: "assets/images/creative/P1.jpeg", title: "Creative Photo 04", category: "Personal Photography", year: "Personal Work" },
  { image: "assets/images/creative/P2.jpeg", title: "Creative Photo 05", category: "Personal Photography", year: "Personal Work" },
  { image: "assets/images/creative/P3.jpeg", title: "Creative Photo 06", category: "Personal Photography", year: "Personal Work" }
];

const skills = [
  { name: "Psychology Research", desc: "Designing studies and interpreting behavior." },
  { name: "UX Research", desc: "Interviews, testing, and synthesis." },
  { name: "UI Design", desc: "Interfaces that are clear and considerate." },
  { name: "Python", desc: "Writing programs, working with data, and exploring practical solutions." },
  { name: "C Programming", desc: "Understanding programming fundamentals and structured problem-solving." },
  { name: "HTML", desc: "Structuring content on the web." },
  { name: "CSS", desc: "Giving structure a feeling." },
  { name: "JavaScript", desc: "Making interfaces respond." },
  { name: "Canva", desc: "Creating visual content for presentations and social media." },
  { name: "CapCut", desc: "Editing video content with timing, transitions, and visual rhythm." },
  { name: "Microsoft Office", desc: "Working with Word, PowerPoint, Excel, and everyday productivity tools." },
  { name: "Photography", desc: "Observing light and moments." },
  { name: "Content Creation", desc: "Writing and producing for an audience." },
  { name: "Communication", desc: "Explaining ideas clearly, to anyone." },
  { name: "Teamwork", desc: "Collaborating, sharing responsibilities, and supporting a shared goal." }
];

const filters = [
  { key: "all", label: "Everything" },
  { key: "marketing", label: "Marketing" },
  { key: "photography", label: "Photography" },
  { key: "creative", label: "Creative" },
  { key: "academic", label: "Academic" },
  { key: "technology", label: "Experiments" }
];

const app = document.querySelector("#app");
const nav = document.querySelector("#windowNav");
const menuToggle = document.querySelector("#menuToggle");
const email = "raffi.rizqiaramada@example.com";
const PLACEHOLDER = "data:image/svg+xml;charset=UTF-8," + encodeURIComponent(
  "<svg xmlns='http://www.w3.org/2000/svg' width='800' height='500'><rect width='100%' height='100%' fill='#f1eee8'/><path d='M0 400L250 180l150 130 130-100 270 240' fill='none' stroke='#d8d1c5' stroke-width='12'/></svg>"
);
const colors = ["yellow", "mint", "pink", "blue"];
let activeFilter = "all";
let navigationTimer;
let activePhotoIndex = 0;

function skillTags() {
  return skills.map((skill, i) => `
    <button class="skill-tag ${colors[i % colors.length]}" data-skill="${i}" aria-label="${skill.name}: ${skill.desc}">
      ${skill.name}<span aria-hidden="true"> ↗</span>
    </button>
  `).join("");
}

function projectCard(project, index, featured = false) {
  return `
    <a class="folder-card ${featured ? "featured-card" : ""}" href="#/project/${index}" data-filter="${project.filter}">
      <span class="folder-tab">#PROJECT ${String(index + 1).padStart(2, "0")}</span>
      <div class="folder-image"><img src="${project.image}" alt="${project.title}" loading="lazy"></div>
      <div class="folder-info">
        <div><span class="eyebrow">${project.category} · ${project.year}</span><h3>${project.title}</h3></div>
        <span class="folder-arrow" aria-hidden="true">↗</span>
      </div>
      <p>${project.description}</p>
    </a>
  `;
}

function pageHeading(kicker, title, note = "") {
  return `<div class="page-heading"><span class="eyebrow">${kicker}</span><h1>${title}</h1>${note ? `<p class="hand-note">${note}</p>` : ""}</div>`;
}

function photoCard(item, index, extraClass = "") {
  return `
    <button class="polaroid photo-button ${extraClass}" data-photo="${index}" aria-label="View ${item.title}">
      <span class="tape" aria-hidden="true"></span>
      <img src="${item.image}" alt="${item.title}" loading="lazy">
      <span class="photo-caption">${item.title}<small>${item.category}</small></span>
    </button>
  `;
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
            <div class="mind-visual-caption"><span class="mind-caption-dot"></span> HUMAN SIGNAL <span class="mind-caption-arrow">→</span> COMPUTABLE SYSTEM
            </div>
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

function homePage() {
  return `
    <section class="home-hero page-pad">
      <span class="scribble sticker sticker-top">Curious by nature ✳</span>
      <span class="scribble sticker sticker-side">B29 · Bandung</span>
      <span class="shape-sticker star-sticker" aria-hidden="true">✳</span>
      <p class="eyebrow hero-label">DIGITAL PSYCHOLOGY STUDENT · BINUS UNIVERSITY</p>
      <h1 class="hero-name">MUHAMMAD RAFFI<br><span>RIZQIARAMADA</span></h1>
      <p class="hero-tagline">I explore the space between <mark>human behavior</mark>,<br class="desktop-break"> technology, and digital experiences.</p>
      <div class="hero-actions"><a class="ink-button" href="#/works">Explore my work <span>↗</span></a><a class="text-link" href="#/about">A little about me ↓</a></div>
      <span class="hero-index mono">PORTFOLIO / 2026</span>
    </section>

    ${mindCompilerWindow()}

    <section class="intro-section page-pad ruled-section">
      <div class="section-topline"><span class="eyebrow">01 — A LITTLE INTRO</span><span class="mono">GET TO KNOW ME</span></div>
      <div class="intro-grid">
        <div class="intro-copy">
          <span class="outline-label">what's up?</span>
          <h2>PEOPLE FIRST.<br>ALWAYS CURIOUS.</h2>
          <p>I'm a Digital Psychology student interested in how people think, behave, and respond to technology. My experience combines marketing, photography, research, and creative work.</p>
          <p>I enjoy creating work that communicates clearly, feels relevant to its audience, and connects human behavior with digital experiences.</p>
          <a class="text-link" href="#/about">Read my story <span>↗</span></a>
        </div>
        <div class="intro-visual">
          ${photoCard(gallery[0], 0, "intro-polaroid")}
          <div class="intro-photo-details">
            <span class="scribble photo-note">looking a little closer ↗</span>
            <div class="note-card yellow-note intro-focus">
              <span class="mono">CURRENT FOCUS</span>
              <strong>Digital Psychology</strong>
              <small>BINUS University · B29</small>
            </div>
          </div>
        </div>
      </div>
      <div class="skill-cloud">${skillTags()}</div>
      <p class="skill-description" id="skillDescription" aria-live="polite">Tap a tag to see what I bring to it.</p>
    </section>

    <section class="featured-section page-pad">
      <div class="section-topline"><span class="eyebrow">02 — SELECTED EXPERIENCE</span><span class="mono">A FEW THINGS I'VE DONE</span></div>
      <div class="section-title-row"><h2>FEATURED<br>WORKS<span class="title-period">.</span></h2><a class="text-link" href="#/works">All works <span>↗</span></a></div>
      <div class="featured-grid">${projects.slice(0, 3).map((project, i) => projectCard(project, i, true)).join("")}</div>
    </section>

    ${contactCta()}
  `;
}

function contactCta() {
  return `
    <section class="talk-section page-pad ruled-section">
      <span class="eyebrow">HAVE A GOOD ONE IN MIND?</span>
      <span class="smiley" aria-hidden="true">☺</span>
      <h2>LET'S TALK<span class="title-period">.</span></h2>
      <p class="hand-note">I'd love to hear what you're thinking.</p>
      <a class="ink-button" href="#/contact">Say hello <span>↗</span></a>
    </section>
  `;
}

function aboutPage() {
  return `
    <section class="subpage page-pad">
      ${pageHeading("A BIT MORE ABOUT ME", "ABOUT", "Still learning, always paying attention.")}
      <div class="about-story ruled-section">
        <div class="story-aside"><span class="outline-label">the short version</span>${photoCard(gallery[2], 2, "story-photo")}<span class="scribble">a student of people<br>& little details</span></div>
        <div class="story-main">
          <h2>HUMAN BEHAVIOR<br>MEETS THE DIGITAL WORLD.</h2>
          <p>I'm a Digital Psychology student interested in how people think, behave, and respond to technology. My experience combines marketing, photography, research, and creative work.</p>
          <p>I enjoy creating work that communicates clearly, feels relevant to its audience, and connects human behavior with digital experiences.</p>
          <div class="note-card yellow-note"><span class="mono">CURRENT CHAPTER</span><h3>BINUS University</h3><p>Digital Psychology · 2025–present</p></div>
          <div class="about-interests"><h3>What I'm drawn to</h3><p>Marketing, photography, digital psychology, visual communication, and creative projects.</p></div>
        </div>
      </div>
      <div class="about-columns">
        <div><span class="eyebrow">HOW I THINK</span><h2>OBSERVE.<br>UNDERSTAND.<br>MAKE SOMETHING.</h2></div>
        <div class="think-list">${thinkStages.map((stage, i) => `<article class="think-item"><span class="mono">0${i + 1}</span><div><h3>${stage.name}</h3><p>${stage.desc}</p></div></article>`).join("")}</div>
      </div>
      <aside class="curious-note ruled-section"><span class="eyebrow">A THOUGHT I KEEP COMING BACK TO</span><p>Every interface is designed for someone. I'm interested in understanding who that someone is.</p></aside>
      <div class="timeline-section ruled-section">
        <span class="eyebrow">A FEW MILESTONES</span><h2>THE JOURNEY SO FAR</h2>
        <div class="timeline">${timelineData.map((item, i) => `<article class="timeline-item ${colors[(i + 1) % colors.length]}"><span class="mono">${item.year}</span><h3>${item.title}</h3><p>${item.desc}</p></article>`).join("")}</div>
      </div>
      <div class="identity-section">
        <span class="eyebrow">THE QUESTIONS THAT KEEP ME CURIOUS</span><h2>MY INTERESTS, IN A NUTSHELL</h2>
        <div class="identity-grid">${identityCards.map((item, i) => `<article class="identity-card ${colors[i % colors.length]}"><span class="mono">0${i + 1}</span><h3>${item.title}</h3><p>${item.desc}</p></article>`).join("")}</div>
      </div>
      <div class="skills-section"><span class="eyebrow">A TOOLKIT IN PROGRESS</span><h2>THINGS I CAN DO</h2><div class="skill-cloud">${skillTags()}</div><p class="skill-description" id="skillDescription" aria-live="polite">Tap a tag to see what I bring to it.</p></div>
    </section>
  `;
}

function worksPage() {
  return `
    <section class="subpage page-pad works-page">
      ${pageHeading("NOT JUST A JOB TITLE", "WORKS", "Experiences, experiments, and things that taught me something.")}
      <div class="filter-row" role="group" aria-label="Filter work">
        ${filters.map((filter, i) => `<button class="filter-pill ${i === 0 ? "active" : ""}" data-filter-button="${filter.key}">${filter.label}</button>`).join("")}
      </div>
      <div class="works-grid" id="worksGrid">${projects.map((project, i) => projectCard(project, i)).join("")}</div>
    </section>
  `;
}

function detailPage(index) {
  const project = projects[index];
  if (!project) return notFoundPage();
  return `
    <article class="subpage page-pad detail-page">
      <a class="back-link" href="#/works">← Back to works</a>
      <div class="detail-heading"><span class="eyebrow">${project.category} · ${project.year}</span><h1>${project.title}</h1><p>${project.description}</p></div>
      <div class="detail-meta">
        <div class="note-card yellow-note"><span class="mono">ROLE</span><p>${project.role}</p></div>
        <div class="note-card mint-note"><span class="mono">TIMELINE</span><p>${project.year}</p></div>
        <div class="note-card pink-note"><span class="mono">TOOLS & TOPICS</span><p>${project.tools.join(" · ")}</p></div>
      </div>
      <figure class="detail-visual"><img src="${project.image}" alt="${project.title}"></figure>
      <div class="detail-story">
        <div><span class="eyebrow">THE BACKGROUND</span><h2>A LITTLE CONTEXT</h2><p>${project.overview}</p></div>
        <div><span class="eyebrow">THE CHALLENGE</span><h2>WHAT NEEDED ATTENTION</h2><p>${project.problem}</p></div>
        <div><span class="eyebrow">THE PROCESS</span><h2>HOW I APPROACHED IT</h2><p>${project.process}</p></div>
        <div><span class="eyebrow">MY PART</span><h2>ROLE & CONTRIBUTION</h2><p>${project.role}</p></div>
      </div>
      <section class="results-section ruled-section"><span class="eyebrow">THE RESULTS</span><h2>WHAT I TOOK AWAY</h2><div class="result-cards"><div class="result-card mint-note"><span class="mono">OUTCOME</span><p>${project.outcome}</p></div><div class="result-card blue-note"><span class="mono">REFLECTION</span><p>${project.reflection}</p></div></div></section>
      <div class="detail-tools"><span class="eyebrow">TOOLS & TOPICS</span><div class="skill-cloud">${project.tools.map((tool, i) => `<span class="skill-tag ${colors[i % colors.length]}">${tool}</span>`).join("")}</div></div>
      <a class="next-project ink-button" href="#/project/${(index + 1) % projects.length}">Next project <span>↗</span></a>
    </article>
  `;
}

function playgroundPage() {
  return `
    <section class="subpage page-pad playground-page">
      ${pageHeading("OFF THE CLOCK", "JUST FOR FUN", "A collection of personal works, creative experiments, and visual explorations beyond any particular boundaries.")}
      <div class="playground-board">
        ${gallery.map((item, i) => photoCard(item, i, `tilt-${i % 4}`)).join("")}
        <div class="board-note yellow-note"><span class="scribble">little moments<br>worth keeping ✳</span></div>
        ${projects.slice(2, 4).map((project, i) => `<a class="playground-cutout tilt-${i + 1}" href="#/project/${i + 2}"><img src="${project.image}" alt="${project.title}" loading="lazy"><span>${project.title} ↗</span></a>`).join("")}
      </div>
    </section>
  `;
}

function contactPage() {
  return `
    <section class="subpage page-pad contact-page">
      ${pageHeading("GOOD THINGS START WITH A HELLO", "CONTACT")}
      <div class="contact-collage">
        ${photoCard(gallery[1], 1, "contact-photo contact-left")}
        <div class="contact-card ruled-section">
          <span class="outline-label">drop me a line</span><h2>LET'S MAKE<br>GOOD THINGS.</h2>
          <p>Whether it's a digital experience, research idea, creative project, or simply a conversation about psychology and technology.</p>
          <a class="email-address" href="mailto:${email}">${email}</a>
          <button class="copy-email" data-copy-email>Copy email <span>↗</span></button>
          <p class="copy-feedback" id="copyFeedback" aria-live="polite"></p>
          <div class="contact-links">
            <a href="https://www.linkedin.com/" target="_blank" rel="noopener">LinkedIn ↗</a>
            <a href="https://www.instagram.com/" target="_blank" rel="noopener">Instagram ↗</a>
            <a href="https://github.com/" target="_blank" rel="noopener">GitHub ↗</a>
          </div>
        </div>
        ${photoCard(gallery[4], 4, "contact-photo contact-right")}
      </div>
    </section>
  `;
}

function notFoundPage() {
  return `<section class="subpage page-pad not-found">${pageHeading("THAT PAGE IS A LITTLE LOST", "OOPS!") }<a class="ink-button" href="#/home">Back home <span>↗</span></a></section>`;
}

function parseRoute() {
  const parts = window.location.hash.replace(/^#\/?/, "").split("/").filter(Boolean);
  return { page: parts[0] || "home", id: parts[1] };
}

function navigate() {
  const { page, id } = parseRoute();
  const renderers = {
    home: homePage,
    about: aboutPage,
    works: worksPage,
    playground: playgroundPage,
    contact: contactPage
  };
  app.classList.add("page-leaving");
  window.clearTimeout(navigationTimer);
  navigationTimer = window.setTimeout(() => {
    if (window.destroyMindCompiler) window.destroyMindCompiler();
    app.innerHTML = page === "project" ? detailPage(Number(id)) : (renderers[page] || notFoundPage)();
    app.classList.remove("page-leaving");
    app.classList.add("page-entering");
    window.scrollTo({ top: 0, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
    updateNavigation(page);
    bindPageInteractions();
    window.setTimeout(() => app.classList.remove("page-entering"), 450);
  }, 140);
}

function updateNavigation(page) {
  document.querySelectorAll("[data-route]").forEach(link => {
    const active = link.dataset.route === page;
    link.classList.toggle("active", active);
    if (active) link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
  });
  nav.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.innerHTML = "MENU <span>＋</span>";
}

function bindPageInteractions() {
  const mindCompiler = app.querySelector("[data-mind-compiler]");
  if (mindCompiler && window.initMindCompiler) window.initMindCompiler(mindCompiler);

  app.querySelectorAll("img").forEach(img => {
    img.addEventListener("error", () => { img.src = PLACEHOLDER; }, { once: true });
  });

  app.querySelectorAll("[data-filter-button]").forEach(button => {
    button.addEventListener("click", () => {
      activeFilter = button.dataset.filterButton;
      app.querySelectorAll("[data-filter-button]").forEach(item => item.classList.toggle("active", item === button));
      app.querySelectorAll(".folder-card").forEach(card => {
        card.hidden = activeFilter !== "all" && card.dataset.filter !== activeFilter;
      });
    });
  });

  app.querySelectorAll("[data-skill]").forEach(button => {
    button.addEventListener("click", () => {
      const description = app.querySelector("#skillDescription");
      if (description) description.textContent = skills[Number(button.dataset.skill)].desc;
      button.classList.toggle("selected");
    });
  });

  app.querySelectorAll("[data-photo]").forEach(button => {
    button.addEventListener("click", () => openPhoto(Number(button.dataset.photo)));
  });

  const copyButton = app.querySelector("[data-copy-email]");
  if (copyButton) {
    copyButton.addEventListener("click", async () => {
      const feedback = app.querySelector("#copyFeedback");
      try {
        await navigator.clipboard.writeText(email);
        feedback.textContent = "Copied — talk soon!";
      } catch {
        feedback.textContent = "Copy unavailable here — select the email above to copy it.";
      }
    });
  }
}

function openPhoto(index) {
  if (!gallery[index]) return;
  activePhotoIndex = index;
  const lightbox = document.createElement("div");
  lightbox.className = "lightbox";
  lightbox.setAttribute("role", "dialog");
  lightbox.setAttribute("aria-modal", "true");
  lightbox.innerHTML = `<button class="lightbox-close" aria-label="Close image">×</button><img class="lightbox-image"><p class="lightbox-caption"></p>`;
  document.body.append(lightbox);
  document.body.classList.add("lightbox-open");
  const image = lightbox.querySelector(".lightbox-image");
  const caption = lightbox.querySelector(".lightbox-caption");
  const updatePhoto = () => {
    const item = gallery[activePhotoIndex];
    image.src = item.image;
    image.alt = item.title;
    image.onerror = () => { image.onerror = null; image.src = PLACEHOLDER; };
    caption.textContent = `${item.title} · ${item.category}, ${item.year}`;
    lightbox.setAttribute("aria-label", item.title);
  };
  updatePhoto();
  lightbox.querySelector("button").focus();
  const close = () => {
    lightbox.remove();
    document.body.classList.remove("lightbox-open");
    document.removeEventListener("keydown", onKeyDown);
  };
  const onKeyDown = event => {
    if (event.key === "Escape") close();
    if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
      activePhotoIndex = (activePhotoIndex + (event.key === "ArrowRight" ? 1 : -1) + gallery.length) % gallery.length;
      updatePhoto();
    }
  };
  lightbox.addEventListener("click", event => { if (event.target === lightbox || event.target.closest(".lightbox-close")) close(); });
  document.addEventListener("keydown", onKeyDown);
}

menuToggle.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.innerHTML = isOpen ? "CLOSE <span>×</span>" : "MENU <span>＋</span>";
});

nav.addEventListener("click", event => {
  if (event.target.closest("a")) {
    nav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.innerHTML = "MENU <span>＋</span>";
  }
});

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

  if ((!previewEveryRefresh && sessionStorage.getItem("portfolio-booted") === "yes") || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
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
  const revealDelay = 450;
  const curtainDuration = 800;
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
    }, curtainDuration);
  };

  skip.addEventListener("click", dismiss);

  const tick = now => {
    const elapsed = Math.min(now - start, progressDuration);
    const stage = stages.find(item => elapsed < item.end) || stages[stages.length - 1];
    const movement = Math.min(1, (elapsed - stage.start) / (stage.moveUntil - stage.start));
    const eased = 1 - Math.pow(1 - movement, 3);
    const value = Math.round(stage.from + (stage.to - stage.from) * eased);

    status.textContent = stage.message;
    updateProgress(value);

    if (elapsed < progressDuration) {
      animationFrame = requestAnimationFrame(tick);
    } else {
      dismissTimer = window.setTimeout(dismiss, revealDelay);
    }
  };

  animationFrame = requestAnimationFrame(tick);
}

boot();
