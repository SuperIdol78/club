/* ==========================================================
   AI & Innovation Club — script
   Edit the data arrays below to update events, projects, and team.
   ========================================================== */

// ---------- Content data (edit me) ----------
const EVENTS = [
  { title: "Intro to Python for AI", date: "2027-01-14", time: "6:00 PM", location: "Room 204", type: "workshop", description: "Zero-experience session covering variables, loops, and your first notebook." },
  { title: "Prompt Engineering Bootcamp", date: "2027-01-21", time: "6:30 PM", location: "Innovation Lab", type: "workshop", description: "Learn to get reliable, useful output from large language models." },
  { title: "Careers in AI: Panel", date: "2027-02-04", time: "5:00 PM", location: "Main Auditorium", type: "talk", description: "Alumni and industry guests on research, startups, and product roles." },
  { title: "Spring Build Night", date: "2027-02-18", time: "7:00 PM", location: "Innovation Lab", type: "build", description: "Form a team, pick a problem, and ship a prototype by morning." },
  { title: "AI Ethics Roundtable", date: "2027-03-03", time: "6:00 PM", location: "Seminar Room B", type: "talk", description: "Bias, privacy, and accountability: a moderated discussion with students." }
];

// Projects appear on the home page and on projects.html (the showcase).
// Optional fields, shown on the showcase only when filled in:
//   stack: ["Python", "TensorFlow"]       what it was built with
//   links: { code: "https://…", demo: "https://…" }
const PROJECTS = [
  { title: "CampusBot", tag: "LLM · Web", description: "A retrieval-augmented assistant that answers student questions from official campus docs.", author: "Team Nova" },
  { title: "PlantEye", tag: "Computer vision", description: "Mobile app that identifies plant diseases from a single photo to help local gardeners.", author: "Sam & Priya" },
  { title: "StudyPulse", tag: "Data · Education", description: "Dashboard that surfaces study habits and suggests when to review material.", author: "Lee Chen" },
  { title: "SignSpeak", tag: "Accessibility", description: "Real-time sign language recognition prototype running fully in the browser.", author: "Jordan Ruiz" }
];

const TEAM = [
  { name: "Alex Morgan", role: "President", initials: "AM" },
  { name: "Priya Patel", role: "Vice President", initials: "PP" },
  { name: "Daniel Kim", role: "Head of Workshops", initials: "DK" },
  { name: "Maya Rodriguez", role: "Head of Projects", initials: "MR" },
  { name: "Sam Okafor", role: "Partnerships", initials: "SO" },
  { name: "Lena Novak", role: "Design & Comms", initials: "LN" }
];

// ---------- Helpers ----------
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

function escapeHTML(str) {
  return String(str).replace(/[&<>"']/g, (c) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  }[c]));
}

function formatDate(iso) {
  // Parse as local date to avoid timezone shifts
  const [y, m, d] = iso.split("-").map(Number);
  const date = new Date(y, m - 1, d);
  return {
    month: date.toLocaleString("en-US", { month: "short" }),
    day: String(date.getDate()),
    long: date.toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" })
  };
}

const TYPE_LABELS = { workshop: "Workshop", talk: "Talk", build: "Build night" };

// ---------- Render: events ----------
function renderEvents(filter = "all") {
  const list = $("#event-list");
  const today = new Date(); today.setHours(0, 0, 0, 0);
  const upcoming = EVENTS
    .filter((e) => new Date(e.date + "T00:00:00") >= today)
    .filter((e) => filter === "all" || e.type === filter)
    .sort((a, b) => a.date.localeCompare(b.date));

  if (!upcoming.length) {
    list.innerHTML = `<li class="empty">No upcoming events in this category yet. Check back soon!</li>`;
    return;
  }

  list.innerHTML = upcoming.map((e) => {
    const d = formatDate(e.date);
    return `
      <li class="event reveal">
        <div class="event-date" aria-label="${escapeHTML(d.long)}">
          <span class="month">${escapeHTML(d.month)}</span>
          <span class="day">${escapeHTML(d.day)}</span>
        </div>
        <div>
          <h3>${escapeHTML(e.title)}</h3>
          <p>${escapeHTML(d.long)} · ${escapeHTML(e.time)} · ${escapeHTML(e.location)}</p>
          <p>${escapeHTML(e.description)}</p>
        </div>
        <span class="event-type">${escapeHTML(TYPE_LABELS[e.type] || e.type)}</span>
      </li>`;
  }).join("");
  observeReveals();
}

// ---------- Render: projects ----------
function renderProjects() {
  $("#project-grid").innerHTML = PROJECTS.map((p) => `
    <article class="card reveal">
      <span class="card-tag">${escapeHTML(p.tag)}</span>
      <h3>${escapeHTML(p.title)}</h3>
      <p>${escapeHTML(p.description)}</p>
      <div class="card-meta">by ${escapeHTML(p.author)}</div>
    </article>`).join("");
}

// ---------- Render: team ----------
function renderTeam() {
  $("#team-grid").innerHTML = TEAM.map((m) => `
    <div class="member reveal">
      <div class="avatar" aria-hidden="true">${escapeHTML(m.initials)}</div>
      <h3>${escapeHTML(m.name)}</h3>
      <p class="role">${escapeHTML(m.role)}</p>
    </div>`).join("");
}

// ---------- Event filters ----------
function bindFilters() {
  $$("#events .chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      $$("#events .chip").forEach((c) => c.classList.remove("is-active"));
      chip.classList.add("is-active");
      renderEvents(chip.dataset.filter);
    });
  });
}

