/**
 * Ficha de Desarrollo — VIXO-001 (MVP 1 Plataforma Base)
 * Cada nuevo ticket/feature sigue esta misma estructura en data/features/VIXO-XXX.js
 */
window.VIXO_DB = window.VIXO_DB || { features: [] };

window.VIXO_DB.features.push({
  id: "VIXO-001",
  title: "MVP 1 — Plataforma VIXO (iPhone 15 Flutter + Apple Vision ↔ Smart TV Samsung Tizen + @vixo/sdk + Runner)",
  status: "En progreso (Fase 5 · 82%)",
  tone: "cyan",
  size: "L",
  branch: "feat/VIXO-001",
  updatedAt: "2026-12-21",
  repos: ["vixo-mobile", "vixo-tv", "vixo-signaling"],
  summary:
    "Construcción integral del MVP 1 jugable: emparejamiento efímero PIN/QR en vixo-signaling, conexión directa Teléfono ↔ Smart TV sin tráfico al backend durante el juego, plugin SwiftPM Apple Vision compilado desde Linux con FXTool + xtool 1.26.0, SDK Web @vixo/sdk y minijuego VIXO Runner de 3 carriles.",

  gates: [
    { id: "G1", name: "Definition of Ready", status: "approved", approver: "@product-owner", date: "2026-11-24", artifact: "work/VIXO-001/spec.md", sha: "745510df75368cfc" },
    { id: "G2", name: "Contratos y Seguridad", status: "approved", approver: "@tech-lead", date: "2026-11-24", artifact: "work/VIXO-001/contract.md", sha: "e7eb0d878c457b1c" },
    { id: "G3", name: "Auditoría 4R Independiente", status: "pending", approver: "Pendiente (T11)", date: "—", artifact: "review-4r.md", sha: "Pendiente" },
    { id: "G4", name: "Release & Sello RDD", status: "pending", approver: "Pendiente (T11)", date: "—", artifact: "pr.md", sha: "Pendiente" }
  ],

  tasks: [
    { id: "T1", spec: "S1", repo: "vixo-signaling", status: "done", commit: "4420b98", title: "PairingStore O(1), validador anti-SSRF RFC1918 y PairingService TTL 300 s", evidence: "5/5 tests, typecheck & build ok" },
    { id: "T2", spec: "S1", repo: "vixo-signaling", status: "done", commit: "016ebb8", title: "Servidor HTTP/WS OP-1..4, rate limiting, correlation headers y logs redactados", evidence: "7/7 tests + scan clean" },
    { id: "T3", spec: "S2", repo: "vixo-tv", status: "done", commit: "f4e1175", title: "Monorepo npm workspaces + @vixo/sdk (OP-9, guardia seq AC-9, prueba externa AC-5)", evidence: "5/5 tests ok" },
    { id: "T4", spec: "S3", repo: "vixo-tv", status: "done", commit: "5034082", title: "games/runner motor de simulación determinista 3 carriles + test de aislamiento", evidence: "4/4 tests ok" },
    { id: "T5", spec: "S3", repo: "vixo-tv", status: "done", commit: "5034082", title: "games/runner renderizador HTML5 Canvas 2D arcade 1080p Samsung Tizen", evidence: "Compilado limpio ES2020" },
    { id: "T6", spec: "S4", repo: "vixo-tv", status: "done", commit: "8bd243e / bc13e9c", title: "apps/receiver Samsung Tizen: PairingClient efímero, DirectConsoleTransport y audio opcional", evidence: "12/12 tests, 7.04 kB gzip" },
    { id: "T7", spec: "S5", repo: "vixo-mobile", status: "done", commit: "dbdec9b..d0ddb5f", title: "Spike iOS físico: SwiftPM Apple Vision + FXTool + xtool 1.26.0 en iPhone 15", evidence: "30 FPS, 6 ms RTT LAN, 13.7–16.2 ms Vision, modo OLED" },
    { id: "T8", spec: "S6", repo: "vixo-mobile", status: "done", commit: "7b8e558", title: "DirectConsoleServer (token 256-bit, 1 TV max) y GestureClassifier determinista", evidence: "flutter test + dart analyze clean" },
    { id: "T9", spec: "S6", repo: "vixo-mobile", status: "done", commit: "136bc00", title: "PairingApiClient (OP-3) y ConsoleScreen Flutter iPhone 15/13+ con cámara y OLED", evidence: "22/22 tests (16 app + 6 plugin)" },
    { id: "T10", spec: "S1..S6", repo: "Cross-Repo", status: "pending", commit: "Pendiente", title: "Integración físico-real LAN (iPhone 15 ↔ Samsung Tizen) y prueba AC-10 apagando backend", evidence: "Siguiente paso inmediato" },
    { id: "T11", spec: "S1..S6", repo: "Cross-Repo", status: "pending", commit: "Pendiente", title: "Receipts SHA256 (G3), check-unit, auditoría 4R independiente y paquete G4 (pr.md)", evidence: "Cierre MVP 1" }
  ],

  acceptanceCriteria: [
    { id: "AC-1", title: "Emparejamiento inicial y salto a enlace directo LAN", status: "implemented", desc: "PIN/QR en vixo-signaling -> entrega directWsUrl + sessionToken -> invalida PIN -> cierra backend -> CALIBRATING < 2 s." },
    { id: "AC-2", title: "Calibración corporal on-device (1.5 s)", status: "implemented", desc: "Detección sostenida 1.5 s sin enviar video ni tocar el backend -> READY." },
    { id: "AC-3", title: "Control corporal en tiempo real del Runner", status: "implemented", desc: "Trote, 3 carriles, salto, agachado, monedas y puntuación sobre @vixo/sdk." },
    { id: "AC-4", title: "Colisiones, vidas, GAME_OVER y reinicio directo", status: "implemented", desc: "Descuento de vida con invulnerabilidad, GAME_OVER y reinicio sin tocar el backend." },
    { id: "AC-5", title: "Dogfooding estricto de @vixo/sdk", status: "implemented", desc: "games/runner aislado de apps/receiver; consumidor externo recibe eventos tipados." },
    { id: "AC-6", title: "Rechazo determinista de PIN inválido/expirado/usado", status: "implemented", desc: "Códigos ERR_* estructurados sin filtrar endpoints ni afectar otras sesiones." },
    { id: "AC-7", title: "Permiso denegado o pérdida de encuadre > 2 s", status: "implemented", desc: "Sin crash; pausa segura (PAUSED) y guía clara en ambos dispositivos." },
    { id: "AC-8", title: "Aislamiento y anti-secuestro en ambos extremos", status: "implemented", desc: "Rechazo 401/409 ante reuso de PIN, token inválido o 2da TV." },
    { id: "AC-9", title: "Idempotencia de frames y comandos", status: "implemented", desc: "Descarte determinista de seq <= lastAcceptedSeq y deduplicación commandId." },
    { id: "AC-10", title: "Cero tráfico al backend en juego y caída directa", status: "pending-physical", desc: "Apagar vixo-signaling en partida = 0 errores; corte WS -> DISCONNECTED <= 3 s." }
  ],

  log: [
    { date: "2026-12-21", id: "L8", title: "Carril vixo-mobile completo (T8–T9)", desc: "DirectConsoleServer, GestureClassifier, PairingApiClient y ConsoleScreen Flutter. 22/22 tests y dart analyze limpio." },
    { date: "2026-12-21", id: "L7", title: "Carril vixo-signaling completo (T1–T2)", desc: "PairingStore O(1), anti-SSRF RFC1918, TTL 300 s, OP-1..4 sin relay y logs redactados. 7/7 tests." },
    { date: "2026-12-21", id: "L6", title: "Carril vixo-tv completo (T3–T6)", desc: "@vixo/sdk, @vixo/game-runner (Canvas 2D 1080p) y @vixo/receiver (7.04 kB gzip). 12/12 tests." },
    { date: "2026-12-21", id: "L5", title: "Spike físico T7 validado en iPhone 15 + Samsung TV", desc: "30 FPS estables, 6 ms RTT LAN y 13.7–16.2 ms Apple Vision con 0 tráfico backend." },
    { date: "2026-11-24", id: "L3", title: "Gate G2 aprobado y plan ODD T1–T11 creado", desc: "Contratos OP-1..9 congelados y worktrees aislados inicializados." },
    { date: "2026-11-23", id: "L2", title: "Gate G1 + Prediseño UX/UI interactivo aprobados", desc: "Invariante de cero tráfico al backend durante el juego y prototipo dual iPhone/TV." },
    { date: "2026-11-23", id: "L1", title: "Reinicio arquitectónico VIXO (ADR-001)", desc: "Arquitectura desacoplada Flutter + FXTool/xtool + Samsung Tizen + @vixo/sdk." }
  ]
});
