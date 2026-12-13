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
  $$(".chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      $$(".chip").forEach((c) => c.classList.remove("is-active"));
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
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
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

// ---------- Init ----------
document.addEventListener("DOMContentLoaded", () => {
  $("#year").textContent = new Date().getFullYear();
  renderEvents();
  renderProjects();
  renderTeam();
  bindFilters();
  bindNav();
  bindJoinForm();
  animateCounters();
  observeReveals();
});