// ---------- Mobile nav ----------
function bindNav() {
  const toggle = $(".nav-toggle");
  const links = $("#nav-links");
  toggle.addEventListener("click", () => {
    const open = links.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", String(open));
  });
  links.addEventListener("click", (e) => {
    if (e.target.tagName === "A") {
      links.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
    }
  });
}

// ---------- Animated counters ----------
function animateCounters() {
  $$("[data-count]").forEach((el) => {
    const target = Number(el.dataset.count);
    const duration = 1400;
    const start = performance.now();
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) { el.textContent = target + "+"; return; }
    const tick = (now) => {
      const p = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(target * eased) + (p === 1 ? "+" : "");
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  });
}

// ---------- Scroll reveal ----------
let revealObserver;
function observeReveals() {
  if (!("IntersectionObserver" in window)) {
    $$(".reveal").forEach((el) => el.classList.add("is-visible"));
    return;
  }
  revealObserver ??= new IntersectionObserver((entries) => {
    // Items that enter together are staggered in the order they arrive.
    let n = 0;
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      el.style.setProperty("--i", n++);
      el.classList.add("is-visible");
      revealObserver.unobserve(el);
      // Drop the stagger once revealed so hover effects respond instantly.
      setTimeout(() => el.style.setProperty("--i", 0), 1500);
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
  $$(".reveal:not(.is-visible)").forEach((el) => revealObserver.observe(el));
}

// ---------- Join form ----------
// Sign-ups are sent to a Google Form. Set `action` to the form's
// ".../formResponse" URL and each field to its "entry.123456" name.
// While `action` is empty the form says sign-up isn't open yet.
const GOOGLE_FORM = {
  action: "https://docs.google.com/forms/d/e/1FAIpQLSd5395D1DZIn3VBL76EJ6CkjB5WJ9FqFkcF9qdFtTuer3LCKg/formResponse",
  fields: { name: "entry.56507314", email: "entry.868341116", interest: "entry.1053620281" }
};

function bindJoinForm() {
  const form = $("#join-form");
  const status = $("#form-status");

  const validators = {
    name: (v) => (v.trim().length >= 2 ? "" : "Please enter your name."),
    email: (v) => (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()) ? "" : "Please enter a valid email address.")
  };

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    let valid = true;

    Object.entries(validators).forEach(([id, check]) => {
      const input = form.elements[id];
      const msg = check(input.value);
      const wrap = input.closest(".field");
      wrap.classList.toggle("invalid", Boolean(msg));
      wrap.querySelector(".error").textContent = msg;
      if (msg) valid = false;
    });

    if (!valid) {
      status.className = "form-status bad";
      status.textContent = "Please fix the highlighted fields.";
      return;
    }

    if (!GOOGLE_FORM.action) {
      status.className = "form-status bad";
      status.textContent = "Online sign-up isn't open yet. Please check back soon.";
      return;
    }

    const submitBtn = form.querySelector("button[type=submit]");
    submitBtn.disabled = true;
    submitBtn.textContent = "Submitting…";
    status.className = "form-status";
    status.textContent = "";

    const body = new URLSearchParams();
    Object.entries(GOOGLE_FORM.fields).forEach(([id, entry]) => {
      if (entry) body.append(entry, form.elements[id].value.trim());
    });

    // Google Forms doesn't allow cross-site reads, so "no-cors" is required.
    // The request resolves when Google receives it; a network failure rejects.
    fetch(GOOGLE_FORM.action, { method: "POST", mode: "no-cors", body })
      .then(() => {
        const name = form.elements.name.value.trim().split(" ")[0];
        status.className = "form-status ok";
        status.textContent = `Thanks, ${name}! You're on the list. We'll email you about the next event.`;
        form.reset();
      })
      .catch(() => {
        status.className = "form-status bad";
        status.textContent = "Couldn't send your sign-up. Check your connection and try again.";
      })
      .finally(() => {
        submitBtn.disabled = false;
        submitBtn.textContent = "Join the club";
      });
  });

  // Clear errors as the user types
  $$("input", form).forEach((input) => {
    input.addEventListener("input", () => {
      const wrap = input.closest(".field");
      if (wrap.classList.contains("invalid")) {
        wrap.classList.remove("invalid");
        wrap.querySelector(".error").textContent = "";
      }
    });
  });
}

