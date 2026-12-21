window.VIXO_VIEWS = window.VIXO_VIEWS || {};

window.VIXO_VIEWS.home = function (ctx) {
  const { DB, esc } = ctx;
  const P = DB.platform;
  const activeFeature = DB.features[0];
  const doneCount = activeFeature.tasks.filter((t) => t.status === "done").length;
  const pct = Math.round((doneCount / activeFeature.tasks.length) * 100);

  return `
    <section class="hero-banner">
      <div class="hero-eyebrow">⚡ ${esc(P.version)} · ${esc(P.currentPhase)}</div>
      <h1>${esc(P.tagline)}</h1>
      <p class="lead">${esc(P.summary)}</p>
      <div class="hero-cta-row">
        <button class="btn primary" data-go="architecture" type="button">🧩 Explorar Arquitectura en Vivo</button>
        <button class="btn" data-go="functional" type="button">🎮 Probar Simulador de Pose &amp; Estados</button>
        <button class="btn" data-go="features" type="button">📒 Diario de Features (${DB.features.length})</button>
        <button class="btn" data-go="contracts" type="button">🔌 APIs &amp; @vixo/sdk</button>
      </div>
    </section>

    <div class="bento-grid">
      ${P.kpis
        .map(
          (k) => `
        <div class="bento-card span-4">
          <div class="metric-label">${esc(k.label)}</div>
          <div class="metric-val ${k.tone}">${esc(k.value)}</div>
          <div class="metric-sub">${esc(k.sub)}</div>
        </div>
      `
        )
        .join("")}
    </div>

    <div class="section-title-row">
      <div>
        <h2>Cómo funciona VIXO en 3 actos</h2>
        <div class="section-sub">Arquitectura desacoplada Edge → LAN Directo → Smart TV SDK</div>
      </div>
    </div>

    <div class="bento-grid">
      <div class="bento-card span-4 clickable" data-go="architecture">
        <span class="badge amber" style="margin-bottom:10px;">Paso 1 · Handshake</span>
        <h3>Emparejamiento Efímero PIN/QR</h3>
        <p>La Smart TV solicita un PIN de 6 dígitos a <code>vixo-signaling</code>. El iPhone reclama el PIN entregando su endpoint LAN + token 256-bit y el backend sale del camino de inmediato.</p>
      </div>
      <div class="bento-card span-4 clickable" data-go="functional">
        <span class="badge cyan" style="margin-bottom:10px;">Paso 2 · Visión Edge</span>
        <h3>Inferencia 100 % On-Device</h3>
        <p>El iPhone 15 corre <strong>Apple Vision</strong> a <strong>30 FPS</strong> (~15 ms), extrae 13 articulaciones canónicas y clasifica gestos. Cero frames de video abandonan el teléfono.</p>
      </div>
      <div class="bento-card span-4 clickable" data-go="contracts">
        <span class="badge lime" style="margin-bottom:10px;">Paso 3 · Juego Directo</span>
        <h3>Render en TV sobre @vixo/sdk</h3>
        <p>La tele recibe telemetría directa por WebSocket LAN (<strong>6 ms RTT</strong>, <code>0 KB/s</code> backend) y ejecuta <code>VIXO Runner</code> o futuros juegos de terceros en Canvas 2D 1080p.</p>
      </div>
    </div>

    <div class="section-title-row">
      <div>
        <h2>Invariantes Arquitectónicos &amp; Pulso del Ticket Activo</h2>
        <div class="section-sub">Reglas inquebrantables del sistema y estado actual de ${esc(activeFeature.id)}</div>
      </div>
    </div>

    <div class="bento-grid">
      <div class="bento-card span-8">
        <h3>🔒 4 Reglas Inquebrantables</h3>
        <div class="bento-grid" style="margin:14px 0 0;gap:12px;">
          ${P.invariants
            .map(
              (inv) => `
            <div class="bento-card span-6" style="padding:16px;background:var(--bg-elevated);">
              <span class="badge ${inv.tone}" style="margin-bottom:8px;">${esc(inv.badge)}</span>
              <h3 style="font-size:0.96rem;">${esc(inv.title)}</h3>
              <p style="font-size:0.84rem;margin:0;">${esc(inv.desc)}</p>
            </div>
          `
            )
            .join("")}
        </div>
      </div>

      <div class="bento-card span-4 clickable" data-go="features">
        <span class="badge cyan" style="margin-bottom:10px;">Ticket Activo · ${esc(activeFeature.id)}</span>
        <h3>Avance MVP 1: ${pct}%</h3>
        <div class="progress-track" style="margin:12px 0;">
          <div class="progress-fill" style="width:${pct}%;"></div>
        </div>
        <p style="font-size:0.86rem;"><strong>${doneCount} de ${activeFeature.tasks.length}</strong> unidades atómicas completadas (<code>T1</code>–<code>T9</code> en verde).</p>
        <p style="font-size:0.84rem;"><strong>Siguiente paso:</strong> <code>T10</code> (integración física LAN iPhone 15 ↔ Samsung Tizen + prueba <code>AC-10</code> apagando backend) y <code>T11</code> (receipts G3/G4 + auditoría 4R).</p>
        <span class="badge lime">Abrir ficha completa →</span>
      </div>
    </div>
  `;
};
