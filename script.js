/* ==========================================================================
   DATA
   Add a new project by pushing a new object into `projects`.
   Everything else (cards, filters, modal) renders automatically.
   ========================================================================== */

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
    reflection: "This role strengthened my understanding of how communication and audience insight shape a message.",
    link: "#"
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
    reflection: "Photography taught me to pay closer attention to light, timing, and the details that make an image feel alive.",
    link: "#"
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
    reflection: "Photography keeps my observational instincts sharp — the same instinct I use in research.",
    link: "#"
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
    reflection: "Marketing and psychology overlap more than I expected — both are about understanding an audience first.",
    link: "#"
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
    reflection: "Theory only becomes useful once you've tried to break it against a real design decision.",
    link: "#"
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
    reflection: "These experiments are where most of my actual learning happens.",
    link: "#"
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
  { key: "all", label: "All" },
  { key: "marketing", label: "Marketing" },
  { key: "photography", label: "Photography" },
  { key: "creative", label: "Creative" },
  { key: "academic", label: "Academic" }
];

const PLACEHOLDER = "data:image/svg+xml;charset=UTF-8," + encodeURIComponent(
  `<svg xmlns='http://www.w3.org/2000/svg' width='800' height='500'>
     <rect width='100%' height='100%' fill='#12121c'/>
     <line x1='0' y1='0' x2='800' y2='500' stroke='#5b7cfa' stroke-opacity='0.15'/>
     <line x1='800' y1='0' x2='0' y2='500' stroke='#9163f0' stroke-opacity='0.15'/>
   </svg>`
);

/* ==========================================================================
   HELPERS
   ========================================================================== */
const $ = (sel, ctx = document) => ctx.querySelector(sel);
const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));
const onImgError = (img) => { img.onerror = null; img.src = PLACEHOLDER; };

/* ==========================================================================
   LOADER
   ========================================================================== */
window.addEventListener("load", () => {
  setTimeout(() => $("#loader").classList.add("done"), 400);
});

/* ==========================================================================
   FOOTER YEAR
   ========================================================================== */
$("#year").textContent = new Date().getFullYear();

/* ==========================================================================
   NAV: scroll state + active link + mobile menu
   ========================================================================== */
const nav = $("#nav");
const navToggle = $("#navToggle");
const navLinks = $("#navLinks");

window.addEventListener("scroll", () => {
  nav.classList.toggle("scrolled", window.scrollY > 40);
});

navToggle.addEventListener("click", () => {
  const open = navLinks.classList.toggle("open");
  navToggle.classList.toggle("open", open);
  navToggle.setAttribute("aria-expanded", open);
});
$$("#navLinks a").forEach(a => a.addEventListener("click", () => {
  navLinks.classList.remove("open");
  navToggle.classList.remove("open");
}));

const navSections = $$("main > section, .hero").filter(s => s.id);
const navObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      $$("#navLinks a").forEach(a => a.classList.toggle("active", a.dataset.nav === entry.target.id));
    }
  });
}, { rootMargin: "-45% 0px -45% 0px" });
navSections.forEach(s => navObserver.observe(s));

/* ==========================================================================
   CURSOR GLOW
   ========================================================================== */
const glow = $("#cursorGlow");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
if (!reduceMotion) {
  window.addEventListener("pointermove", (e) => {
    glow.classList.add("active");
    glow.style.transform = `translate(${e.clientX}px, ${e.clientY + window.scrollY}px)`;
  });
}

/* ==========================================================================
   SCROLL REVEAL (generic)
   ========================================================================== */
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("in-view");
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

function observeReveal(el) { revealObserver.observe(el); }

/* Hero entrance (runs once, independent of scroll) */
$$(".reveal-text, .reveal-line span").forEach((el, i) => {
  el.style.transitionDelay = `${0.15 + i * 0.08}s`;
});
requestAnimationFrame(() => {
  $$(".hero .reveal-text").forEach(el => el.classList.add("in-view"));
  $$(".reveal-line span").forEach(el => {
    el.style.transform = "translateY(0)";
  });
});

/* ==========================================================================
   ABOUT — identity map
   ========================================================================== */