// ---------- Motion ----------
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");

// Static sections join the scroll reveal (rendered lists add it themselves).
function tagStaticReveals() {
  [".section-head", ".split > div", ".values li", "#what-we-do .card", ".event-filters", ".faq details", ".join-card"]
    .forEach((sel) => $$(sel).forEach((el) => el.classList.add("reveal")));
}

// Wrap each word of the About statement so it can light up as you scroll.
function splitWords() {
  if (reduceMotion.matches || !CSS.supports("animation-timeline: view()")) return;
  $$(".split > div > p").forEach((p) => {
    const words = p.textContent.trim().split(/\s+/);
    p.textContent = "";
    words.forEach((w, i) => {
      const span = document.createElement("span");
      span.className = "word";
      span.textContent = w;
      p.append(span, i < words.length - 1 ? " " : "");
    });
  });
}

// Hero lines rise in one after another on load.
function playHeroEntrance() {
  $$(".hero-inner > *").forEach((el, i) => el.style.setProperty("--i", i));
  requestAnimationFrame(() => requestAnimationFrame(() => {
    document.documentElement.classList.add("is-loaded");
  }));
}

// The nav capsule tightens once the page has scrolled.
function bindHeaderScroll() {
  const header = $(".site-header");
  let queued = false;
  const update = () => { header.classList.toggle("is-scrolled", window.scrollY > 8); queued = false; };
  window.addEventListener("scroll", () => {
    if (!queued) { queued = true; requestAnimationFrame(update); }
  }, { passive: true });
  update();
}

// Glass catches a light that follows the pointer; cards and avatars tilt toward it.
function bindGlassLight() {
  if (!finePointer.matches || reduceMotion.matches) return;
  const LIT = ".card, .stats li, .values li, .event, .join-card, .faq details, .btn-ghost, .chip, .avatar";
  const TILT = ".card, .stats li, .avatar";
  const MAX_TILT = 7; // degrees
  let active = null;
  let last = null;
  let frame = 0;

  const release = (el) => {
    el.style.setProperty("--lit", 0);
    el.style.setProperty("--rx", "0deg");
    el.style.setProperty("--ry", "0deg");
    el.classList.remove("is-tracking");
  };

  const update = () => {
    frame = 0;
    const el = last.target instanceof Element ? last.target.closest(LIT) : null;
    if (active && active !== el) release(active);
    active = el;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const x = last.clientX - r.left;
    const y = last.clientY - r.top;
    el.style.setProperty("--mx", `${x}px`);
    el.style.setProperty("--my", `${y}px`);
    el.style.setProperty("--lit", 1);
    if (el.matches(TILT)) {
      const max = el.matches(".showcase-card") ? 3 : MAX_TILT;
      el.classList.add("tilt", "is-tracking");
      el.style.setProperty("--ry", `${((x / r.width - 0.5) * max).toFixed(2)}deg`);
      el.style.setProperty("--rx", `${((0.5 - y / r.height) * max).toFixed(2)}deg`);
    }
  };

  document.addEventListener("pointermove", (e) => {
    last = e;
    if (!frame) frame = requestAnimationFrame(update);
  }, { passive: true });
  document.documentElement.addEventListener("pointerleave", () => {
    if (active) release(active);
    active = null;
  });
}

