window.VIXO_VIEWS = window.VIXO_VIEWS || {};

window.VIXO_VIEWS.roadmap = function (ctx) {
  const { DB, esc } = ctx;
  const P = DB.platform;

  return `
    <section class="hero-banner" style="padding:30px 34px;">
      <div class="hero-eyebrow">🗺️ Evolución, Decisiones y Gobierno</div>
      <h1>Roadmap, ADRs, Equipo y Glosario</h1>
      <p class="lead">Hacia dónde evoluciona VIXO después del cierre de MVP 1 (<code>T10</code>–<code>T11</code>), junto con las decisiones arquitectónicas, estimaciones PERT y lenguaje ubicuo del dominio.</p>
    </section>

    ${DB.roadmap
      .map(
        (phase, i) => `
      <div class="section-title-row">
        <div><h2>${i === 0 ? "🔥" : i === 1 ? "🚀" : "🌌"} ${esc(phase.stage)}</h2></div>
        <span class="badge ${phase.tone}">${esc(phase.badge)}</span>
      </div>
      <div class="bento-grid">
        ${phase.items
          .map(
            (it) => `
          <div class="bento-card span-4">
            <h3>${esc(it.title)}</h3>
            <p style="margin:0;font-size:0.86rem;">${esc(it.desc)}</p>
          </div>
        `
          )
          .join("")}
      </div>
    `
      )
      .join("")}

    <div class="section-title-row">
      <div><h2>🏛️ Decisiones Arquitectónicas (ADRs)</h2></div>
    </div>
    ${P.adrs
      .map(
        (a) => `
      <div class="bento-card" style="margin-bottom:26px;">
        <div style="display:flex;justify-content:space-between;flex-wrap:wrap;gap:8px;margin-bottom:10px;">
          <h3 style="margin:0;">${esc(a.id)} — ${esc(a.title)}</h3>
          <span class="badge lime">${esc(a.status)}</span>
        </div>
        <p><strong>Contexto:</strong> ${esc(a.context)}</p>
        <ul style="margin:0 0 10px;padding-left:20px;color:var(--text-body);font-size:0.88rem;">
          ${a.decisions.map((d) => `<li style="margin-bottom:4px;">${esc(d)}</li>`).join("")}
        </ul>
        <p style="margin:0;"><strong>Mitigaciones:</strong> ${esc(a.mitigations)}</p>
      </div>
    `
      )
      .join("")}

    <div class="section-title-row">
      <div><h2>👥 Equipo AVZ-SOFT &amp; Estimación PERT</h2></div>
    </div>
    <div class="bento-grid">
      <div class="span-7 table-shell">
        <table>
          <thead><tr><th>Rol</th><th>Alias</th><th>Repos</th><th>Gates</th></tr></thead>
          <tbody>
            ${P.team.map((m) => `<tr><td><strong>${esc(m.role)}</strong></td><td><code>${esc(m.alias)}</code></td><td>${esc(m.repos)}</td><td><span class="badge cyan">${esc(m.gates)}</span></td></tr>`).join("")}
          </tbody>
        </table>
      </div>
      <div class="span-5 table-shell">
        <table>
          <thead><tr><th>Carril (PERT)</th><th>E</th><th>Comprometido</th></tr></thead>
          <tbody>
            ${P.pert.map((p) => `<tr><td><strong>${esc(p.lane)}</strong></td><td>${p.e} d</td><td><strong style="color:var(--cyan);">${p.committed} d</strong></td></tr>`).join("")}
          </tbody>
        </table>
      </div>
    </div>

    <div class="section-title-row">
      <div><h2>📖 Glosario de Lenguaje Ubicuo</h2></div>
    </div>
    <div class="table-shell">
      <table>
        <thead><tr><th>Término</th><th>Definición</th><th>Evitar confundir con</th></tr></thead>
        <tbody>
          ${P.glossary.map((g) => `<tr><td><strong>${esc(g.term)}</strong></td><td>${esc(g.def)}</td><td style="color:var(--amber);font-size:0.83rem;">${esc(g.avoid)}</td></tr>`).join("")}
        </tbody>
      </table>
    </div>
  `;
};
