window.VIXO_VIEWS = window.VIXO_VIEWS || {};

window.VIXO_VIEWS.features = function (ctx) {
  const { DB, state, esc, codeBlock } = ctx;
  const feat = DB.features.find((f) => f.id === state.featureId) || DB.features[0];
  const done = feat.tasks.filter((t) => t.status === "done").length;
  const pct = Math.round((done / feat.tasks.length) * 100);
  const filteredTasks = state.taskFilter === "ALL"
    ? feat.tasks
    : feat.tasks.filter((t) => t.status === state.taskFilter || t.repo === state.taskFilter);

  return `
    <section class="hero-banner" style="padding:30px 34px;">
      <div class="hero-eyebrow">📒 Diario Vivo de Desarrollos y Features</div>
      <h1>Registro Evolutivo por Ticket</h1>
      <p class="lead">Cada nueva funcionalidad o iniciativa de VIXO se documenta como un módulo independiente en <code>data/features/VIXO-XXX.js</code> con sus Gates, unidades ODD, criterios Gherkin y bitácora.</p>
      <div class="tabs-bar" style="margin:14px 0 0;">
        ${DB.features
          .map(
            (f) => `
          <button class="tab-chip ${f.id === feat.id ? "active" : ""}" data-feature-id="${esc(f.id)}" type="button">
            ${esc(f.id)} · ${esc(f.status)}
          </button>
        `
          )
          .join("")}
      </div>
    </section>

    <div class="bento-card" style="margin-bottom:24px;">
      <div style="display:flex;justify-content:space-between;align-items:flex-start;flex-wrap:wrap;gap:12px;margin-bottom:12px;">
        <div>
          <span class="badge cyan">${esc(feat.id)} · Talla ${esc(feat.size)}</span>
          <span class="badge lime" style="margin-left:6px;">Rama: ${esc(feat.branch)}</span>
          <h2 style="margin-top:10px;">${esc(feat.title)}</h2>
        </div>
        <div style="min-width:180px;">
          <div style="display:flex;justify-content:space-between;font-size:0.8rem;margin-bottom:5px;">
            <span>Progreso ODD</span><strong style="color:var(--cyan);">${pct}% (${done}/${feat.tasks.length})</strong>
          </div>
          <div class="progress-track"><div class="progress-fill" style="width:${pct}%;"></div></div>
        </div>
      </div>
      <p style="margin-bottom:18px;">${esc(feat.summary)}</p>

      <div class="bento-grid" style="margin:0;">
        ${feat.gates
          .map(
            (g) => `
          <div class="bento-card span-3" style="background:var(--bg-elevated);padding:14px;">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
              <strong>${esc(g.id)}</strong>
              <span class="badge ${g.status === "approved" ? "lime" : "amber"}">${g.status === "approved" ? "Aprobado" : "Pendiente"}</span>
            </div>
            <div style="font-size:0.82rem;font-weight:600;margin-bottom:4px;">${esc(g.name)}</div>
            <div style="font-size:0.74rem;color:var(--text-muted);font-family:var(--font-mono);">
              ${esc(g.approver)} · ${esc(g.date)}<br/>SHA: ${esc(g.sha)}
            </div>
          </div>
        `
          )
          .join("")}
      </div>
    </div>

    <div class="section-title-row">
      <div><h2>✅ Unidades Atómicas (${feat.tasks.length})</h2></div>
    </div>

    <div class="tabs-bar">
      <button class="tab-chip ${state.taskFilter === "ALL" ? "active" : ""}" data-task-filter="ALL" type="button">Todas</button>
      <button class="tab-chip ${state.taskFilter === "done" ? "active" : ""}" data-task-filter="done" type="button">Completadas</button>
      <button class="tab-chip ${state.taskFilter === "pending" ? "active" : ""}" data-task-filter="pending" type="button">Pendientes</button>
      <button class="tab-chip ${state.taskFilter === "vixo-mobile" ? "active" : ""}" data-task-filter="vixo-mobile" type="button">vixo-mobile</button>
      <button class="tab-chip ${state.taskFilter === "vixo-tv" ? "active" : ""}" data-task-filter="vixo-tv" type="button">vixo-tv</button>
      <button class="tab-chip ${state.taskFilter === "vixo-signaling" ? "active" : ""}" data-task-filter="vixo-signaling" type="button">vixo-signaling</button>
    </div>

    <div class="table-shell" style="margin-bottom:30px;">
      <table>
        <thead><tr><th>ID</th><th>Repo</th><th>Estado</th><th>Descripción</th><th>Commit / Evidencia</th></tr></thead>
        <tbody>
          ${filteredTasks
            .map(
              (t) => `
            <tr>
              <td><strong>${esc(t.id)}</strong> <span style="color:var(--text-muted);font-size:0.74rem;">(${esc(t.spec)})</span></td>
              <td><code>${esc(t.repo)}</code></td>
              <td><span class="badge ${t.status === "done" ? "lime" : "amber"}">${t.status === "done" ? "Done" : "Pending"}</span></td>
              <td>${esc(t.title)}</td>
              <td style="font-size:0.8rem;"><code>${esc(t.commit)}</code><br/><span style="color:var(--text-body);">${esc(t.evidence)}</span></td>
            </tr>
          `
            )
            .join("")}
        </tbody>
      </table>
    </div>

    <div class="section-title-row">
      <div><h2>🧪 Criterios de Aceptación Gherkin</h2></div>
    </div>
    <div class="bento-grid">
      ${feat.acceptanceCriteria
        .map(
          (ac) => `
        <div class="bento-card span-6">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
            <strong style="font-family:var(--font-mono);color:var(--cyan);">${esc(ac.id)}</strong>
            <span class="badge ${ac.status === "implemented" ? "lime" : "amber"}">${ac.status === "implemented" ? "Implementado" : "Validar físico T10"}</span>
          </div>
          <h3 style="font-size:0.96rem;">${esc(ac.title)}</h3>
          <p style="font-size:0.84rem;margin:0;">${esc(ac.desc)}</p>
        </div>
      `
        )
        .join("")}
    </div>

    <div class="section-title-row">
      <div><h2>📜 Bitácora de Desarrollo (${esc(feat.id)})</h2></div>
    </div>
    <div class="timeline" style="margin-bottom:32px;">
      ${feat.log
        .map(
          (l) => `
        <div class="tl-item">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:4px;">
            <strong>${esc(l.id)} · ${esc(l.title)}</strong>
            <span class="badge">${esc(l.date)}</span>
          </div>
          <p style="margin:0;font-size:0.86rem;">${esc(l.desc)}</p>
        </div>
      `
        )
        .join("")}
    </div>

    <div class="bento-card" style="background:var(--bg-elevated);">
      <h3>➕ Cómo agregar la próxima feature (ej. VIXO-002)</h3>
      <p>Este repositorio está pensado para crecer sin fricción. Para documentar un nuevo desarrollo:</p>
      ${codeBlock(
`# 1. Copiar la plantilla de feature
cp data/features/_TEMPLATE.js data/features/VIXO-002.js

# 2. Registrar el script en index.html
<script src="data/features/VIXO-002.js"></script>

# 3. Commit y push a main -> GitHub Pages actualiza el portal automáticamente`,
        "bash"
      )}
    </div>
  `;
};