// ---------- Project showcase (projects.html) ----------
// Line-art covers, chosen from each project's tag.
const COVER_ART = {
  language: '<rect pathLength="1" x="18" y="14" width="74" height="36" rx="11"/><path pathLength="1" d="M34 50 29 62 46 50"/><path pathLength="1" d="M31 27h48M31 37h32"/>'
    + '<rect pathLength="1" x="68" y="46" width="74" height="36" rx="11"/><path pathLength="1" d="M126 82l5 12-17-12"/><path pathLength="1" d="M81 59h48M81 69h26"/>',
  vision: '<path pathLength="1" d="M22 26V14h14M138 26V14h-14M22 74v12h14M138 74v12h-14"/>'
    + '<path pathLength="1" d="M36 50c15-21 73-21 88 0-15 21-73 21-88 0z"/><circle pathLength="1" cx="80" cy="50" r="12"/><circle pathLength="1" cx="80" cy="50" r="4"/>',
  data: '<path pathLength="1" d="M24 14v72h116"/><rect pathLength="1" x="38" y="60" width="12" height="26" rx="2"/><rect pathLength="1" x="62" y="48" width="12" height="38" rx="2"/>'
    + '<rect pathLength="1" x="86" y="54" width="12" height="32" rx="2"/><rect pathLength="1" x="110" y="36" width="12" height="50" rx="2"/>'
    + '<path pathLength="1" d="M44 40 68 26l24 10 24-18"/>',
  access: '<circle pathLength="1" cx="80" cy="50" r="36"/><circle pathLength="1" cx="80" cy="30" r="5"/><path pathLength="1" d="M58 42h44M80 42v20M80 62l-11 19M80 62l11 19"/>',
  code: '<path pathLength="1" d="M58 30 38 50l20 20M102 30l20 20-20 20M88 24 72 76"/>'
};

function coverKind(tag) {
  const t = tag.toLowerCase();
  if (/llm|language|chat|nlp/.test(t)) return "language";
  if (/vision|image|camera/.test(t)) return "vision";
  if (/data|analytic|chart/.test(t)) return "data";
  if (/accessib/.test(t)) return "access";
  return "code";
}

const projectTopics = (p) => p.tag.split("·").map((t) => t.trim()).filter(Boolean);

