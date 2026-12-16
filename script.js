(() => {
  // ---------- Theme toggle ----------
  // The initial theme is set by the inline script in index.html (before first paint).
  // This code keeps the button, browser-bar color and saved choice in sync.

  const root = document.documentElement;
  const themeToggle = document.getElementById("theme-toggle");
  const themeMeta = document.querySelector('meta[name="theme-color"]');
  const THEME_COLORS = { light: "#fbfbf9", dark: "#202522" };
  const darkQuery = window.matchMedia("(prefers-color-scheme: dark)");

  function readSavedTheme() {
    try {
      const value = localStorage.getItem("site-theme");
      return value === "dark" || value === "light" ? value : null;
    } catch (error) {
      return null; // storage blocked (private mode, etc.)
    }
  }

  function saveTheme(theme) {
    try {
      localStorage.setItem("site-theme", theme);
    } catch (error) {
      /* ignore: the theme still works for this visit */
    }
  }

  function applyTheme(theme) {
    root.dataset.theme = theme;

    const next = theme === "dark" ? "light" : "dark";
    const label = `Switch to ${next} mode`;
    themeToggle.setAttribute("aria-label", label);
    themeToggle.title = label;

    if (themeMeta) themeMeta.setAttribute("content", THEME_COLORS[theme]);
  }

  applyTheme(root.dataset.theme || readSavedTheme() || (darkQuery.matches ? "dark" : "light"));

  themeToggle.addEventListener("click", () => {
    const next = root.dataset.theme === "dark" ? "light" : "dark";
    applyTheme(next);
    saveTheme(next);
  });

  // Follow the system setting live, but only if the visitor hasn't chosen a theme themselves
  const onSystemChange = event => {
    if (!readSavedTheme()) applyTheme(event.matches ? "dark" : "light");
  };
  if (darkQuery.addEventListener) darkQuery.addEventListener("change", onSystemChange);
  else if (darkQuery.addListener) darkQuery.addListener(onSystemChange);

  // ---------- Site content ----------
  const sections = window.SITE_CONTENT || [];
  const nav = document.getElementById("section-links");
  const sectionView = document.getElementById("section-view");
  const articleView = document.getElementById("article-view");
  const homeLink = document.getElementById("home-link");
  let activeSection = sections[0]?.id;
  let lastFocusedSection = activeSection;

  document.getElementById("footer-year").textContent = new Date().getFullYear();

  function getSection(id) {
    return sections.find(section => section.id === id);
  }

  function setActiveNav(id) {
    nav.querySelectorAll(".section-link").forEach(button => {
      if (button.dataset.section === id) button.setAttribute("aria-current", "page");
      else button.removeAttribute("aria-current");
    });
  }

  function renderNav() {
    nav.innerHTML = "";
    sections.forEach(section => {
      const button = document.createElement("button");
      button.className = "section-link";
      button.type = "button";
      button.textContent = section.label;
      button.dataset.section = section.id;
      button.addEventListener("click", () => showSection(section.id));
      nav.appendChild(button);
    });
  }

  function showSection(id, animate = true) {
    const section = getSection(id);
    if (!section) return;
    activeSection = id;
    lastFocusedSection = id;
    setActiveNav(id);
    articleView.hidden = true;
    sectionView.hidden = false;
    sectionView.innerHTML = "";

    const heading = document.createElement("h1");
    heading.className = "section-heading";
    heading.textContent = section.heading;

    const description = document.createElement("p");
    description.className = "section-description";
    description.textContent = section.description || "";

    const list = document.createElement("div");
    list.className = "work-list";

    (section.works || []).forEach(work => {
      const row = document.createElement("div");
      row.className = "work-item";
      row.tabIndex = 0;
      row.setAttribute("role", "button");
      row.setAttribute("aria-label", `Open ${work.title}`);

      const main = document.createElement("div");
      const title = document.createElement("span");
      title.className = "work-title";
      title.textContent = work.title;
      main.appendChild(title);

      if (work.summary) {
        const summary = document.createElement("p");
        summary.className = "work-summary";
        summary.textContent = work.summary;
        main.appendChild(summary);
      }

      const meta = document.createElement("span");
      meta.className = "work-meta";
      meta.textContent = work.date || work.type || "";

      row.append(main, meta);
      row.addEventListener("click", () => openWork(section.id, work.id));
      row.addEventListener("keydown", event => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          openWork(section.id, work.id);
        }
      });
      list.appendChild(row);
    });

    sectionView.append(heading);
    if (section.description) sectionView.append(description);
    sectionView.append(list);
    if (animate) {
      sectionView.classList.remove("section-view");
      void sectionView.offsetWidth;
      sectionView.classList.add("section-view");
    }
  }

  function openWork(sectionId, workId) {
    const section = getSection(sectionId);
    const work = section?.works?.find(item => item.id === workId);
    if (!work) return;

    sectionView.hidden = true;
    articleView.hidden = false;
    articleView.scrollTop = 0;
    articleView.innerHTML = `
      <div class="article-topline">
        <button class="back-link" type="button">← Back to ${escapeHTML(section.label)}</button>
        <span class="article-category">${escapeHTML((work.type || section.label).toUpperCase())}</span>
      </div>
      <h1 class="article-title">${escapeHTML(work.title)}</h1>
      <p class="article-meta">${escapeHTML(work.date || "")}${work.date && work.readingTime ? " · " : ""}${escapeHTML(work.readingTime || "")}</p>
      <hr class="article-rule">
      <div class="article-body">${work.body || ""}</div>
    `;
    articleView.querySelector(".back-link").addEventListener("click", () => showSection(sectionId));
    setActiveNav(sectionId);
    if (window.matchMedia("(max-width: 899px)").matches) {
      articleView.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, char => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;"
    })[char]);
  }

  homeLink.addEventListener("click", event => {
    event.preventDefault();
    showSection(lastFocusedSection || sections[0]?.id);
  });

  renderNav();
  showSection(activeSection, false);
})();