const identityMap = $("#identityMap");
identityMap.innerHTML = identityCards.map(c => `
  <div class="id-card">
    <h4>${c.title}</h4>
    <p>${c.desc}</p>
  </div>
`).join("");

/* ==========================================================================
   WORKS — filters + cards
   ========================================================================== */
const filterBar = $("#filterBar");
const worksList = $("#worksList");
let activeFilter = "all";

filterBar.innerHTML = filters.map(f => `
  <button class="filter-btn ${f.key === "all" ? "active" : ""}" data-filter="${f.key}">${f.label}</button>
`).join("");

function renderWorks() {
  worksList.innerHTML = projects.map((p, i) => `
    <article class="work-card" data-filter="${p.filter}" data-index="${i}">
      <span class="work-num">${String(i + 1).padStart(2, "0")}</span>
      <div class="work-main">
        <span class="work-cat">${p.category}</span>
        <h3>${p.title}</h3>
        <p class="work-desc">${p.description}</p>
      </div>
      <div class="work-visual">
        <img src="${p.image}" alt="${p.title}" loading="lazy">
        <div class="work-meta">
          <span class="work-year">${p.year}</span>
          <span class="work-view">View Project →</span>
        </div>
      </div>
    </article>
  `).join("");

  $$(".work-visual img", worksList).forEach(img => img.addEventListener("error", () => onImgError(img)));

  $$(".work-card", worksList).forEach(card => {
    card.addEventListener("click", () => openProject(Number(card.dataset.index)));
    card.addEventListener("pointermove", (e) => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${e.clientX - rect.left}px`);
      card.style.setProperty("--my", `${e.clientY - rect.top}px`);
    });
  });

  applyFilter();
}

function applyFilter() {
  $$(".work-card", worksList).forEach(card => {
    const match = activeFilter === "all" || card.dataset.filter === activeFilter;
    card.classList.toggle("hidden", !match);
  });
}

filterBar.addEventListener("click", (e) => {
  const btn = e.target.closest(".filter-btn");
  if (!btn) return;
  activeFilter = btn.dataset.filter;
  $$(".filter-btn", filterBar).forEach(b => b.classList.toggle("active", b === btn));
  applyFilter();
});

renderWorks();

/* ==========================================================================
   PROJECT DETAIL MODAL
   ========================================================================== */
const modal = $("#projectModal");
const modalContent = $("#modalContent");

function openProject(index) {
  const p = projects[index];
  modalContent.innerHTML = `
    <h2>${p.title}</h2>
    <div class="modal-tags"><span>${p.category}</span><span>${p.year}</span></div>
    <div class="modal-visual"><img src="${p.image}" alt="${p.title}"></div>
    <div class="modal-section"><h4>Overview</h4><p>${p.overview}</p></div>
    <div class="modal-section"><h4>Problem</h4><p>${p.problem}</p></div>
    <div class="modal-section"><h4>Process</h4><p>${p.process}</p></div>
    <div class="modal-section"><h4>My Role</h4><p>${p.role}</p></div>
    <div class="modal-section"><h4>Tools</h4><div class="modal-tools">${p.tools.map(t => `<span>${t}</span>`).join("")}</div></div>
    <div class="modal-section"><h4>Outcome</h4><p>${p.outcome}</p></div>
    <div class="modal-section"><h4>Reflection</h4><p>${p.reflection}</p></div>
  `;
  $(".modal-visual img", modalContent).addEventListener("error", (e) => onImgError(e.target));
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function closeProject() {
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

$("#modalClose").addEventListener("click", closeProject);
$("#modalBackdrop").addEventListener("click", closeProject);
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && modal.classList.contains("open")) closeProject();
});

/* ==========================================================================
   HOW I THINK
   ========================================================================== */
const thinkFlow = $("#thinkFlow");
thinkFlow.innerHTML = thinkStages.map((s, i) => `
  <div class="think-stage ${i === 0 ? "active" : ""}" data-index="${i}">
    <h3>${s.name}</h3>
    <p>${s.desc}</p>
  </div>
`).join("");

thinkFlow.addEventListener("click", (e) => {
  const stage = e.target.closest(".think-stage");
  if (!stage) return;
  $$(".think-stage", thinkFlow).forEach(s => s.classList.toggle("active", s === stage));
});
thinkFlow.addEventListener("pointerover", (e) => {
  const stage = e.target.closest(".think-stage");
  if (!stage) return;
  $$(".think-stage", thinkFlow).forEach(s => s.classList.toggle("active", s === stage));
});

/* ==========================================================================
   JOURNEY / TIMELINE
   ========================================================================== */
const timeline = $("#timeline");
timeline.innerHTML = timelineData.map(t => `
  <div class="timeline-item">
    <span class="timeline-year">${t.year}</span>
    <h4>${t.title}</h4>
    <p>${t.desc}</p>
  </div>
`).join("");
$$(".timeline-item", timeline).forEach(observeReveal);

/* ==========================================================================
   CREATIVE CORNER — masonry + lightbox
   ========================================================================== */
const masonry = $("#masonry");
masonry.innerHTML = gallery.map((g, i) => `
  <figure class="masonry-item" data-index="${i}">
    <img src="${g.image}" alt="${g.title}" loading="lazy">
    <figcaption class="masonry-caption">
      <strong>${g.title}</strong>
      <span>${g.category} — ${g.year}</span>
    </figcaption>
  </figure>
`).join("");
$$(".masonry-item img", masonry).forEach(img => img.addEventListener("error", () => onImgError(img)));

const lightbox = $("#lightbox");
const lightboxImg = $("#lightboxImg");
const lightboxCaption = $("#lightboxCaption");
let lightboxIndex = 0;

function openLightbox(i) {
  lightboxIndex = i;
  updateLightbox();
  lightbox.classList.add("open");
  lightbox.setAttribute("aria-hidden", "false");
}
function updateLightbox() {
  const g = gallery[lightboxIndex];
  lightboxImg.src = g.image;
  lightboxImg.alt = g.title;
  lightboxImg.onerror = () => onImgError(lightboxImg);
  lightboxCaption.textContent = `${g.title} — ${g.category}, ${g.year}`;
}
function closeLightbox() {
  lightbox.classList.remove("open");
  lightbox.setAttribute("aria-hidden", "true");
}
function nextLightbox() { lightboxIndex = (lightboxIndex + 1) % gallery.length; updateLightbox(); }
function prevLightbox() { lightboxIndex = (lightboxIndex - 1 + gallery.length) % gallery.length; updateLightbox(); }

masonry.addEventListener("click", (e) => {
  const item = e.target.closest(".masonry-item");
  if (!item) return;
  openLightbox(Number(item.dataset.index));
});
$("#lightboxClose").addEventListener("click", closeLightbox);
$("#lightboxNext").addEventListener("click", nextLightbox);
$("#lightboxPrev").addEventListener("click", prevLightbox);

document.addEventListener("keydown", (e) => {
  if (!lightbox.classList.contains("open")) return;
  if (e.key === "Escape") closeLightbox();
  if (e.key === "ArrowRight") nextLightbox();
  if (e.key === "ArrowLeft") prevLightbox();
});

/* ==========================================================================
   CURIOUS / HIDDEN MESSAGE
   ========================================================================== */
$("#curiousTrigger").addEventListener("click", () => {
  const msg = $("#curiousMessage");
  msg.hidden = !msg.hidden;
});

/* ==========================================================================
   SKILLS CONSTELLATION
   ========================================================================== */
const constellation = $("#constellation");
const skillDesc = $("#skillDesc");
constellation.innerHTML = skills.map(s => `<span class="skill-tag" data-desc="${s.desc}">${s.name}</span>`).join("");

constellation.addEventListener("pointerover", (e) => {
  const tag = e.target.closest(".skill-tag");
  if (!tag) return;
  skillDesc.textContent = tag.dataset.desc;
});
constellation.addEventListener("pointerleave", () => {
  skillDesc.textContent = "Hover a skill to learn more.";
});

/* ==========================================================================
   REVEAL OBSERVER — attach to all reveal-up elements added after load
   ========================================================================== */
$$(".reveal-up").forEach(observeReveal);
