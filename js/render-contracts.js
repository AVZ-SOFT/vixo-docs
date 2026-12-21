window.VIXO_VIEWS = window.VIXO_VIEWS || {};

window.VIXO_VIEWS.contracts = function (ctx) {
  const { DB, state, esc, codeBlock } = ctx;
  const list = state.boundary === "ALL"
    ? DB.contracts
    : DB.contracts.filter((c) => c.boundary === state.boundary);

  return `
    <section class="hero-banner" style="padding:30px 34px;">
      <div class="hero-eyebrow">🔌 Contratos Congelados en Gate G2 · v1.0.0</div>
      <h1>APIs, Protocolo LAN y SDK Web (@vixo/sdk)</h1>
      <p class="lead">Las 9 operaciones (<code>OP-1</code> a <code>OP-9</code>) organizadas en las 4 fronteras del sistema, con política de compatibilidad aditiva N/N-1 y cero endpoints de telemetría en <code>vixo-signaling</code>.</p>
    </section>

    <div class="tabs-bar">
      <button class="tab-chip ${state.boundary === "ALL" ? "active" : ""}" data-boundary="ALL" type="button">Todas (9)</button>
      <button class="tab-chip ${state.boundary === "A" ? "active" : ""}" data-boundary="A" type="button">Boundary A · Handshake (OP-1..4)</button>
      <button class="tab-chip ${state.boundary === "B" ? "active" : ""}" data-boundary="B" type="button">Boundary B · Directo LAN (OP-5..7)</button>
      <button class="tab-chip ${state.boundary === "C" ? "active" : ""}" data-boundary="C" type="button">Boundary C · Sensor Nativo (OP-8)</button>
      <button class="tab-chip ${state.boundary === "D" ? "active" : ""}" data-boundary="D" type="button">Boundary D · @vixo/sdk (OP-9)</button>
    </div>

    ${list
      .map(
        (op, idx) => `
      <div class="op-card ${idx === 0 ? "open" : ""}">
        <button class="op-head" type="button">
          <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;">
            <span class="method-pill m-${op.method}">${esc(op.method)}</span>
            <strong style="font-family:var(--font-mono);color:var(--cyan);">${esc(op.id)}</strong>
            <code>${esc(op.path)}</code>
          </div>
          <span style="color:var(--text-muted);font-size:0.8rem;">▼</span>
        </button>
        <div class="op-body">
          <p><strong>${esc(op.summary)}</strong></p>
          <div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:10px;">
            <span class="badge">⏱️ ${esc(op.timeout)}</span>
            <span class="badge">🔁 ${esc(op.idempotency)}</span>
          </div>
          <p style="font-size:0.82rem;color:var(--amber);"><strong>Errores:</strong> ${esc(op.errors)}</p>
          <div class="bento-grid" style="margin:12px 0 0;">
            <div class="span-6">
              <div class="metric-label">Request / Interfaz</div>
              ${codeBlock(op.request, "")}
            </div>
            <div class="span-6">
              <div class="metric-label">Response / Uso</div>
              ${codeBlock(op.response, "")}
            </div>
          </div>
        </div>
      </div>
    `
      )
      .join("")}
  `;
};
