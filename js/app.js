/* ============================================================================
 * VIXO Docs — Router, Interactive Bindings, Theme & Global Search (Ctrl+K)
 * ============================================================================ */

(function () {
  const DB = window.VIXO_DB;
  const VIEWS = window.VIXO_VIEWS;

  const NAV_ITEMS = [
    { id: "home", label: "Visión" },
    { id: "architecture", label: "Arquitectura" },
    { id: "functional", label: "Funcional & Lab" },
    { id: "contracts", label: "APIs & SDK" },
    { id: "features", label: "Diario de Features" },
    { id: "roadmap", label: "Roadmap & ADRs" }
  ];

  const state = {
    page: "home",
    archMode: "gameplay",
    archNode: "mobile",
    repoTab: "mobile",
    stateIdx: 4,
    posePreset: "run",
    joint: "nose",
    boundary: "ALL",
    featureId: DB.features[0]?.id || "VIXO-001",
    taskFilter: "ALL"
  };

  function esc(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function codeBlock(code, lang = "") {
    const id = "cp_" + Math.random().toString(36).slice(2, 9);
    setTimeout(() => {
      const btn = document.getElementById(id);
      if (btn) {
        btn.addEventListener("click", () => {
          navigator.clipboard.writeText(code).then(() => {
            const prev = btn.textContent;
            btn.textContent = "✓ Copiado";
            setTimeout(() => (btn.textContent = prev), 1300);
          });
        });
      }
    }, 0);
    return `
      <div class="code-wrap">
        <button id="${id}" class="copy-btn" type="button">Copiar ${lang}</button>
        <pre><code>${esc(code)}</code></pre>
      </div>
    `;
  }

  function renderNav() {
    const nav = document.getElementById("navPills");
    nav.innerHTML = NAV_ITEMS.map(
      (n) => `<button class="nav-pill ${n.id === state.page ? "active" : ""}" data-page="${n.id}" type="button">${esc(n.label)}</button>`
    ).join("");
    nav.querySelectorAll("[data-page]").forEach((btn) => {
      btn.addEventListener("click", () => go(btn.dataset.page));
    });
  }

  function render() {
    renderNav();
    const stage = document.getElementById("appStage");
    const renderer = VIEWS[state.page] || VIEWS.home;
    stage.innerHTML = renderer({ DB, state, esc, codeBlock });
    bindInteractions(stage);
  }

  function bindInteractions(root) {
    root.querySelectorAll("[data-go]").forEach((el) => el.addEventListener("click", () => go(el.dataset.go)));
    root.querySelectorAll("[data-arch-mode]").forEach((el) => el.addEventListener("click", () => { state.archMode = el.dataset.archMode; render(); }));
    root.querySelectorAll("[data-arch-node]").forEach((el) => el.addEventListener("click", () => { state.archNode = el.dataset.archNode; render(); }));
    root.querySelectorAll("[data-repo-tab]").forEach((el) => el.addEventListener("click", () => { state.repoTab = el.dataset.repoTab; render(); }));
    root.querySelectorAll("[data-state-idx]").forEach((el) => el.addEventListener("click", () => { state.stateIdx = Number(el.dataset.stateIdx); render(); }));
    root.querySelectorAll("[data-pose]").forEach((el) => el.addEventListener("click", () => { state.posePreset = el.dataset.pose; render(); }));
    root.querySelectorAll("[data-joint]").forEach((el) => el.addEventListener("click", () => { state.joint = el.dataset.joint; render(); }));
    root.querySelectorAll("[data-boundary]").forEach((el) => el.addEventListener("click", () => { state.boundary = el.dataset.boundary; render(); }));
    root.querySelectorAll("[data-feature-id]").forEach((el) => el.addEventListener("click", () => { state.featureId = el.dataset.featureId; render(); }));
    root.querySelectorAll("[data-task-filter]").forEach((el) => el.addEventListener("click", () => { state.taskFilter = el.dataset.taskFilter; render(); }));
    root.querySelectorAll(".op-head").forEach((el) => el.addEventListener("click", () => el.closest(".op-card").classList.toggle("open")));
  }

  function go(pageId) {
    if (!VIEWS[pageId]) pageId = "home";
    state.page = pageId;
    window.location.hash = pageId;
    render();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // Global Search Index (auto-populated from all modular data files)
  const searchIndex = [];
  NAV_ITEMS.forEach((n) => searchIndex.push({ page: n.id, tag: "Sección", title: n.label, sub: `Ir a ${n.label}` }));
  DB.contracts.forEach((op) => searchIndex.push({ page: "contracts", tag: op.id, title: `${op.id} · ${op.method} ${op.path}`, sub: op.summary }));
  DB.features.forEach((f) => {
    searchIndex.push({ page: "features", tag: f.id, title: f.title, sub: f.summary });
    f.tasks.forEach((t) => searchIndex.push({ page: "features", tag: `${f.id} ${t.id}`, title: `${t.id} (${t.repo})`, sub: t.title }));
  });
  DB.roadmap.forEach((r) => r.items.forEach((i) => searchIndex.push({ page: "roadmap", tag: r.badge, title: i.title, sub: i.desc })));
  DB.platform.glossary.forEach((g) => searchIndex.push({ page: "roadmap", tag: "Glosario", title: g.term, sub: g.def }));

  const modal = document.getElementById("cmdModal");
  const input = document.getElementById("cmdInput");
  const results = document.getElementById("cmdResults");

  function renderSearch(q) {
    const term = q.trim().toLowerCase();
    const list = term
      ? searchIndex.filter((x) => x.title.toLowerCase().includes(term) || x.sub.toLowerCase().includes(term) || x.tag.toLowerCase().includes(term)).slice(0, 14)
      : searchIndex.slice(0, 9);
    results.innerHTML = list.length
      ? list.map((x, i) => `
          <button class="cmd-item" data-sidx="${i}" type="button">
            <div style="display:flex;align-items:center;gap:8px;font-weight:600;font-size:0.9rem;">
              <span class="badge cyan" style="padding:2px 7px;font-size:0.68rem;">${esc(x.tag)}</span>
              <span>${esc(x.title)}</span>
            </div>
            <div style="font-size:0.79rem;color:var(--text-body);">${esc(x.sub)}</div>
          </button>`).join("")
      : `<div style="padding:18px;text-align:center;color:var(--text-muted);">Sin resultados</div>`;
    results.querySelectorAll("[data-sidx]").forEach((btn, i) => {
      btn.addEventListener("click", () => {
        modal.classList.remove("open");
        go(list[i].page);
      });
    });
  }

  function openSearch() {
    modal.classList.add("open");
    input.value = "";
    renderSearch("");
    setTimeout(() => input.focus(), 20);
  }

  document.getElementById("searchBtn").addEventListener("click", openSearch);
  modal.addEventListener("click", (e) => { if (e.target === modal) modal.classList.remove("open"); });
  input.addEventListener("input", (e) => renderSearch(e.target.value));
  document.addEventListener("keydown", (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      modal.classList.contains("open") ? modal.classList.remove("open") : openSearch();
    } else if (e.key === "Escape") {
      modal.classList.remove("open");
    }
  });

  // Theme Toggle
  const themeBtn = document.getElementById("themeBtn");
  function setTheme(t) {
    document.documentElement.setAttribute("data-theme", t);
    localStorage.setItem("vixo-docs-theme", t);
    themeBtn.textContent = t === "dark" ? "☀️" : "🌙";
  }
  setTheme(localStorage.getItem("vixo-docs-theme") || "dark");
  themeBtn.addEventListener("click", () => {
    setTheme(document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark");
  });

  document.getElementById("brandHome").addEventListener("click", () => go("home"));
  document.getElementById("footerMeta").textContent = `Actualizado: ${DB.platform.lastUpdated} · ${DB.platform.version}`;

  const hash = window.location.hash.replace("#", "");
  if (VIEWS[hash]) state.page = hash;
  render();
})();
