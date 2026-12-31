(function () {
  "use strict";

  const DATA = window.PORTFOLIO_DATA;
  if (!DATA) return;

  /* ── Crisp Inline SVG Icons (Lucide-style, 1.75 stroke) ────────────────── */
  const ICONS = {
    sun: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>`,
    moon: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>`,
    menu: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M4 6h16M4 12h16M4 18h16"/></svg>`,
    x: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M18 6 6 18M6 6l12 12"/></svg>`,
    arrowRight: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 5l7 7-7 7"/></svg>`,
    arrowUpRight: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17 17 7M7 7h10v10"/></svg>`,
    mail: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>`,
    phone: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>`,
    copy: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect width="14" height="14" x="8" y="8" rx="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg>`,
    check: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>`,
    github: `<svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor"><path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.57.1.79-.25.79-.55 0-.27-.01-1.18-.02-2.14-3.2.69-3.87-1.36-3.87-1.36-.52-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.68 0-1.25.45-2.28 1.18-3.08-.12-.29-.51-1.46.11-3.04 0 0 .97-.31 3.16 1.18a10.97 10.97 0 0 1 5.76 0c2.19-1.49 3.16-1.18 3.16-1.18.62 1.58.23 2.75.11 3.04.74.8 1.18 1.83 1.18 3.08 0 4.41-2.69 5.38-5.25 5.67.41.35.78 1.05.78 2.12 0 1.53-.01 2.76-.01 3.14 0 .31.21.66.8.55A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z"/></svg>`,
    linkedin: `<svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor"><path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z"/></svg>`,
    leetcode: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>`,
    globe: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>`,
    video: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect width="14" height="12" x="2" y="6" rx="2"/><path d="m22 8-6 4 6 4V8Z"/></svg>`,
    award: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="6"/><path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"/></svg>`,
    trophy: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6M18 9h1.5a2.5 2.5 0 0 0 0-5H18M4 22h16M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22M18 2H6v7a6 6 0 0 0 12 0V2Z"/></svg>`,
    message: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/></svg>`,
    sparkles: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="m12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3Z"/></svg>`,
    send: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/></svg>`
  };

  /* ── Helpers ────────────────────────────────────────────────────────────── */
  const esc = (str) =>
    String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");

  const isRealUrl = (url) =>
    typeof url === "string" &&
    url.trim().length > 0 &&
    !url.trim().startsWith("PLACEHOLDER");

  let toastTimer = null;
  function showToast(msg) {
    const el = document.getElementById("toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("is-open");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("is-open"), 2400);
  }

  async function copyText(value, buttonEl, label) {
    try {
      await navigator.clipboard.writeText(value);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = value;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
    }
    if (buttonEl) {
      buttonEl.classList.add("is-copied");
      const box = buttonEl.querySelector(".copy-icon-box");
      if (box) box.innerHTML = ICONS.check;
      setTimeout(() => {
        buttonEl.classList.remove("is-copied");
        if (box) box.innerHTML = ICONS.copy;
      }, 1800);
    }
    showToast(`${label} copied to clipboard`);
  }

  function linkIcon(id) {
    if (id === "github") return ICONS.github;
    if (id === "linkedin") return ICONS.linkedin;
    if (id === "leetcode") return ICONS.leetcode;
    return ICONS.arrowUpRight;
  }

  function parseVideoEmbed(url) {
    if (!isRealUrl(url)) return null;
    const ytMatch = url.match(
      /(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([A-Za-z0-9_-]{6,})/
    );
    if (ytMatch) {
      return {
        type: "iframe",
        src: `https://www.youtube.com/embed/${ytMatch[1]}`
      };
    }
    const loomMatch = url.match(/loom\.com\/share\/([A-Za-z0-9]+)/);
    if (loomMatch) {
      return {
        type: "iframe",
        src: `https://www.loom.com/embed/${loomMatch[1]}`
      };
    }
    if (/\.(mp4|webm|ogg)(\?.*)?$/i.test(url)) {
      return { type: "video", src: url };
    }
    return { type: "iframe", src: url };
  }

  /* ── Theme Toggle ───────────────────────────────────────────────────────── */
  const themeBtn = document.getElementById("theme-toggle");
  function syncThemeIcon() {
    const theme = document.documentElement.getAttribute("data-theme") || "dark";
    themeBtn.innerHTML = theme === "dark" ? ICONS.sun : ICONS.moon;
    themeBtn.setAttribute(
      "aria-label",
      theme === "dark" ? "Switch to light theme" : "Switch to dark theme"
    );
  }
  syncThemeIcon();
  themeBtn.addEventListener("click", () => {
    const next =
      document.documentElement.getAttribute("data-theme") === "dark"
        ? "light"
        : "dark";
    document.documentElement.setAttribute("data-theme", next);
    try {
      localStorage.setItem("portfolio-theme", next);
    } catch {}
    syncThemeIcon();
  });

  /* ── Header Scroll & Mobile Menu ────────────────────────────────────────── */
  const header = document.getElementById("site-header");
  const mobileToggle = document.getElementById("mobile-menu-toggle");
  const mobileNav = document.getElementById("mobile-nav");
  mobileToggle.innerHTML = ICONS.menu;

  function updateHeader() {
    header.classList.toggle("is-scrolled", window.scrollY > 12);
  }
  updateHeader();
  window.addEventListener("scroll", updateHeader, { passive: true });

  mobileToggle.addEventListener("click", () => {
    const open = mobileNav.classList.toggle("is-open");
    mobileToggle.setAttribute("aria-expanded", String(open));
    mobileToggle.innerHTML = open ? ICONS.x : ICONS.menu;
  });

  mobileNav.querySelectorAll("a").forEach((a) =>
    a.addEventListener("click", () => {
      mobileNav.classList.remove("is-open");
      mobileToggle.setAttribute("aria-expanded", "false");
      mobileToggle.innerHTML = ICONS.menu;
    })
  );

  /* ── Render Hero ────────────────────────────────────────────────────────── */
  const { profile } = DATA;
  document.getElementById("nav-brand").textContent = profile.name;
  document.getElementById("hero-role-pill").textContent = profile.rolePill;
  document.getElementById("hero-title").innerHTML = `${esc(
    profile.heroPrefix
  )}<span class="muted-span">${esc(profile.heroHighlight)}</span>`;
  document.getElementById("hero-subtitle").textContent = profile.objective;
  document.getElementById(
    "hero-cta-projects"
  ).innerHTML = `View projects ${ICONS.arrowRight}`;

  const socialRow = document.getElementById("hero-social-row");
  socialRow.innerHTML =
    profile.links
      .map((link) => {
        if (isRealUrl(link.url)) {
          return `<a href="${esc(
            link.url
          )}" target="_blank" rel="noopener noreferrer" class="social-link">${linkIcon(
            link.id
          )}<span>${esc(link.label)}</span></a>`;
        }
        return `<button type="button" class="social-link is-placeholder" data-placeholder-msg="${esc(
          link.placeholderHint
        )}" title="${esc(link.placeholderHint)}">${linkIcon(link.id)}<span>${esc(
          link.label
        )}</span><span class="placeholder-dot" aria-hidden="true"></span></button>`;
      })
      .join("") +
    `<a href="mailto:${esc(profile.email)}" class="social-link" data-copy-email-toast="${esc(profile.email)}">${
      ICONS.mail
    }<span>Email</span></a>` +
    `<a href="tel:${esc(profile.phone)}" class="social-link">${
      ICONS.phone
    }<span>${esc(profile.phoneDisplay)}</span></a>`;

  socialRow.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-placeholder-msg]");
    if (btn) {
      showToast(btn.getAttribute("data-placeholder-msg"));
      return;
    }
    const mailLink = e.target.closest("[data-copy-email-toast]");
    if (mailLink) {
      copyText(mailLink.getAttribute("data-copy-email-toast"), null, "Email");
    }
  });

  // Hero Portrait (photo if provided, otherwise editorial monogram)
  const portraitEl = document.getElementById("hero-portrait");
  if (isRealUrl(profile.headshotUrl)) {
    portraitEl.innerHTML = `<img src="${esc(profile.headshotUrl)}" alt="${esc(
      profile.name
    )}" />`;
  } else {
    portraitEl.innerHTML = `
      <div class="portrait-monogram">
        <div class="monogram-top mono">
          <span>${esc(profile.location)}</span>
          <span>2026</span>
        </div>
        <div class="monogram-center">
          <div class="monogram-ring">
            <span class="monogram-initials display">${esc(
              profile.initials
            )}</span>
          </div>
          <div class="monogram-name display">${esc(profile.name)}</div>
          <div class="monogram-role">${esc(profile.rolePill)}</div>
        </div>
        <div class="monogram-bottom">
          <div class="monogram-stat">
            <span>Degree</span>
            <span>B.tech CE · 8.46 CGPA</span>
          </div>
          <div class="monogram-stat">
            <span>Focus</span>
            <span>RAG · Voice AI · Agents</span>
          </div>
          <div class="monogram-stat">
            <span>Experience</span>
            <span>Python · Django · Android</span>
          </div>
        </div>
      </div>`;
  }

  /* ── Render About, Education & Highlights ───────────────────────────────── */
  document.getElementById("about-title").textContent = profile.aboutTitle;
  document.getElementById("about-paragraphs").innerHTML = profile.aboutParagraphs
    .map((p) => `<p>${esc(p)}</p>`)
    .join("");

  document.getElementById("education-list").innerHTML = DATA.education
    .map(
      (edu) => `
      <li class="card card-hover edu-card">
        <div class="edu-top">
          <h4 class="edu-school display">${esc(edu.institution)}</h4>
          <span class="edu-dates mono">${esc(edu.dates)}</span>
        </div>
        <p class="edu-degree">${esc(edu.degree)}</p>
        <div class="edu-meta">
          <span>${esc(edu.score)}</span>
          <span>·</span>
          <span>${esc(edu.location)}</span>
        </div>
      </li>`
    )
    .join("");

  document.getElementById("highlights-col").innerHTML = profile.highlights
    .map(
      (h) => `
      <div class="card highlight-card">
        <h3 class="highlight-title display">${esc(h.title)}</h3>
        <p class="highlight-sub">${esc(h.subtitle)}</p>
      </div>`
    )
    .join("");

  /* ── Render Experience ──────────────────────────────────────────────────── */
  document.getElementById("experience-list").innerHTML = DATA.experience
    .map(
      (exp) => `
      <li class="card card-hover exp-card reveal">
        <div class="exp-header">
          <div>
            <h3 class="exp-role display">${esc(
              exp.role
            )} · <span class="exp-company">${esc(exp.company)}</span></h3>
            <p class="exp-location">${esc(exp.location)}</p>
          </div>
          <span class="exp-dates mono">${esc(exp.dates)}</span>
        </div>
        <ul class="bullet-list">
          ${exp.bullets
            .map(
              (b) =>
                `<li class="bullet-item"><span class="bullet-dot" aria-hidden="true"></span><span>${esc(
                  b
                )}</span></li>`
            )
            .join("")}
        </ul>
        <div class="pill-row">
          ${exp.skills
            .map((s) => `<span class="pill pill-sm">${esc(s)}</span>`)
            .join("")}
        </div>
      </li>`
    )
    .join("");

  /* ── Render Projects & Category Filter Tabs ─────────────────────────────── */
  const categories = ["All", "AI & ML", "Android"];
  let activeCategory = "All";
  const tabsEl = document.getElementById("project-filter-tabs");
  const projectsGrid = document.getElementById("projects-grid");

  function renderTabs() {
    tabsEl.innerHTML = categories
      .map((cat) => {
        const count =
          cat === "All"
            ? DATA.projects.length
            : DATA.projects.filter((p) => p.category === cat).length;
        const active = cat === activeCategory;
        return `
          <button
            type="button"
            role="tab"
            aria-selected="${active}"
            class="filter-tab${active ? " is-active" : ""}"
            data-category="${esc(cat)}"
          >
            <span>${esc(cat)}</span>
            <span class="filter-count mono">${count}</span>
          </button>`;
      })
      .join("");
  }

  function renderProjects() {
    const list =
      activeCategory === "All"
        ? DATA.projects
        : DATA.projects.filter((p) => p.category === activeCategory);

    projectsGrid.innerHTML = list
      .map((p) => {
        const primaryUrl = isRealUrl(p.links.liveApi)
          ? p.links.liveApi
          : isRealUrl(p.links.github)
          ? p.links.github
          : "";
        const quickIcon = isRealUrl(p.links.liveApi)
          ? ICONS.arrowUpRight
          : ICONS.github;

        return `
          <button
            type="button"
            class="card card-hover project-card reveal is-visible"
            data-project-id="${esc(p.id)}"
          >
            <div class="project-card-top">
              <div class="project-title-wrap">
                <h3 class="project-title display">${esc(p.title)}</h3>
                ${
                  p.badge
                    ? `<span class="pill pill-xs pill-accent">${esc(
                        p.badge
                      )}</span>`
                    : ""
                }
              </div>
              ${
                primaryUrl
                  ? `<a href="${esc(
                      primaryUrl
                    )}" target="_blank" rel="noopener noreferrer" class="project-quick-link" data-stop-card aria-label="Open ${esc(
                      p.title
                    )}">${quickIcon}</a>`
                  : `<span class="project-quick-link" title="Placeholder link slot available inside details">${ICONS.arrowUpRight}</span>`
              }
            </div>

            <p class="project-summary">${esc(p.summary)}</p>

            ${
              p.metrics?.length
                ? `<div class="project-metrics">
                    ${p.metrics
                      .map(
                        (m) => `
                        <div class="metric-item">
                          <span class="metric-value display">${esc(
                            m.value
                          )}</span>
                          <span class="metric-label">${esc(m.label)}</span>
                        </div>`
                      )
                      .join("")}
                  </div>`
                : ""
            }

            <div class="project-pills">
              ${p.tech
                .map((t) => `<span class="pill pill-xs">${esc(t)}</span>`)
                .join("")}
            </div>

            <div class="project-footer">
              <span class="view-details">View details ${ICONS.arrowUpRight}</span>
              <span class="project-meta-cat mono">${esc(p.category)}</span>
            </div>
          </button>`;
      })
      .join("");
  }

  renderTabs();
  renderProjects();

  tabsEl.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-category]");
    if (!btn) return;
    activeCategory = btn.getAttribute("data-category");
    renderTabs();
    renderProjects();
  });

  projectsGrid.addEventListener("click", (e) => {
    if (e.target.closest("[data-stop-card]")) return;
    const card = e.target.closest("[data-project-id]");
    if (!card) return;
    const proj = DATA.projects.find(
      (p) => p.id === card.getAttribute("data-project-id")
    );
    if (proj) openProjectModal(proj);
  });

  /* ── Render Skills ──────────────────────────────────────────────────────── */
  document.getElementById("skills-grid").innerHTML = DATA.skills
    .map(
      (group) => `
      <div class="card skill-card reveal">
        <h3 class="skill-title">${esc(group.category)}</h3>
        <div class="pill-row">
          ${group.items
            .map((item) => `<span class="pill pill-md">${esc(item)}</span>`)
            .join("")}
        </div>
      </div>`
    )
    .join("");

  /* ── Render Certifications & Hackathons ─────────────────────────────────── */
  document.getElementById("certifications-grid").innerHTML =
    DATA.certifications
      .map(
        (cert) => `
        <div class="card card-hover cred-card reveal">
          <div class="cred-top">
            <h4 class="cred-title display">${esc(cert.title)}</h4>
            <span class="cred-meta" aria-hidden="true">${ICONS.award}</span>
          </div>
          <span class="cred-meta">${esc(cert.kind)}</span>
          ${
            isRealUrl(cert.url)
              ? `<a href="${esc(
                  cert.url
                )}" target="_blank" rel="noopener noreferrer" class="view-details" style="margin-top:0.5rem">Verify credential ${
                  ICONS.arrowUpRight
                }</a>`
              : ""
          }
        </div>`
      )
      .join("");

  document.getElementById("achievements-grid").innerHTML = DATA.achievements
    .map(
      (ach) => `
      <div class="card card-hover cred-card reveal">
        <div class="cred-top">
          <h4 class="cred-title display">${esc(ach.title)}</h4>
          <span class="cred-meta" aria-hidden="true">${ICONS.trophy}</span>
        </div>
        <span class="cred-meta">${esc(ach.meta)}</span>
        <p class="cred-desc">${esc(ach.description)}</p>
      </div>`
    )
    .join("");

  /* ── Render Contact & Footer ────────────────────────────────────────────── */
  const copyRow = document.getElementById("copy-row");
  copyRow.innerHTML = `
    <button type="button" class="copy-chip" id="copy-email-btn" aria-label="Copy email address">
      <span class="mono">${esc(profile.email)}</span>
      <span class="copy-icon-box">${ICONS.copy}</span>
    </button>
    <button type="button" class="copy-chip" id="copy-phone-btn" aria-label="Copy phone number">
      <span class="mono">${esc(profile.phoneDisplay)}</span>
      <span class="copy-icon-box">${ICONS.copy}</span>
    </button>`;

  document
    .getElementById("copy-email-btn")
    .addEventListener("click", function () {
      copyText(profile.email, this, "Email");
    });
  document
    .getElementById("copy-phone-btn")
    .addEventListener("click", function () {
      copyText(profile.phone, this, "Phone number");
    });

  const contactActions = document.getElementById("contact-actions");
  const gmailComposeUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
    profile.email
  )}&su=${encodeURIComponent("Opportunity for " + profile.name)}`;
  const mailtoUrl = `mailto:${profile.email}?subject=${encodeURIComponent(
    "Opportunity for " + profile.name
  )}`;

  contactActions.innerHTML =
    `<a href="${esc(
      gmailComposeUrl
    )}" target="_blank" rel="noopener noreferrer" class="btn-primary">${
      ICONS.mail
    }<span>Email me</span></a>` +
    `<a href="${esc(
      mailtoUrl
    )}" class="btn-outline" data-copy-email-toast="${esc(
      profile.email
    )}"><span>Mail App</span></a>` +
    profile.links
      .map((l) =>
        isRealUrl(l.url)
          ? `<a href="${esc(
              l.url
            )}" target="_blank" rel="noopener noreferrer" class="btn-outline">${linkIcon(
              l.id
            )}<span>${esc(l.label)}</span></a>`
          : `<button type="button" class="btn-outline" data-placeholder-msg="${esc(
              l.placeholderHint
            )}">${linkIcon(l.id)}<span>${esc(l.label)}</span></button>`
      )
      .join("") +
    `<button type="button" class="btn-outline" data-open-resume>Résumé ${ICONS.arrowUpRight}</button>`;

  contactActions.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-placeholder-msg]");
    if (btn) {
      showToast(btn.getAttribute("data-placeholder-msg"));
      return;
    }
    const mailLink = e.target.closest("[data-copy-email-toast]");
    if (mailLink) {
      copyText(mailLink.getAttribute("data-copy-email-toast"), null, "Email");
    }
  });

  document.getElementById(
    "footer-copy"
  ).textContent = `© 2026 ${profile.name}`;
  document.getElementById("footer-location").textContent = profile.location;

  /* ── Project Detail Modal ───────────────────────────────────────────────── */
  const projectModal = document.getElementById("project-modal");
  const pmTitle = document.getElementById("pm-title");
  const pmSubtitle = document.getElementById("pm-subtitle");
  const pmBody = document.getElementById("pm-body");

  document
    .querySelectorAll("[data-close-modal]")
    .forEach((btn) => (btn.innerHTML = ICONS.x));

  function openProjectModal(proj) {
    pmTitle.textContent = proj.title;
    pmSubtitle.textContent = `${proj.category}${
      proj.badge ? ` · ${proj.badge}` : ""
    } · ${proj.tech.join(", ")}`;

    const githubLink = isRealUrl(proj.links.github)
      ? `<a href="${esc(
          proj.links.github
        )}" target="_blank" rel="noopener noreferrer" class="btn-outline btn-sm">${
          ICONS.github
        }<span>GitHub Repo</span>${ICONS.arrowUpRight}</a>`
      : `<span class="slot-btn" title="Paste your GitHub repo URL in data.js">${ICONS.github}<span>GitHub Repo</span><span class="slot-tag">Slot</span></span>`;

    const renderApiLink =
      proj.id === "resume-rag-analyzer" || isRealUrl(proj.links.liveApi)
        ? isRealUrl(proj.links.liveApi)
          ? `<a href="${esc(
              proj.links.liveApi
            )}" target="_blank" rel="noopener noreferrer" class="btn-primary btn-sm">${
              ICONS.globe
            }<span>Open Live API</span>${ICONS.arrowUpRight}</a>`
          : `<span class="slot-btn" title="Paste your Render API URL in data.js">${ICONS.globe}<span>Render Live API</span><span class="slot-tag">Slot</span></span>`
        : "";

    const demoVideoLink = isRealUrl(proj.links.demoVideo)
      ? `<a href="${esc(
          proj.links.demoVideo
        )}" target="_blank" rel="noopener noreferrer" class="btn-outline btn-sm">${
          ICONS.video
        }<span>Watch Demo Video</span>${ICONS.arrowUpRight}</a>`
      : `<span class="slot-btn" title="Demo video coming soon — paste URL in data.js once recorded">${ICONS.video}<span>Demo Video</span><span class="slot-tag">Coming soon</span></span>`;

    // Build preview area (Live API iframe, Video embed, or clean placeholder slot)
    const videoEmbed = parseVideoEmbed(proj.links.demoVideo);
    let previewHtml = "";
    if (videoEmbed) {
      previewHtml = `
        <div class="preview-block">
          <div class="preview-header">
            <span class="sub-eyebrow">Demo Video</span>
            <a href="${esc(
              proj.links.demoVideo
            )}" target="_blank" rel="noopener noreferrer" class="view-details">Open in new tab ${
        ICONS.arrowUpRight
      }</a>
          </div>
          <div class="preview-frame-wrap">
            ${
              videoEmbed.type === "video"
                ? `<video src="${esc(videoEmbed.src)}" controls playsinline></video>`
                : `<iframe src="${esc(
                    videoEmbed.src
                  )}" title="${esc(
                    proj.title
                  )} demo video" allowfullscreen loading="lazy"></iframe>`
            }
          </div>
        </div>`;
    } else if (isRealUrl(proj.links.liveApi)) {
      previewHtml = `
        <div class="preview-block">
          <div class="preview-header">
            <span class="sub-eyebrow">Live Preview</span>
            <a href="${esc(
              proj.links.liveApi
            )}" target="_blank" rel="noopener noreferrer" class="view-details">Open in new tab ${
        ICONS.arrowUpRight
      }</a>
          </div>
          <div class="preview-frame-wrap">
            <iframe src="${esc(
              proj.links.liveApi
            )}" title="${esc(proj.title)} live preview" loading="lazy"></iframe>
            <a href="${esc(
              proj.links.liveApi
            )}" target="_blank" rel="noopener noreferrer" class="preview-float-btn">Open ${
        ICONS.arrowUpRight
      }</a>
          </div>
        </div>`;
    } else {
      previewHtml = `
        <div class="preview-block">
          <div class="preview-header">
            <span class="sub-eyebrow">${
              proj.id === "resume-rag-analyzer"
                ? "Live API &amp; Demo Video Slot"
                : "Demo Video Slot"
            }</span>
          </div>
          <div class="preview-frame-wrap">
            <div class="preview-placeholder">
              ${ICONS.video}
              <p class="preview-placeholder-title">${esc(
                proj.id === "resume-rag-analyzer"
                  ? "Ready for your Render API & demo video URL"
                  : "Ready for your demo video or walkthrough link"
              )}</p>
              <p class="preview-placeholder-sub">
                Add ${
                  proj.id === "resume-rag-analyzer"
                    ? "<code>links.liveApi</code> or "
                    : ""
                }<code>links.demoVideo</code> (YouTube, Loom, or MP4) for <strong>${esc(
        proj.title
      )}</strong> inside <code>data.js</code> to render an interactive preview here.
              </p>
            </div>
          </div>
        </div>`;
    }

    pmBody.innerHTML = `
      <div class="modal-pills">
        ${proj.tech
          .map((t) => `<span class="pill pill-sm">${esc(t)}</span>`)
          .join("")}
      </div>

      <p class="modal-summary">${esc(proj.summary)}</p>

      <ul class="bullet-list">
        ${proj.bullets
          .map(
            (b) =>
              `<li class="bullet-item"><span class="bullet-dot" aria-hidden="true"></span><span>${esc(
                b
              )}</span></li>`
          )
          .join("")}
      </ul>

      ${
        proj.metrics?.length
          ? `<div class="modal-metrics">
              ${proj.metrics
                .map(
                  (m) => `
                  <div class="metric-item">
                    <span class="metric-value display">${esc(m.value)}</span>
                    <span class="metric-label">${esc(m.label)}</span>
                  </div>`
                )
                .join("")}
            </div>`
          : ""
      }

      <div class="modal-links-row">
        ${renderApiLink}
        ${githubLink}
        ${demoVideoLink}
      </div>

      ${previewHtml}
    `;

    openModal(projectModal);
  }

  /* ── Résumé Modal ───────────────────────────────────────────────────────── */
  const resumeModal = document.getElementById("resume-modal");
  const resumeBody = document.getElementById("resume-modal-body");
  const resumeDownloadBtn = document.getElementById("resume-download-btn");

  function buildResumeHtml() {
    const p = DATA.profile;
    return `
      <article class="resume-sheet">
        <header class="rs-header">
          <div>
            <h1 class="rs-name">${esc(p.name)}</h1>
            <div class="rs-links">${p.links
              .map((l) => esc(l.label))
              .join(" | ")}</div>
          </div>
          <div class="rs-contact">
            <div>${esc(p.location)}</div>
            <div>${esc(p.email)} | ${esc(p.phone)}</div>
          </div>
        </header>

        <section class="rs-section">
          <h2 class="rs-section-title">Objective</h2>
          <p style="margin:0">${esc(p.objective)}</p>
        </section>

        <section class="rs-section">
          <h2 class="rs-section-title">Experience</h2>
          ${DATA.experience
            .map(
              (exp) => `
              <div class="rs-item">
                <div class="rs-item-head">
                  <div>
                    <div class="rs-item-title">${esc(exp.role)}</div>
                    <div class="rs-item-sub">${esc(exp.company)}</div>
                  </div>
                  <div style="text-align:right">
                    <div class="rs-item-date">${esc(exp.dates)}</div>
                    <div class="rs-item-sub">${esc(exp.location)}</div>
                  </div>
                </div>
                <ul class="rs-bullets">
                  ${exp.bullets.map((b) => `<li>${esc(b)}</li>`).join("")}
                </ul>
              </div>`
            )
            .join("")}
        </section>

        <section class="rs-section">
          <h2 class="rs-section-title">Projects</h2>
          ${DATA.projects
            .map(
              (proj) => `
              <div class="rs-item">
                <div class="rs-item-head">
                  <div class="rs-item-title">${esc(proj.title)}${
                proj.id === "resume-rag-analyzer" ? " | Live API" : ""
              }</div>
                  <div class="rs-item-sub">${esc(proj.tech.join(", "))}</div>
                </div>
                <ul class="rs-bullets">
                  ${proj.bullets.map((b) => `<li>${esc(b)}</li>`).join("")}
                </ul>
              </div>`
            )
            .join("")}
        </section>

        <section class="rs-section">
          <h2 class="rs-section-title">Technical Skills</h2>
          <table class="rs-skills-table">
            ${DATA.skills
              .map(
                (s) => `
                <tr>
                  <td>${esc(s.category)}</td>
                  <td>: ${esc(s.items.join(", "))}</td>
                </tr>`
              )
              .join("")}
          </table>
        </section>

        <section class="rs-section">
          <h2 class="rs-section-title">Education</h2>
          ${DATA.education
            .map(
              (edu) => `
              <div class="rs-item">
                <div class="rs-item-head">
                  <div>
                    <div class="rs-item-title">${esc(edu.degree)}</div>
                    <div class="rs-item-sub">${esc(edu.institution)}, ${esc(
                edu.location
              )}</div>
                  </div>
                  <div style="text-align:right">
                    <div class="rs-item-date">${esc(edu.dates)}</div>
                    <div class="rs-item-sub">${esc(edu.score)}</div>
                  </div>
                </div>
              </div>`
            )
            .join("")}
        </section>

        <section class="rs-section">
          <h2 class="rs-section-title">Certifications</h2>
          <ul class="rs-bullets">
            ${DATA.certifications
              .map((c) => `<li>${esc(c.title)}</li>`)
              .join("")}
          </ul>
        </section>

        <section class="rs-section">
          <h2 class="rs-section-title">Achievements</h2>
          <ul class="rs-bullets">
            ${DATA.achievements
              .map((a) => `<li>${esc(a.description)}</li>`)
              .join("")}
          </ul>
        </section>
      </article>`;
  }

  function openResumeModal() {
    if (isRealUrl(profile.resumePdfUrl)) {
      resumeBody.innerHTML = `<iframe class="resume-iframe" src="${esc(
        profile.resumePdfUrl
      )}" title="Résumé PDF"></iframe>`;
      resumeDownloadBtn.textContent = "Download PDF";
      resumeDownloadBtn.onclick = () => {
        const a = document.createElement("a");
        a.href = profile.resumePdfUrl;
        a.download = "";
        a.click();
      };
    } else {
      resumeBody.innerHTML = buildResumeHtml();
      resumeDownloadBtn.textContent = "Download / Print";
      resumeDownloadBtn.onclick = () => window.print();
    }
    openModal(resumeModal);
  }

  document.querySelectorAll("[data-open-resume]").forEach((btn) => {
    btn.addEventListener("click", openResumeModal);
  });

  function openModal(el) {
    el.classList.add("is-open");
    document.body.style.overflow = "hidden";
  }

  function closeModal(el) {
    el.classList.remove("is-open");
    if (!document.querySelector(".modal-backdrop.is-open")) {
      document.body.style.overflow = "";
    }
  }

  document.querySelectorAll(".modal-backdrop").forEach((backdrop) => {
    backdrop.addEventListener("click", (e) => {
      if (e.target === backdrop) closeModal(backdrop);
    });
  });

  document.querySelectorAll("[data-close-modal]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = document.getElementById(
        btn.getAttribute("data-close-modal")
      );
      if (target) closeModal(target);
    });
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      document
        .querySelectorAll(".modal-backdrop.is-open")
        .forEach((m) => closeModal(m));
    }
  });

  /* ── AI Chat Assistant Drawer (Resume-grounded local engine) ────────────── */
  const chatFab = document.getElementById("chat-fab");
  const chatDrawer = document.getElementById("chat-drawer");
  const chatClose = document.getElementById("chat-close-btn");
  const chatAvatar = document.getElementById("chat-avatar");
  const chatMessages = document.getElementById("chat-messages");
  const chatForm = document.getElementById("chat-form");
  const chatInput = document.getElementById("chat-input");
  const chatSend = document.getElementById("chat-send-btn");

  chatAvatar.innerHTML = ICONS.sparkles;
  chatClose.innerHTML = ICONS.x;
  chatSend.innerHTML = ICONS.send;
  chatFab.innerHTML = ICONS.message;

  function setChatOpen(open) {
    chatDrawer.classList.toggle("is-open", open);
    chatDrawer.setAttribute("aria-hidden", String(!open));
    chatFab.classList.toggle("is-open", open);
    chatFab.setAttribute("aria-expanded", String(open));
    chatFab.innerHTML = open ? ICONS.x : ICONS.message;
    if (open) chatInput.focus();
  }

  chatFab.addEventListener("click", () =>
    setChatOpen(!chatDrawer.classList.contains("is-open"))
  );
  chatClose.addEventListener("click", () => setChatOpen(false));

  function appendBubble(text, role) {
    const div = document.createElement("div");
    div.className = `chat-bubble chat-bubble--${role}`;
    div.textContent = text;
    chatMessages.appendChild(div);
    chatMessages.scrollTop = chatMessages.scrollHeight;
  }

  function renderWelcome() {
    appendBubble(
      `Hi! I'm Laksh's resume assistant. Ask me about Vaani Desk, Resume RAG Analyzer, Android apps, work experience, skills, education, certifications, or hackathons.`,
      "bot"
    );
    const label = document.createElement("p");
    label.className = "chat-prompts-label";
    label.textContent = "Try asking";
    chatMessages.appendChild(label);

    const wrap = document.createElement("div");
    wrap.className = "chat-prompts";
    DATA.suggestedPrompts.forEach((prompt) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "chat-prompt-btn";
      btn.textContent = prompt;
      btn.addEventListener("click", () => {
        wrap.remove();
        label.remove();
        handleUserMessage(prompt);
      });
      wrap.appendChild(btn);
    });
    chatMessages.appendChild(wrap);
  }
  renderWelcome();

  function answerQuestion(query) {
    const q = query.toLowerCase();

    if (q.includes("vaani") || q.includes("voice") || q.includes("guardrail")) {
      const p = DATA.projects.find((x) => x.id === "vaani-desk");
      return `${p.title} (${p.tech.join(", ")})\n• ${p.bullets.join("\n• ")}\n\nGitHub: ${p.links.github}`;
    }
    if (q.includes("rag") || q.includes("resume analyzer") || q.includes("render") || q.includes("chromadb")) {
      const p = DATA.projects.find((x) => x.id === "resume-rag-analyzer");
      return `${p.title} — Live API (${p.tech.join(", ")})\n• ${p.bullets.join("\n• ")}\n\nLive API: ${p.links.liveApi}\nGitHub: ${p.links.github}`;
    }
    if (q.includes("stock") || q.includes("market") || q.includes("yfinance") || q.includes("plotly")) {
      const p = DATA.projects.find((x) => x.id === "stock-market-predictions");
      return `${p.title} (${p.tech.join(", ")})\n• ${p.bullets.join("\n• ")}\n\nGitHub: ${p.links.github}`;
    }
    if (q.includes("3d") || q.includes("pifuhd") || q.includes("reconstruct") || q.includes("pytorch")) {
      const p = DATA.projects.find((x) => x.id === "3d-model-construction");
      return `${p.title} (${p.tech.join(", ")})\n• ${p.bullets.join("\n• ")}\n\nGitHub: ${p.links.github}`;
    }
    if (q.includes("sign language") || q.includes("lstm") || q.includes("mediapipe")) {
      const p = DATA.projects.find((x) => x.id === "sign-language-recognition");
      return `${p.title} (${p.tech.join(", ")})\n• ${p.bullets.join("\n• ")}\n\nGitHub: ${p.links.github}`;
    }
    if (q.includes("goldicash") || q.includes("reward")) {
      const p = DATA.projects.find((x) => x.id === "goldicash-app");
      return `${p.title} (${p.tech.join(", ")})\n• ${p.bullets.join("\n• ")}\nLaksh also worked on the live production GoldiCash Reward App at PD Avenue pvt ltd.`;
    }
    if (q.includes("astro") || q.includes("socket") || q.includes("kotlin")) {
      const p = DATA.projects.find((x) => x.id === "myastrotalk-app");
      return `${p.title} (${p.tech.join(", ")})\n• ${p.bullets.join("\n• ")}`;
    }
    if (q.includes("experience") || q.includes("work") || q.includes("company") || q.includes("pd avenue") || q.includes("marquee")) {
      return DATA.experience
        .map(
          (e) =>
            `${e.role} at ${e.company} (${e.dates}, ${e.location})\n• ${e.bullets.join("\n• ")}`
        )
        .join("\n\n");
    }
    if (q.includes("education") || q.includes("cgpa") || q.includes("college") || q.includes("charotar") || q.includes("jee")) {
      return DATA.education
        .map((e) => `${e.degree} — ${e.institution} (${e.dates}) · ${e.score}`)
        .join("\n");
    }
    if (q.includes("skill") || q.includes("tech") || q.includes("stack") || q.includes("language")) {
      return DATA.skills
        .map((s) => `${s.category}: ${s.items.join(", ")}`)
        .join("\n");
    }
    if (q.includes("certif") || q.includes("hackathon") || q.includes("achievement") || q.includes("sih") || q.includes("smart india") || q.includes("geeks")) {
      return (
        "Certifications:\n• " +
        DATA.certifications.map((c) => c.title).join("\n• ") +
        "\n\nAchievements:\n• " +
        DATA.achievements.map((a) => a.description).join("\n• ")
      );
    }
    if (q.includes("contact") || q.includes("email") || q.includes("phone") || q.includes("hire") || q.includes("location") || q.includes("linkedin") || q.includes("github")) {
      const li = profile.links.find((l) => l.id === "linkedin")?.url || "N/A";
      const gh = profile.links.find((l) => l.id === "github")?.url || "N/A";
      return `Location: ${profile.location}\nEmail: ${profile.email}\nPhone: ${profile.phoneDisplay}\nLinkedIn: ${li}\nGitHub: ${gh}\nRole target: AI Agent & Automation Engineer.`;
    }
    if (q.includes("project")) {
      return (
        "Projects on Laksh's resume:\n" +
        DATA.projects
          .map((p) => `• ${p.title} [${p.category}] — ${p.tech.join(", ")}`)
          .join("\n") +
        "\n\nAsk about any project by name for full details and metrics."
      );
    }

    return `${profile.objective}\n\nTry asking about "Vaani Desk", "Resume RAG Analyzer", "Experience", "Skills", "Education", or "Certifications & Hackathons".`;
  }

  function handleUserMessage(text) {
    const clean = text.trim();
    if (!clean) return;
    appendBubble(clean, "user");
    chatInput.value = "";
    chatInput.style.height = "auto";
    chatSend.disabled = true;
    setTimeout(() => appendBubble(answerQuestion(clean), "bot"), 180);
  }

  chatInput.addEventListener("input", () => {
    chatInput.style.height = "auto";
    chatInput.style.height = `${Math.min(chatInput.scrollHeight, 96)}px`;
    chatSend.disabled = chatInput.value.trim().length === 0;
  });

  chatInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleUserMessage(chatInput.value);
    }
  });

  chatForm.addEventListener("submit", (e) => {
    e.preventDefault();
    handleUserMessage(chatInput.value);
  });

  /* ── Scroll Reveal Observer ─────────────────────────────────────────────── */
  const revealEls = document.querySelectorAll(".reveal");
  function revealPassed() {
    const cutoff = window.innerHeight + 80;
    revealEls.forEach((el) => {
      if (el.getBoundingClientRect().top <= cutoff) {
        el.classList.add("is-visible");
      }
    });
  }
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.01, rootMargin: "0px 0px 80px 0px" }
    );
    revealEls.forEach((el) => observer.observe(el));
    revealPassed();
    window.addEventListener("scroll", revealPassed, { passive: true });
    window.addEventListener("hashchange", () => setTimeout(revealPassed, 120));
  } else {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  }
})();
