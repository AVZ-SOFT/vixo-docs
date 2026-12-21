window.VIXO_VIEWS = window.VIXO_VIEWS || {};

window.VIXO_VIEWS.functional = function (ctx) {
  const { state, esc, codeBlock } = ctx;

  const STATES = [
    { id: "WAITING_PAIRING", ac: "AC-1, AC-6", backend: true, mobile: "Ingreso de PIN de 6 dígitos o escaneo QR. Levanta servidor WS LAN dart:io y ejecuta OP-3.", tv: "Pide PIN/QR a vixo-signaling (OP-1/OP-2) y muestra código gigante legible a >= 2.5 m.", next: "Al validar PIN: entrega endpoint LAN, invalida PIN, abre WS directo y cierra backend." },
    { id: "CAMERA_PERMISSION", ac: "AC-7, NFR-6", backend: false, mobile: "Explica permisos de Cámara y Red Local antes del diálogo iOS. Guía de recuperación si se deniega.", tv: "Confirma enlace directo LAN y espera autorización de cámara.", next: "Permiso concedido -> inicia Apple Vision y pasa a CALIBRATING." },
    { id: "CALIBRATING", ac: "AC-2", backend: false, mobile: "Vista local de cámara con silueta guía (2.0–2.5 m) y selector cámara trasera/frontal.", tv: "Silueta sincronizada con barra de estabilidad de 1.5 s y badge 0 KB/s backend.", next: "1.5 s sostenidos con cuerpo completo -> transición automática a READY." },
    { id: "READY", ac: "AC-2, AC-3", backend: false, mobile: "Resumen calibrado + tarjeta VIXO Runner + botón primario Iniciar partida.", tv: "Tarjeta del juego + íconos grandes de movimientos (Trotar · Carriles · Saltar · Agacharse).", next: "Iniciar desde iPhone o gesto Manos Arriba -> PLAYING." },
    { id: "PLAYING", ac: "AC-3, AC-9, AC-10", backend: false, mobile: "Modo Consola: mini-esqueleto, gesto en vivo, FPS/RTT y botón Modo OLED oscuro para ahorrar batería.", tv: "Canvas 2D arcade 1080p a pantalla completa con 3 carriles, obstáculos, monedas y vidas.", next: "Pausa/fuera de encuadre >2s -> PAUSED · Vidas 0 -> GAME_OVER · Corte WS -> DISCONNECTED." },
    { id: "PAUSED", ac: "AC-7", backend: false, mobile: "Indica motivo (manual o 'Saliste del encuadre > 2 s') con Reanudar / Recalibrar / Terminar.", tv: "Overlay de alto contraste congelando partida sin perder progreso.", next: "Reanudar o volver al encuadre -> PLAYING." },
    { id: "GAME_OVER", ac: "AC-4", backend: false, mobile: "Resumen de puntuación y monedas + botón Jugar de nuevo (sobre el mismo enlace directo).", tv: "Puntuación final, récord de sesión y monedas.", next: "RESTART_GAME reinicia al instante sin re-emparejar ni tocar backend." },
    { id: "DISCONNECTED", ac: "AC-10", backend: false, mobile: "Detecta pérdida de heartbeat en <= 3 s y ofrece Reintentar enlace directo o Nuevo PIN.", tv: "Muestra aviso de desconexión en <= 3 s con recuperación guiada.", next: "Reconexión -> CALIBRATING · Nuevo PIN -> WAITING_PAIRING." }
  ];

  const PRESETS = {
    run: { label: "Trotar (Centro)", lane: 0, jump: false, duck: false, running: true, ev: "RUN", inFrame: true, pts: { nose:[120,42], leftShoulder:[96,76], rightShoulder:[144,76], leftElbow:[78,108], rightElbow:[164,98], leftWrist:[90,128], rightWrist:[152,84], leftHip:[104,142], rightHip:[136,142], leftKnee:[96,194], rightKnee:[148,178], leftAnkle:[92,246], rightAnkle:[142,218] } },
    left: { label: "Carril Izq (-1)", lane: -1, jump: false, duck: false, running: true, ev: "LANE_LEFT", inFrame: true, pts: { nose:[68,44], leftShoulder:[46,78], rightShoulder:[92,78], leftElbow:[34,112], rightElbow:[108,108], leftWrist:[44,136], rightWrist:[104,134], leftHip:[54,144], rightHip:[84,144], leftKnee:[50,196], rightKnee:[88,194], leftAnkle:[48,246], rightAnkle:[90,244] } },
    right: { label: "Carril Der (+1)", lane: 1, jump: false, duck: false, running: true, ev: "LANE_RIGHT", inFrame: true, pts: { nose:[172,44], leftShoulder:[148,78], rightShoulder:[194,78], leftElbow:[132,110], rightElbow:[208,110], leftWrist:[138,136], rightWrist:[198,136], leftHip:[156,144], rightHip:[186,144], leftKnee:[152,196], rightKnee:[190,194], leftAnkle:[150,246], rightAnkle:[192,244] } },
    jump: { label: "Saltar", lane: 0, jump: true, duck: false, running: true, ev: "JUMP", inFrame: true, pts: { nose:[120,20], leftShoulder:[96,52], rightShoulder:[144,52], leftElbow:[74,38], rightElbow:[166,38], leftWrist:[80,16], rightWrist:[160,16], leftHip:[104,114], rightHip:[136,114], leftKnee:[96,162], rightKnee:[144,162], leftAnkle:[98,206], rightAnkle:[142,206] } },
    duck: { label: "Agacharse", lane: 0, jump: false, duck: true, running: false, ev: "DUCK", inFrame: true, pts: { nose:[120,108], leftShoulder:[94,134], rightShoulder:[146,134], leftElbow:[76,162], rightElbow:[164,162], leftWrist:[96,174], rightWrist:[144,174], leftHip:[102,186], rightHip:[138,186], leftKnee:[86,212], rightKnee:[154,212], leftAnkle:[94,248], rightAnkle:[146,248] } },
    out: { label: "Fuera de Encuadre", lane: 0, jump: false, duck: false, running: false, ev: "IDLE", inFrame: false, pts: { nose:[220,50], leftShoulder:[210,84], rightShoulder:[232,84], leftElbow:[204,116], rightElbow:[234,116], leftWrist:[206,144], rightWrist:[234,144], leftHip:[212,148], rightHip:[232,148], leftKnee:[210,198], rightKnee:[232,198], leftAnkle:[210,246], rightAnkle:[232,246] } }
  };

  const EDGES = [
    ["nose","leftShoulder"],["nose","rightShoulder"],["leftShoulder","rightShoulder"],
    ["leftShoulder","leftElbow"],["leftElbow","leftWrist"],["rightShoulder","rightElbow"],["rightElbow","rightWrist"],
    ["leftShoulder","leftHip"],["rightShoulder","rightHip"],["leftHip","rightHip"],
    ["leftHip","leftKnee"],["leftKnee","leftAnkle"],["rightHip","rightKnee"],["rightKnee","rightAnkle"]
  ];

  const st = STATES[state.stateIdx] || STATES[4];
  const pr = PRESETS[state.posePreset] || PRESETS.run;
  const pt = pr.pts[state.joint] || pr.pts.nose;

  const liveJson = JSON.stringify({
    schemaVersion: "1.0",
    type: "POSE_TELEMETRY",
    seq: 1042,
    inFrame: pr.inFrame,
    confidence: pr.inFrame ? 0.94 : 0.12,
    gesture: { lane: pr.lane, jump: pr.jump, duck: pr.duck, running: pr.running, lastEvent: pr.ev },
    joints: {
      [state.joint]: [+(pt[0] / 240).toFixed(2), +(pt[1] / 280).toFixed(2), pr.inFrame ? 0.95 : 0.12],
      "...": "13 articulaciones canónicas (~420 B)"
    }
  }, null, 2);

  return `
    <section class="hero-banner" style="padding:30px 34px;">
      <div class="hero-eyebrow">🎮 Diseño Funcional &amp; Laboratorio Interactivo</div>
      <h1>Máquina de Estados &amp; Simulador Corporal</h1>
      <p class="lead">Explora el comportamiento sincronizado entre el iPhone 15 y la Smart TV Samsung Tizen en los 8 estados de sesión, y prueba las 13 articulaciones canónicas que viajan en <code>POSE_TELEMETRY</code>.</p>
    </section>

    <div class="section-title-row" style="margin-top:0;">
      <div>
        <h2>🔄 Máquina de 8 Estados Sincronizados</h2>
        <div class="section-sub">Haz clic en cualquier estado para ver qué ocurre simultáneamente en iPhone y Smart TV</div>
      </div>
    </div>

    <div class="tabs-bar">
      ${STATES.map((s, i) => `<button class="tab-chip ${i === state.stateIdx ? "active" : ""}" data-state-idx="${i}" type="button">${esc(s.id)}</button>`).join("")}
    </div>

    <div class="bento-grid">
      <div class="bento-card span-12" style="background:var(--bg-elevated);padding:16px 20px;">
        <span class="badge ${st.backend ? "amber" : "lime"}" style="margin-right:8px;">${st.backend ? "Handshake Backend" : "Directo LAN · 0 Backend"}</span>
        <span class="badge cyan" style="margin-right:8px;">${esc(st.ac)}</span>
        <strong style="margin-left:4px;">Transición:</strong> <span style="color:var(--text-body);">${esc(st.next)}</span>
      </div>
      <div class="bento-card span-6">
        <h3>📱 iPhone 15 (vixo-mobile)</h3>
        <p style="margin:0;">${esc(st.mobile)}</p>
      </div>
      <div class="bento-card span-6">
        <h3>📺 Smart TV Samsung Tizen (vixo-tv)</h3>
        <p style="margin:0;">${esc(st.tv)}</p>
      </div>
    </div>

    <div class="section-title-row">
      <div>
        <h2>🏃 Simulador Interactivo de Pose (13 Articulaciones Canónicas)</h2>
        <div class="section-sub">Intersección exacta Apple Vision (19 pts) ∩ MediaPipe (33 pts). Haz clic en un gesto o en un punto del esqueleto.</div>
      </div>
    </div>

    <div class="tabs-bar">
      ${Object.entries(PRESETS).map(([k, p]) => `<button class="tab-chip ${k === state.posePreset ? "active" : ""}" data-pose="${k}" type="button">${esc(p.label)}</button>`).join("")}
    </div>

    <div class="bento-card">
      <div class="pose-grid">
        <div class="pose-box">
          <svg viewBox="0 0 240 280" width="240" height="280" style="max-width:100%;">
            <rect x="0" y="0" width="80" height="280" fill="${pr.lane === -1 ? "rgba(0,240,255,0.12)" : "transparent"}"/>
            <rect x="80" y="0" width="80" height="280" fill="${pr.lane === 0 ? "rgba(0,240,255,0.10)" : "transparent"}"/>
            <rect x="160" y="0" width="80" height="280" fill="${pr.lane === 1 ? "rgba(0,240,255,0.12)" : "transparent"}"/>
            <line x1="80" y1="0" x2="80" y2="280" stroke="rgba(148,163,184,0.22)" stroke-dasharray="4 4"/>
            <line x1="160" y1="0" x2="160" y2="280" stroke="rgba(148,163,184,0.22)" stroke-dasharray="4 4"/>
            ${EDGES.map(([a, b]) => `<line x1="${pr.pts[a][0]}" y1="${pr.pts[a][1]}" x2="${pr.pts[b][0]}" y2="${pr.pts[b][1]}" stroke="${pr.inFrame ? "#00f0ff" : "#ff4778"}" stroke-width="3" stroke-linecap="round"/>`).join("")}
            ${Object.entries(pr.pts).map(([id, [x, y]]) => `<circle class="joint-dot" data-joint="${id}" cx="${x}" cy="${y}" r="${id === state.joint ? 7 : 5}" fill="${id === state.joint ? "#b8ff3b" : "#f8fafc"}" stroke="#00f0ff" stroke-width="2"/>`).join("")}
          </svg>
          <div style="font-size:0.8rem;color:var(--text-body);margin-top:8px;">
            Articulación activa: <code style="color:var(--lime);">${esc(state.joint)}</code>
          </div>
        </div>
        <div>
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
            <strong>Payload en vivo <code>POSE_TELEMETRY</code> (OP-6)</strong>
            <span class="badge ${pr.inFrame ? "lime" : "rose"}">${pr.inFrame ? "inFrame: true" : "PAUSED (>2s)"}</span>
          </div>
          ${codeBlock(liveJson, "JSON")}
        </div>
      </div>
    </div>
  `;
};
