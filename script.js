
(() => {
  "use strict";

  const STORAGE_KEY = "sazib_portfolio_data_v1";
  const THEME_KEY = "sazib_portfolio_theme";

  let portfolioData = loadData();

  const $ = (id) => document.getElementById(id);
  const qa = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));

  function clone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }
  function deepMerge(target, source) {
    if (!source || typeof source !== "object") return target;
    const out = Array.isArray(target) ? [...target] : { ...target };
    for (const key of Object.keys(source)) {
      const srcVal = source[key];
      const tgtVal = target ? target[key] : undefined;
      if (Array.isArray(srcVal)) out[key] = srcVal;
      else if (srcVal && typeof srcVal === "object")
        out[key] = deepMerge(
          tgtVal && typeof tgtVal === "object" ? tgtVal : {},
          srcVal,
        );
      else out[key] = srcVal;
    }
    return out;
  }
  function escapeHTML(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }
  function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(email).trim());
  }
  function isValidUrl(url) {
    if (!url) return false;
    try {
      const u = new URL(url);
      return u.protocol === "http:" || u.protocol === "https:";
    } catch {
      return false;
    }
  }
  function normalizePhoneForTel(phone) {
    return String(phone || "").replace(/[^\d+]/g, "");
  }
  function setText(id, value) {
    const el = $(id);
    if (el) el.textContent = value;
  }
  function setHref(id, value) {
    const el = $(id);
    if (el) el.href = value;
  }
  function showToast(message, type = "info") {
    const wrap = $("toastWrap");
    if (!wrap) return;
    const item = document.createElement("div");
    item.className = `toast-item ${type}`;
    const icon =
      type === "success"
        ? "bi-check-circle-fill"
        : type === "error"
          ? "bi-exclamation-triangle-fill"
          : "bi-info-circle-fill";
    item.innerHTML = `<i class="bi ${icon}"></i><span>${escapeHTML(message)}</span>`;
    wrap.appendChild(item);
    setTimeout(() => {
      item.style.opacity = "0";
      item.style.transform = "translateY(-6px)";
      setTimeout(() => item.remove(), 250);
    }, 3200);
  }

  function loadData() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return clone(DEFAULT_PORTFOLIO_DATA);
      return deepMerge(clone(DEFAULT_PORTFOLIO_DATA), JSON.parse(raw));
    } catch {
      return clone(DEFAULT_PORTFOLIO_DATA);
    }
  }

  function getSkillIcon(name) {
    const n = name.toLowerCase();
    const map = {
      html5: "bi-filetype-html",
      html: "bi-filetype-html",
      css3: "bi-filetype-css",
      css: "bi-filetype-css",
      bootstrap: "bi-bootstrap",
      javascript: "bi-filetype-js",
      jquery: "bi-braces",
      "react.js": "bi-filetype-jsx",
      react: "bi-filetype-jsx",
      "vue.js": "bi-lightning-charge",
      vue: "bi-lightning-charge",
      php: "bi-filetype-php",
      laravel: "bi-layers",
      wordpress: "bi-wordpress",
      mysql: "bi-database-fill",
    };
    return map[n] || "bi-code-square";
  }

  function renderHero() {
    const p = portfolioData.personal;
    setText("heroEyebrow", p.title);
    setText("heroName", p.name);
    setText("heroIntro", p.heroIntro);
    setText("heroLocation", p.location);
    setText("availabilityText", p.availability);
    setText("aboutName", p.name);
    setText("aboutRole", p.title);
    setText("infoName", p.name);
    setText("infoRole", p.title);
    setText("infoLocation", p.location);
    const email = p.email || "";
    const phone = p.phone || "";
    const tel = normalizePhoneForTel(phone);
    const infoEmail = $("infoEmail");
    if (infoEmail) {
      infoEmail.textContent = email;
      infoEmail.href = `mailto:${email}`;
    }
    const infoPhone = $("infoPhone");
    if (infoPhone) {
      infoPhone.textContent = phone;
      infoPhone.href = `tel:${tel}`;
    }
    setHref("heroGithub", p.github || "#");
    setHref("heroLinkedin", p.linkedin || "#");
    setHref("heroEmail", `mailto:${email}`);
    setHref("contactGithub", p.github || "#");
    setHref("contactLinkedin", p.linkedin || "#");
    setHref("footerGithub", p.github || "#");
    setHref("footerLinkedin", p.linkedin || "#");
    setHref("footerEmail", `mailto:${email}`);
    const cvPath = p.cvPath || "assets/cv/MD-Sazib-CV.pdf";
    setHref("downloadCvBtn", cvPath);
    setHref("contactDownloadCv", cvPath);
    setText("footerName", p.name);
    setText("footerCopyrightName", p.name);
    setText("footerLocation", p.location);
    const heroImg = $("heroProfileImage");
    if (heroImg) {
      heroImg.alt = `Portrait of ${p.name}`;
      heroImg.src = p.profileImage || "assets/images/profile-default.svg";
    }
    document.title = `${p.name} | ${p.title}`;
  }

  function renderAbout() {
    const p = portfolioData.personal;
    setText("aboutSummary", p.about);
    setText("aboutSummary2", p.about2);
    setText("heroIntro", p.heroIntro);
  }

  function renderTools() {
    const container = $("toolsContainer");
    if (!container) return;
    const tools = portfolioData.tools || [];
    container.innerHTML = tools
      .map(
        (tool) => `
      <div class="col-lg-4 col-md-4 col-sm-6 reveal">
        <div class="tool-card h-100">
          <div class="tool-icon ${escapeHTML(tool.colorClass || "")}"><i class="bi ${escapeHTML(tool.icon || "bi-tools")}"></i></div>
          <h3 class="tool-name">${escapeHTML(tool.name || "")}</h3>
          <p class="tool-desc">${escapeHTML(tool.description || "")}</p>
        </div>
      </div>`,
      )
      .join("");
  }

  function renderSkills() {
    const container = $("skillsContainer");
    if (!container) return;
    const s = portfolioData.skills || {};
    const categories = [
      {
        key: "frontend",
        title: "Frontend Development",
        sub: "Crafting clean, responsive interfaces",
        icon: "bi-window-stack",
        iconClass: "",
      },
      {
        key: "backend",
        title: "Backend Development",
        sub: "Building secure, scalable systems",
        icon: "bi-hdd-network",
        iconClass: "icon-purple",
      },
      {
        key: "database",
        title: "Database",
        sub: "Efficient data modeling & queries",
        icon: "bi-database",
        iconClass: "icon-cyan",
      },
    ];
    container.innerHTML = categories
      .map((cat) => {
        const items = Array.isArray(s[cat.key]) ? s[cat.key] : [];
        const tags = items
          .map(
            (item) =>
              `<span class="skill-tag"><i class="bi ${getSkillIcon(item)}"></i> ${escapeHTML(item)}</span>`,
          )
          .join("");
        const note =
          cat.key === "database"
            ? `<div class="skill-note"><i class="bi bi-stars"></i><span>Focused on clean schema design, CRUD operations, and optimized queries.</span></div>`
            : "";
        return `<div class="col-lg-4 col-md-6 reveal"><div class="skill-category-card h-100"><div class="skill-cat-header"><div class="skill-cat-icon ${cat.iconClass}"><i class="bi ${cat.icon}"></i></div><div><h3 class="skill-cat-title">${cat.title}</h3><p class="skill-cat-sub">${cat.sub}</p></div></div><div class="skill-tags">${tags || '<span class="skill-tag">No skills added</span>'}</div>${note}</div></div>`;
      })
      .join("");
  }

  function renderProjects() {
    const grid = $("projectsGrid");
    if (!grid) return;
    const projects = portfolioData.projects || [];
    grid.innerHTML = projects
      .map((p) => {
        const imgSrc = p.image || "assets/images/projects/project-task.svg";
        const tech = (p.technologies || [])
          .map((t) => `<span class="tech-chip">${escapeHTML(t)}</span>`)
          .join("");
        const features = (p.features || [])
          .slice(0, 6)
          .map((f) => `<li>${escapeHTML(f)}</li>`)
          .join("");
        const hasLive = isValidUrl(p.liveUrl);
        const hasGithub = isValidUrl(p.githubUrl);
        const liveBtn = hasLive
          ? `<a class="btn-project btn-project-primary" href="${escapeHTML(p.liveUrl)}" target="_blank" rel="noopener noreferrer"><i class="bi bi-box-arrow-up-right"></i> Live Demo</a>`
          : `<span class="btn-project btn-project-muted"><i class="bi bi-link-45deg"></i> Live Demo N/A</span>`;
        const githubBtn = hasGithub
          ? `<a class="btn-project btn-project-outline" href="${escapeHTML(p.githubUrl)}" target="_blank" rel="noopener noreferrer"><i class="bi bi-github"></i> GitHub</a>`
          : `<span class="btn-project btn-project-muted"><i class="bi bi-github"></i> Repo N/A</span>`;
        return `<div class="col-lg-4 col-md-6 reveal"><article class="project-card"><div class="project-thumb"><img src="${imgSrc}" alt="${escapeHTML(p.title)} preview" loading="lazy"><div class="project-thumb-overlay"></div><span class="project-badge">${escapeHTML(p.category || "Project")}</span></div><div class="project-body"><div class="project-tech">${tech}</div><h3 class="project-title">${escapeHTML(p.title)}</h3><p class="project-desc">${escapeHTML(p.description || "")}</p><ul class="project-features">${features}</ul><div class="project-actions">${liveBtn}${githubBtn}</div></div></article></div>`;
      })
      .join("");
    const gh = portfolioData.personal.github;
    const link = $("projectsGithubLink");
    if (link && gh) link.href = gh;
  }

  function renderExperience() {
    const wrap = $("experienceTimeline");
    if (!wrap) return;
    const items = portfolioData.experience || [];
    wrap.innerHTML = items
      .map(
        (item) => `
      <div class="timeline-item">
        <div class="timeline-marker"><span class="timeline-dot"></span></div>
        <div class="timeline-card">
          <div class="timeline-top">
            <div>
              <p class="timeline-date"><i class="bi bi-calendar3"></i> ${escapeHTML(item.duration || "")}</p>
              <h3 class="timeline-title">${escapeHTML(item.title || "")}</h3>
              <p class="timeline-org"><i class="bi bi-building"></i> ${escapeHTML(item.organization || "")}</p>
            </div>
            ${item.type ? `<span class="timeline-badge">${escapeHTML(item.type)}</span>` : ""}
          </div>
          <p class="timeline-desc">${escapeHTML(item.description || "")}</p>
        </div>
      </div>`,
      )
      .join("");
  }

  function renderEducation() {
    const grid = $("educationGrid");
    if (!grid) return;
    const items = portfolioData.education || [];
    const icons = [
      "bi-mortarboard-fill",
      "bi-journal-bookmark-fill",
      "bi-book-fill",
    ];
    const iconClasses = ["", "icon-purple", "icon-cyan"];
    grid.innerHTML = items
      .map(
        (ed, i) => `
      <div class="col-lg-4 col-md-6 reveal">
        <div class="edu-card h-100">
          <div class="edu-icon ${iconClasses[i % iconClasses.length]}"><i class="bi ${icons[i % icons.length]}"></i></div>
          <span class="edu-year">${escapeHTML(ed.year || "")}</span>
          <h3 class="edu-degree">${escapeHTML(ed.degree || "")}</h3>
          <p class="edu-institute">${escapeHTML(ed.institute || "")}</p>
          ${ed.group ? `<p class="edu-group">${escapeHTML(ed.group)}</p>` : ""}
          <div class="edu-result">
            <span class="result-label">${escapeHTML(ed.resultLabel || "Result")}</span>
            <span class="result-value ${/5\.00|4\.95/.test(ed.result || "") ? "highlight" : ""}">${escapeHTML(ed.result || "")}</span>
          </div>
        </div>
      </div>`,
      )
      .join("");
  }

  function renderContact() {
    const p = portfolioData.personal;
    const email = p.email || "";
    const phone = p.phone || "";
    setText("contactEmailValue", email);
    setHref("contactEmailCard", `mailto:${email}`);
    setText("contactPhoneValue", phone);
    setHref("contactPhoneCard", `tel:${normalizePhoneForTel(phone)}`);
    setText("contactLocationValue", p.location || "");
  }

  function renderTraining() {
    const t = portfolioData.training || {};
    const c = $("trainingContainer");
    if (c)
      c.innerHTML = `
      <div class="cert-card">
        <div class="cert-ribbon" aria-hidden="true"><i class="bi bi-award-fill"></i></div>
        <div class="cert-body">
          <p class="cert-label">Professional Training</p>
          <h3 class="cert-title">${escapeHTML(t.title || "")}</h3>
          <p class="cert-institute"><i class="bi bi-bank"></i> ${escapeHTML(t.institute || "")}</p>
          <div class="cert-meta">
            <span class="cert-meta-item"><i class="bi bi-clock"></i> Duration: ${escapeHTML(t.duration || "")}</span>
            <span class="cert-meta-item"><i class="bi bi-geo-alt"></i> ${escapeHTML(t.location || "")}</span>
          </div>
        </div>
      </div>`;
    const l = $("languagesContainer");
    if (l) {
      const langs = portfolioData.languages || [];
      const items = langs
        .map(
          (x) => `
        <div class="language-item">
          <div class="lang-info">
            <span class="lang-name">${escapeHTML(x.name || "")}</span>
            <span class="lang-level">${escapeHTML(x.level || "")}</span>
          </div>
          <div class="lang-bar"><span class="lang-fill ${x.percent < 100 ? "lang-fill-mid" : ""}" style="width:${Number(x.percent) || 0}%"></span></div>
        </div>`,
        )
        .join("");
      l.innerHTML =
        items +
        `<p class="lang-note"><i class="bi bi-info-circle"></i> Comfortable with professional communication and technical documentation in English.</p>`;
    }
  }

  function renderAll() {
    renderHero();
    renderAbout();
    renderSkills();
    renderTools();
    renderProjects();
    renderExperience();
    renderEducation();
    renderTraining();
    renderContact();
    refreshRevealObserver();
  }

  function applyTheme(theme) {
    const isLight = theme === "light";
    document.body.classList.toggle("light-theme", isLight);
    const icon = $("themeIcon");
    if (icon)
      icon.className = isLight ? "bi bi-moon-stars-fill" : "bi bi-sun-fill";
    const btn = $("themeToggle");
    if (btn) btn.setAttribute("aria-pressed", String(isLight));
  }

  function initTheme() {
    const saved = localStorage.getItem(THEME_KEY) || "dark";
    applyTheme(saved);
    const t = $("themeToggle");
    if (t)
      t.addEventListener("click", () => {
        const next = document.body.classList.contains("light-theme")
          ? "dark"
          : "light";
        localStorage.setItem(THEME_KEY, next);
        applyTheme(next);
      });
  }

  function initNavbar() {
    const nav = $("mainNav");
    const onScroll = () => {
      if (nav) nav.classList.toggle("scrolled", window.scrollY > 20);
      const st = $("scrollTopBtn");
      if (st) st.classList.toggle("visible", window.scrollY > 500);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    qa(".navbar-nav .nav-link").forEach((link) => {
      link.addEventListener("click", () => {
        const menu = $("navMenu");
        if (menu && menu.classList.contains("show")) {
          const bsCollapse = bootstrap.Collapse.getInstance(menu);
          if (bsCollapse) bsCollapse.hide();
        }
      });
    });
    const sections = qa("section[id]");
    const navLinks = qa('.navbar-nav .nav-link[href^="#"]');
    const setActive = () => {
      let currentId = "";
      const offset = 140;
      sections.forEach((sec) => {
        const top = sec.offsetTop - offset;
        const bottom = top + sec.offsetHeight;
        if (window.scrollY >= top && window.scrollY < bottom)
          currentId = sec.id;
      });
      navLinks.forEach((link) =>
        link.classList.toggle(
          "active",
          link.getAttribute("href") === `#${currentId}`,
        ),
      );
    };
    window.addEventListener("scroll", setActive, { passive: true });
    setActive();
    const st = $("scrollTopBtn");
    if (st)
      st.addEventListener("click", () =>
        window.scrollTo({ top: 0, behavior: "smooth" }),
      );
  }

  function initTypedText() {
    const el = $("typedText");
    if (!el) return;
    const phrases = [
      "responsive web applications.",
      "scalable Laravel solutions.",
      "clean, maintainable code.",
      "user-focused digital products.",
    ];
    let phraseIndex = 0,
      charIndex = 0,
      deleting = false;
    function tick() {
      const current = phrases[phraseIndex];
      if (!deleting) {
        charIndex++;
        el.textContent = current.slice(0, charIndex);
        if (charIndex === current.length) {
          deleting = true;
          setTimeout(tick, 1800);
          return;
        }
        setTimeout(tick, 55);
      } else {
        charIndex--;
        el.textContent = current.slice(0, charIndex);
        if (charIndex === 0) {
          deleting = false;
          phraseIndex = (phraseIndex + 1) % phrases.length;
          setTimeout(tick, 350);
          return;
        }
        setTimeout(tick, 28);
      }
    }
    tick();
  }

  let revealObserver = null;
  function refreshRevealObserver() {
    if (revealObserver) revealObserver.disconnect();
    const items = qa(".reveal:not(.visible)");
    if (!("IntersectionObserver" in window)) {
      items.forEach((el) => el.classList.add("visible"));
      return;
    }
    revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" },
    );
    items.forEach((el) => revealObserver.observe(el));
  }

  function initContactForm() {
    const form = $("contactForm");
    const status = $("formStatus");
    if (!form) return;
    function setError(id, msg) {
      const el = $(id);
      if (el) el.textContent = msg || "";
    }
    function clearErrors() {
      ["errName", "errEmail", "errSubject", "errMessage"].forEach((id) =>
        setError(id, ""),
      );
      qa(".form-control-custom", form).forEach((i) =>
        i.classList.remove("has-error"),
      );
    }
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      clearErrors();
      status.textContent = "";
      status.className = "form-status";
      const name = $("contactName").value.trim();
      const email = $("contactEmail").value.trim();
      const subject = $("contactSubject").value.trim();
      const message = $("contactMessage").value.trim();
      let ok = true;
      if (name.length < 2) {
        setError("errName", "Please enter your full name.");
        $("contactName").classList.add("has-error");
        ok = false;
      }
      if (!email) {
        setError("errEmail", "Email address is required.");
        $("contactEmail").classList.add("has-error");
        ok = false;
      } else if (!isValidEmail(email)) {
        setError("errEmail", "Please enter a valid email address.");
        $("contactEmail").classList.add("has-error");
        ok = false;
      }
      if (subject.length < 3) {
        setError("errSubject", "Please enter a subject.");
        $("contactSubject").classList.add("has-error");
        ok = false;
      }
      if (message.length < 10) {
        setError(
          "errMessage",
          "Please write a message (at least 10 characters).",
        );
        $("contactMessage").classList.add("has-error");
        ok = false;
      }
      if (!ok) {
        status.textContent = "Please fix the highlighted fields.";
        status.classList.add("error");
        return;
      }
      const to = portfolioData.personal.email || "sazibbd140@gmail.com";
      const mailSubject = encodeURIComponent(subject);
      const body = encodeURIComponent(
        `Hello ${portfolioData.personal.name},\n\n${message}\n\n---\nFrom: ${name}\nEmail: ${email}`,
      );
      status.textContent = "Opening your email app...";
      status.classList.add("success");
      window.location.href = `mailto:${to}?subject=${mailSubject}&body=${body}`;
      showToast(
        "Your email app should open with the message pre-filled.",
        "info",
      );
      form.reset();
    });
  }

  function init() {
    const yearEl = $("currentYear");
    if (yearEl) yearEl.textContent = new Date().getFullYear();
    initTheme();
    initNavbar();
    initTypedText();
    initContactForm();
    renderAll();
    const p = portfolioData.personal;
    const fet = $("footerEmailText");
    const fpt = $("footerPhoneText");
    const fcv = $("footerCvBtn");
    if (fet) {
      fet.textContent = p.email || "";
      fet.href = `mailto:${p.email || ""}`;
    }
    if (fpt) {
      fpt.textContent = p.phone || "";
      fpt.href = `tel:${normalizePhoneForTel(p.phone || "")}`;
    }
    if (fcv) fcv.href = p.cvPath || "assets/cv/MD-Sazib-CV.pdf";
    window.addEventListener("load", () => {
      const loader = $("pageLoader");
      if (loader) loader.classList.add("hidden");
    });
    setTimeout(() => {
      const l = $("pageLoader");
      if (l) l.classList.add("hidden");
    }, 1200);
  }

  if (document.readyState === "loading")
    document.addEventListener("DOMContentLoaded", init);
  else init();
})();