function showcaseCard(p) {
  const stack = (p.stack || []).filter(Boolean);
  const links = Object.entries(p.links || {}).filter(([, url]) => /^https?:\/\//.test(url || ""));
  const linkLabel = { code: "View code", demo: "Try the demo" };
  return `
    <article class="card showcase-card reveal">
      <div class="showcase-cover">
        <svg class="cover-art" viewBox="0 0 160 100" aria-hidden="true" focusable="false">${COVER_ART[coverKind(p.tag)]}</svg>
      </div>
      <div class="showcase-body">
        <span class="card-tag">${escapeHTML(p.tag)}</span>
        <h3>${escapeHTML(p.title)}</h3>
        <p>${escapeHTML(p.description)}</p>
        <p class="card-meta">by ${escapeHTML(p.author)}</p>
        ${stack.length ? `<ul class="stack" aria-label="Built with">${stack.map((t) => `<li>${escapeHTML(t)}</li>`).join("")}</ul>` : ""}
        ${links.length ? `<div class="project-links">${links.map(([kind, url]) =>
          `<a class="btn btn-ghost btn-small-ghost" href="${escapeHTML(url)}" target="_blank" rel="noopener">${escapeHTML(linkLabel[kind] || kind)}</a>`).join("")}</div>` : ""}
      </div>
    </article>`;
}

function initShowcase() {
  const grid = $("#showcase-grid");
  const bar = $("#showcase-filters");
  const count = $("#showcase-count");
  const topics = [...new Set(PROJECTS.flatMap(projectTopics))];

  const chip = (value, label, active) =>
    `<button class="chip${active ? " is-active" : ""}" data-topic="${escapeHTML(value)}" aria-pressed="${active}">${escapeHTML(label)}</button>`;
  bar.innerHTML = chip("all", "All", true) + topics.map((t) => chip(t, t, false)).join("");

  const show = (topic) => {
    const list = topic === "all" ? PROJECTS : PROJECTS.filter((p) => projectTopics(p).includes(topic));
    grid.innerHTML = list.map(showcaseCard).join("");
    const n = list.length;
    count.textContent = topic === "all"
      ? `${n} project${n === 1 ? "" : "s"}`
      : `${n} project${n === 1 ? "" : "s"} in ${topic}`;
    observeReveals();
  };

  bar.addEventListener("click", (e) => {
    const btn = e.target.closest(".chip");
    if (!btn) return;
    $$(".chip", bar).forEach((c) => {
      const on = c === btn;
      c.classList.toggle("is-active", on);
      c.setAttribute("aria-pressed", String(on));
    });
    show(btn.dataset.topic);
  });

  show("all");
}

// ---------- Hero neural network ----------
// A small feed-forward network drawn on a canvas. Signals start at the input
// layer, travel along the weights, light up each neuron they reach and fire
// onward to the next layer: a forward pass you can watch. Neurons near the
// pointer brighten and lean toward it, like attention.
function initNeuralNet() {
  const canvas = $(".neural-net");
  if (!canvas || !canvas.getContext) return;
  const ctx = canvas.getContext("2d");
  const hero = canvas.parentElement;
  const darkScheme = window.matchMedia("(prefers-color-scheme: dark)");

  const PALETTES = {
    dark: { line: "rgba(190, 205, 255, .10)", node: "rgba(220, 230, 255, .55)", signals: ["#7fb4ff", "#c08cff", "#ff8cc4", "#5ff0de"], blend: "lighter" },
    light: { line: "rgba(30, 45, 110, .12)", node: "rgba(30, 45, 110, .45)", signals: ["#2a63e8", "#7a3df0", "#d63d86", "#0f9e91"], blend: "source-over" }
  };
  let theme = darkScheme.matches ? PALETTES.dark : PALETTES.light;

  let width = 0, height = 0, dpr = 1;
  let layers = [];
  let signals = [];
  let pointer = null;
  let running = false;
  let frame = 0;
  let lastSpawn = 0;
  let lastTime = 0;

  const rand = (a, b) => a + Math.random() * (b - a);
  const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];

  function build() {
    const rect = hero.getBoundingClientRect();
    width = rect.width;
    height = rect.height;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const shape = width < 640 ? [3, 5, 5, 2] : [4, 6, 7, 6, 3];
    const left = width * (width < 640 ? 0.06 : 0.05);
    const right = width - left;
    layers = shape.map((count, li) => {
      const x = left + (right - left) * (li / (shape.length - 1));
      const top = height * 0.14;
      const span = height * 0.72;
      return Array.from({ length: count }, (_, ni) => ({
        layer: li,
        baseX: x + rand(-14, 14),
        baseY: top + span * ((ni + 0.5) / count) + rand(-10, 10),
        x: 0, y: 0,
        phase: rand(0, Math.PI * 2),
        glow: 0,
        color: pick(theme.signals)
      }));
    });
    signals = [];
  }

  function fire(from, layerIndex, color) {
    const next = layers[layerIndex + 1];
    if (!next || signals.length > 70) return;
    const fanOut = Math.random() < 0.35 ? 2 : 1;
    for (let k = 0; k < fanOut; k++) {
      signals.push({ from, to: pick(next), t: 0, speed: rand(0.55, 0.95), color });
    }
  }

  function step(dt, now) {
    // Neurons drift a little and lean toward the pointer.
    layers.flat().forEach((n) => {
      let x = n.baseX + Math.sin(now / 2400 + n.phase) * 6;
      let y = n.baseY + Math.cos(now / 2900 + n.phase) * 6;
      n.near = 0;
      if (pointer) {
        const dx = pointer.x - x, dy = pointer.y - y;
        const d = Math.hypot(dx, dy);
        if (d < 170) {
          n.near = 1 - d / 170;
          x += dx * n.near * 0.08;
          y += dy * n.near * 0.08;
        }
      }
      n.x = x; n.y = y;
      n.glow = Math.max(0, n.glow - dt * 1.4);
    });

    // A new input arrives every so often and starts a forward pass.
    if (now - lastSpawn > 420) {
      lastSpawn = now;
      const input = pick(layers[0]);
      input.glow = 1;
      fire(input, 0, pick(theme.signals));
    }

    signals = signals.filter((s) => {
      s.t += dt * s.speed;
      if (s.t < 1) return true;
      s.to.glow = 1;
      s.to.color = s.color;
      if (Math.random() < 0.8) fire(s.to, s.to.layer, s.color);
      return false;
    });
  }

  function draw() {
    ctx.clearRect(0, 0, width, height);

    // Weights
    ctx.lineWidth = 1;
    ctx.strokeStyle = theme.line;
    ctx.beginPath();
    for (let l = 0; l < layers.length - 1; l++) {
      for (const a of layers[l]) for (const b of layers[l + 1]) {
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
      }
    }
    ctx.stroke();

    ctx.globalCompositeOperation = theme.blend;

    // Signals: a bright head with a short tail along the weight
    for (const s of signals) {
      const hx = s.from.x + (s.to.x - s.from.x) * s.t;
      const hy = s.from.y + (s.to.y - s.from.y) * s.t;
      const tt = Math.max(0, s.t - 0.18);
      const tx = s.from.x + (s.to.x - s.from.x) * tt;
      const ty = s.from.y + (s.to.y - s.from.y) * tt;
      const grad = ctx.createLinearGradient(tx, ty, hx, hy);
      grad.addColorStop(0, "transparent");
      grad.addColorStop(1, s.color);
      ctx.strokeStyle = grad;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(tx, ty);
      ctx.lineTo(hx, hy);
      ctx.stroke();
      ctx.fillStyle = s.color;
      ctx.beginPath();
      ctx.arc(hx, hy, 2.2, 0, Math.PI * 2);
      ctx.fill();
    }

    // Neurons: a soft halo when they fire or the pointer is near
    for (const n of layers.flat()) {
      const energy = Math.max(n.glow, n.near * 0.7);
      if (energy > 0.02) {
        const r = 6 + energy * 16;
        const halo = ctx.createRadialGradient(n.x, n.y, 0, n.x, n.y, r);
        halo.addColorStop(0, n.color);
        halo.addColorStop(1, "transparent");
        ctx.globalAlpha = energy * 0.85;
        ctx.fillStyle = halo;
        ctx.beginPath();
        ctx.arc(n.x, n.y, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 1;
      }
      ctx.fillStyle = energy > 0.3 ? n.color : theme.node;
      ctx.beginPath();
      ctx.arc(n.x, n.y, 3 + energy * 1.5, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.globalCompositeOperation = "source-over";
  }

  function loop(now) {
    if (!running) return;
    const dt = Math.min((now - (lastTime || now)) / 1000, 0.05);
    lastTime = now;
    step(dt, now);
    draw();
    frame = requestAnimationFrame(loop);
  }

  function start() {
    if (running || reduceMotion.matches) return;
    running = true;
    lastTime = 0;
    frame = requestAnimationFrame(loop);
  }
  function stop() {
    running = false;
    cancelAnimationFrame(frame);
  }

  // A still frame with one pass mid-flight, for reduced motion.
  function drawStill() {
    step(0, 0);
    layers.forEach((layer, li) => {
      const n = layer[Math.floor(layer.length / 2)];
      n.glow = 0.9;
      if (layers[li + 1]) signals.push({ from: n, to: layers[li + 1][Math.floor(layers[li + 1].length / 2)], t: 0.6, speed: 0, color: theme.signals[li % theme.signals.length] });
    });
    draw();
    signals = [];
  }

  build();
  if (reduceMotion.matches) drawStill();

  // Run only while the hero is on screen and the tab is visible.
  let onScreen = true;
  new IntersectionObserver(([entry]) => {
    onScreen = entry.isIntersecting;
    if (onScreen && !document.hidden) start(); else stop();
  }).observe(hero);
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) stop(); else if (onScreen) start();
  });

  new ResizeObserver(() => {
    build();
    if (reduceMotion.matches) drawStill();
  }).observe(hero);

  darkScheme.addEventListener("change", () => {
    theme = darkScheme.matches ? PALETTES.dark : PALETTES.light;
    build();
    if (reduceMotion.matches) drawStill();
  });

  if (finePointer.matches) {
    hero.addEventListener("pointermove", (e) => {
      const r = hero.getBoundingClientRect();
      pointer = { x: e.clientX - r.left, y: e.clientY - r.top };
    }, { passive: true });
    hero.addEventListener("pointerleave", () => { pointer = null; });
  }
}

// ---------- Init ----------
document.addEventListener("DOMContentLoaded", () => {
  $("#year").textContent = new Date().getFullYear();
  if ($("#event-list")) { renderEvents(); bindFilters(); }
  if ($("#project-grid")) renderProjects();
  if ($("#team-grid")) renderTeam();
  if ($("#showcase-grid")) initShowcase();
  if ($("#join-form")) bindJoinForm();
  bindNav();
  tagStaticReveals();
  splitWords();
  playHeroEntrance();
  // Count up once the stat tiles have risen into place.
  setTimeout(animateCounters, reduceMotion.matches ? 0 : 700);
  observeReveals();
  bindHeaderScroll();
  bindGlassLight();
  initNeuralNet();
});
