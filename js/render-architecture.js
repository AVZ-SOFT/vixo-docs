window.VIXO_VIEWS = window.VIXO_VIEWS || {};

window.VIXO_VIEWS.architecture = function (ctx) {
  const { DB, state, esc, codeBlock } = ctx;
  const A = DB.architecture;
  const isHandshake = state.archMode === "handshake";
  const node = A.nodes[state.archNode] || A.nodes.mobile;
  const repo = A.repos[state.repoTab] || A.repos.mobile;

  return `
    <section class="hero-banner" style="padding:30px 34px;">
      <div class="hero-eyebrow">🧩 Arquitectura, Repositorios y Seguridad</div>
      <h1>Enlace Directo LAN sin Backend en Juego</h1>
      <p class="lead">Cambia entre <strong>Fase 1 (Handshake)</strong> y <strong>Fase 2 (Partida Activa)</strong> para visualizar cómo <code>vixo-signaling</code> queda completamente fuera del tráfico de juego. Haz clic en cualquier módulo del diagrama para inspeccionarlo.</p>
    </section>

    <div class="bento-card" style="margin-bottom:28px;">
      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;margin-bottom:16px;">
        <div class="tabs-bar" style="margin:0;">
          <button class="tab-chip ${isHandshake ? "active" : ""}" data-arch-mode="handshake" type="button">1️⃣ Fase 1: Handshake PIN/QR</button>
          <button class="tab-chip ${!isHandshake ? "active" : ""}" data-arch-mode="gameplay" type="button">2️⃣ Fase 2: Partida Activa (Directo LAN · 0 Backend)</button>
        </div>
        <span class="badge ${isHandshake ? "amber" : "lime"}">
          ${isHandshake ? "● vixo-signaling activo (TTL 300s)" : "⚡ vixo-signaling APAGADO · 30 Hz directo (6 ms RTT)"}
        </span>
      </div>

      <div class="svg-stage">
        <svg class="arch-svg" viewBox="0 0 820 335" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <marker id="arrCyan" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 1L10 5L0 9z" fill="#00f0ff"/></marker>
            <marker id="arrLime" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 1L10 5L0 9z" fill="#b8ff3b"/></marker>
            <marker id="arrAmber" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 1L10 5L0 9z" fill="#ffb020"/></marker>
          </defs>

          <!-- Signaling -->
          <g class="arch-node ${!isHandshake ? "dimmed" : ""}" data-arch-node="signaling">
            <rect x="270" y="16" width="280" height="82" rx="14"
              fill="${state.archNode === "signaling" ? "#261f0e" : "#11192e"}"
              stroke="${isHandshake ? "#ffb020" : "#475569"}" stroke-width="${state.archNode === "signaling" ? "3" : "1.8"}"/>
            <text x="410" y="44" text-anchor="middle" fill="#f8fafc" font-family="Space Grotesk, sans-serif" font-weight="700" font-size="14">vixo-signaling (Node.js/TS)</text>
            <text x="410" y="64" text-anchor="middle" fill="#94a3b8" font-size="11">OP-1..OP-4 · PIN 6 dígitos · Anti-SSRF RFC1918</text>
            <text x="410" y="83" text-anchor="middle" fill="${isHandshake ? "#ffb020" : "#ff4778"}" font-family="JetBrains Mono, monospace" font-size="10.5" font-weight="700">
              ${isHandshake ? "● HANDSHAKE ACTIVO" : "○ 0 TRÁFICO EN PARTIDA (APAGABLE)"}
            </text>
          </g>

          <!-- Mobile -->
          <g class="arch-node" data-arch-node="mobile">
            <rect x="20" y="160" width="242" height="150" rx="14"
              fill="${state.archNode === "mobile" ? "#0d2638" : "#11192e"}"
              stroke="#00f0ff" stroke-width="${state.archNode === "mobile" ? "3" : "1.8"}"/>
            <text x="141" y="188" text-anchor="middle" fill="#00f0ff" font-family="Space Grotesk, sans-serif" font-weight="700" font-size="14">📱 vixo-mobile (Flutter)</text>
            <text x="141" y="208" text-anchor="middle" fill="#cbd5e1" font-size="11">iPhone 15 · FXTool + xtool 1.26.0</text>
            <rect x="36" y="222" width="210" height="32" rx="8" fill="#080d1a" stroke="#334155"/>
            <text x="141" y="242" text-anchor="middle" fill="#b8ff3b" font-family="JetBrains Mono, monospace" font-size="10.5">vixo_pose_sensor (Apple Vision)</text>
            <rect x="36" y="262" width="210" height="32" rx="8" fill="#080d1a" stroke="#334155"/>
            <text x="141" y="282" text-anchor="middle" fill="#00f0ff" font-family="JetBrains Mono, monospace" font-size="10.5">DirectConsoleServer (dart:io WS)</text>
          </g>

          <!-- Smart TV Group -->
          <rect x="390" y="146" width="410" height="174" rx="16" fill="rgba(167,139,250,0.08)" stroke="rgba(167,139,250,0.35)" stroke-dasharray="5 4"/>
          <text x="410" y="168" fill="#c4b5fd" font-family="Space Grotesk, sans-serif" font-weight="700" font-size="12">📺 Smart TV Samsung Tizen — AVZ-SOFT/vixo-tv</text>

          <g class="arch-node" data-arch-node="receiver">
            <rect x="406" y="182" width="120" height="122" rx="12" fill="${state.archNode === "receiver" ? "#1e1b4b" : "#11192e"}" stroke="#a78bfa" stroke-width="${state.archNode === "receiver" ? "3" : "1.8"}"/>
            <text x="466" y="212" text-anchor="middle" fill="#f8fafc" font-weight="700" font-size="12.5">apps/receiver</text>
            <text x="466" y="232" text-anchor="middle" fill="#94a3b8" font-size="10">PairingClient</text>
            <text x="466" y="248" text-anchor="middle" fill="#94a3b8" font-size="10">DirectTransport</text>
            <text x="466" y="274" text-anchor="middle" fill="#00f0ff" font-family="JetBrains Mono, monospace" font-size="10">7.04 kB gzip</text>
          </g>

          <g class="arch-node" data-arch-node="sdk">
            <rect x="542" y="182" width="112" height="122" rx="12" fill="${state.archNode === "sdk" ? "#292111" : "#11192e"}" stroke="#ffd54f" stroke-width="${state.archNode === "sdk" ? "3" : "1.8"}"/>
            <text x="598" y="212" text-anchor="middle" fill="#ffd54f" font-weight="700" font-size="12.5">@vixo/sdk</text>
            <text x="598" y="234" text-anchor="middle" fill="#94a3b8" font-size="10">VixoGameClient</text>
            <text x="598" y="250" text-anchor="middle" fill="#94a3b8" font-size="10">Guardia seq AC-9</text>
            <text x="598" y="274" text-anchor="middle" fill="#b8ff3b" font-family="JetBrains Mono, monospace" font-size="10">OP-9 Público</text>
          </g>

          <g class="arch-node" data-arch-node="runner">
            <rect x="670" y="182" width="114" height="122" rx="12" fill="${state.archNode === "runner" ? "#0f2a1c" : "#11192e"}" stroke="#b8ff3b" stroke-width="${state.archNode === "runner" ? "3" : "1.8"}"/>
            <text x="727" y="212" text-anchor="middle" fill="#b8ff3b" font-weight="700" font-size="12.5">games/runner</text>
            <text x="727" y="234" text-anchor="middle" fill="#94a3b8" font-size="10">Canvas 2D 1080p</text>
            <text x="727" y="250" text-anchor="middle" fill="#94a3b8" font-size="10">3 Carriles</text>
            <text x="727" y="274" text-anchor="middle" fill="#f8fafc" font-family="JetBrains Mono, monospace" font-size="10">Dogfooding</text>
          </g>

          <line x1="526" y1="243" x2="540" y2="243" stroke="#00f0ff" stroke-width="2" marker-end="url(#arrCyan)"/>
          <line x1="654" y1="243" x2="668" y2="243" stroke="#b8ff3b" stroke-width="2" marker-end="url(#arrLime)"/>

          ${
            isHandshake
              ? `
            <path d="M 160 158 Q 190 70 268 60" fill="none" stroke="#ffb020" stroke-width="2.5" class="flow-line" marker-end="url(#arrAmber)"/>
            <text x="148" y="102" fill="#ffb020" font-family="JetBrains Mono, monospace" font-size="10">OP-3: POST /claim</text>
            <path d="M 552 60 Q 615 80 480 180" fill="none" stroke="#ffb020" stroke-width="2.5" class="flow-line" marker-end="url(#arrAmber)"/>
            <text x="580" y="106" fill="#ffb020" font-family="JetBrains Mono, monospace" font-size="10">OP-1/2: PIN + directWsUrl</text>
          `
              : `
            <line x1="264" y1="243" x2="402" y2="243" stroke="#b8ff3b" stroke-width="3.5" class="flow-line" marker-end="url(#arrLime)"/>
            <rect x="275" y="208" width="114" height="24" rx="6" fill="#0d2618" stroke="#b8ff3b"/>
            <text x="332" y="224" text-anchor="middle" fill="#b8ff3b" font-family="JetBrains Mono, monospace" font-size="10" font-weight="700">WS LAN 30 Hz · 6ms</text>
            <text x="332" y="264" text-anchor="middle" fill="#94a3b8" font-family="JetBrains Mono, monospace" font-size="9.5">OP-5 / OP-6 / OP-7</text>
          `
          }
        </svg>
      </div>

      <div class="bento-card" style="margin-top:16px;background:var(--bg-elevated);">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:8px;">
          <h3 style="margin:0;color:var(--cyan);">${esc(node.title)}</h3>
          <span class="badge violet">${esc(node.badge)}</span>
        </div>
        <p>${esc(node.summary)}</p>
        <ul style="margin:6px 0 0;padding-left:20px;color:var(--text-body);font-size:0.88rem;">
          ${node.points.map((pt) => `<li style="margin-bottom:5px;">${esc(pt)}</li>`).join("")}
        </ul>
      </div>
    </div>

    <div class="section-title-row">
      <div>
        <h2>📦 Repositorios, Estructura y Toolchain</h2>
        <div class="section-sub">Código, commits y comandos de compilación/pruebas por repositorio</div>
      </div>
    </div>

    <div class="tabs-bar">
      <button class="tab-chip ${state.repoTab === "mobile" ? "active" : ""}" data-repo-tab="mobile" type="button">📱 vixo-mobile (Flutter + SwiftPM)</button>
      <button class="tab-chip ${state.repoTab === "tv" ? "active" : ""}" data-repo-tab="tv" type="button">📺 vixo-tv (Monorepo TS + SDK)</button>
      <button class="tab-chip ${state.repoTab === "signaling" ? "active" : ""}" data-repo-tab="signaling" type="button">📡 vixo-signaling (Node.js/TS)</button>
    </div>

    <div class="bento-card" style="margin-bottom:32px;">
      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-bottom:10px;">
        <h3 style="font-size:1.25rem;margin:0;">${esc(repo.name)}</h3>
        <div style="display:flex;gap:8px;">
          <span class="badge cyan">Carril: ${esc(repo.lane)}</span>
          <span class="badge lime">Rama: ${esc(repo.branch)}</span>
        </div>
      </div>
      <p><strong>Stack:</strong> ${esc(repo.stack)}</p>
      <p><strong>Suite de tests:</strong> <span style="color:var(--lime);font-weight:600;">${esc(repo.tests)}</span></p>
      <div class="bento-grid" style="margin:14px 0 0;">
        <div class="span-6">
          <div class="metric-label">Estructura de archivos</div>
          ${codeBlock(repo.tree, "tree")}
        </div>
        <div class="span-6">
          <div class="metric-label">Comandos clave</div>
          ${codeBlock(repo.commands, "bash")}
          <div class="metric-label" style="margin-top:14px;">Últimos commits</div>
          <ul style="margin:6px 0 0;padding-left:18px;font-family:var(--font-mono);font-size:0.78rem;color:var(--text-body);">
            ${repo.commits.map((c) => `<li style="margin-bottom:4px;">${esc(c)}</li>`).join("")}
          </ul>
        </div>
      </div>
    </div>

    <div class="section-title-row">
      <div>
        <h2>🛡️ Seguridad, Privacidad y NFRs</h2>
        <div class="section-sub">Garantías medibles y controles auditados en Gate G2</div>
      </div>
    </div>

    <div class="bento-grid">
      ${A.securityControls
        .map(
          (c) => `
        <div class="bento-card span-6">
          <h3>🔐 ${esc(c.title)}</h3>
          <p style="margin:0;font-size:0.88rem;">${esc(c.desc)}</p>
        </div>
      `
        )
        .join("")}
    </div>

    <div class="table-shell">
      <table>
        <thead><tr><th>ID</th><th>Requisito No Funcional</th><th>Meta</th><th>Evidencia Observada</th></tr></thead>
        <tbody>
          ${A.nfrs
            .map(
              (n) => `
            <tr>
              <td><strong>${esc(n.id)}</strong></td>
              <td>${esc(n.name)}</td>
              <td><code>${esc(n.target)}</code></td>
              <td style="color:var(--lime);font-weight:600;">${esc(n.observed)}</td>
            </tr>
          `
            )
            .join("")}
        </tbody>
      </table>
    </div>
  `;
};
