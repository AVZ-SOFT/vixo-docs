import type { ArchNodeInfo, RepoInfo } from "./types";

export const ARCHITECTURE_DATA = {
  nodes: {
    mobile: {
      id: "mobile",
      title: "vixo-mobile — Consola Edge Flutter",
      badge: "iOS 16+ (MVP 1) · Android listo",
      summary: "Sensor de visión corporal y servidor WebSocket LAN embebido. Nunca renderiza la partida en la pantalla pequeña.",
      points: [
        "Plugin SwiftPM puro vixo_pose_sensor: AVFoundation + Apple Vision en Neural Engine a 30 FPS (13.7–16.2 ms).",
        "DirectConsoleServer en dart:io: TCP_NODELAY, compresión WS off, token 256-bit en tiempo constante, máximo 1 TV.",
        "GestureClassifier determinista: calibración 1.5 s, 3 carriles con histéresis, trote, salto, agachado, pausa automática > 2 s.",
        "UI Flutter iPhone 15/13+ con selector cámara trasera/frontal y modo pantalla oscura OLED (isIdleTimerDisabled)."
      ]
    },
    signaling: {
      id: "signaling",
      title: "vixo-signaling — Handshake Inicial Efímero",
      badge: "Node.js / TS · 100 % RAM",
      summary: "Exclusivo para emitir/reclamar PINs de 6 dígitos e intercambiar el endpoint LAN del teléfono. Cero participación durante el juego.",
      points: [
        "PairingStore O(1) (byPairingId, byPin), acotado a <= 1000 sesiones con TTL de 300 s.",
        "Anti-SSRF estricto: solo ws:// + IPv4 privada RFC1918 + puerto 1024..65535 + ruta /v1/console.",
        "Rate limiting por IP (20/min OP-1, 10/min OP-3), X-Correlation-Id y logging con <REDACTED:...>.",
        "Invalidación atómica de un solo uso y cierre inmediato del WebSocket TV al completar el emparejamiento."
      ]
    },
    receiver: {
      id: "receiver",
      title: "apps/receiver — Smart TV Samsung Tizen",
      badge: "TypeScript + Vite · 7.04 kB gzip",
      summary: "Única pantalla de visualización del jugador. Obtiene el endpoint LAN, cierra el backend y se conecta directo al iPhone.",
      points: [
        "HUD de alto contraste legible a >= 2.5 m en 1080p.",
        "PairingClient efímero cerrado inmediatamente tras PAIRING_COMPLETED.",
        "DirectConsoleTransport WebSocket directo con heartbeat 1 s y detección de corte <= 3 s.",
        "Audio opcional no bloqueante compatible con autoplay de Samsung Internet."
      ]
    },
    sdk: {
      id: "sdk",
      title: "@vixo/sdk — SDK Web de Juegos",
      badge: "TypeScript · Contrato OP-9",
      summary: "Contrato público para que desarrolladores internos y terceros creen minijuegos de movimiento una sola vez.",
      points: [
        "API VixoGameClient: onPoseFrame, onGesture, onSessionState, onControlCommand, emitGameEvent, getStats.",
        "Guardia de secuencia (AC-9): descarta frames con seq <= lastAcceptedSeq.",
        "Deduplicación LRU (256 entradas) de commandId.",
        "Aislamiento total verificado por test (external-consumer.test.ts)."
      ]
    },
    runner: {
      id: "runner",
      title: "games/runner — VIXO Runner MVP 1",
      badge: "Canvas 2D 1080p · Dogfooding",
      summary: "Endless runner de 3 carriles inspirado en Subway Surfers Run construido exclusivamente sobre @vixo/sdk.",
      points: [
        "Motor puro (engine.ts) separado del renderizador Canvas 2D (renderer.ts).",
        "Trote, 3 carriles (-1, 0, +1), salto, agachado, monedas, vidas, invulnerabilidad y reinicio directo.",
        "Test automático isolation.test.ts garantiza cero imports desde apps/receiver."
      ]
    }
  } as Record<ArchNodeInfo["id"], ArchNodeInfo>,

  repos: {
    mobile: {
      name: "AVZ-SOFT/vixo-mobile",
      lane: "mobile",
      branch: "feat/VIXO-001",
      stack: "Flutter (Dart AOT) · SwiftPM puro (AVFoundation + Apple Vision) · FXTool + xtool 1.26.0",
      tests: "22 / 22 passed (16 app + 6 plugin) · dart analyze --fatal-infos: 0 issues",
      commits: [
        "136bc00 feat(ui): add PairingApiClient and final Flutter console screens with camera selector and OLED mode",
        "7b8e558 feat(console): add DirectConsoleServer with 256-bit token auth and deterministic GestureClassifier",
        "d0ddb5f feat(spike): add rear/front camera selector, OLED power-saving mode, and low-latency LAN telemetry",
        "dbdec9b feat(pose-sensor): add SwiftPM Apple Vision plugin and OP-8 Dart contract"
      ],
      tree: `vixo-mobile/
├── lib/
│   ├── domain/gesture_classifier.dart       # Calibración 1.5s, 3 carriles, trote, salto, agachado
│   ├── data/services/
│   │   ├── direct_console_server.dart       # Servidor WS dart:io (token 256-bit, 1 TV, TCP_NODELAY)
│   │   └── pairing_api_client.dart          # Cliente REST OP-3
│   └── ui/features/console/                 # ConsoleScreen iPhone 15/13+, selector cámara, modo OLED
├── packages/vixo_pose_sensor/               # Plugin SwiftPM puro (0 CocoaPods)
│   └── ios/.../VixoPoseSensorPlugin.swift   # AVFoundation + Apple Vision (30 FPS)
└── test/                                    # 7 suites unit & widget tests`,
      commands: `cd worktrees/VIXO-001/vixo-mobile
flutter test && dart analyze --fatal-infos

# Compilar y desplegar a iPhone 15 físico desde Linux
fxtool stage --bundle-id com.avzsoft.vixo .
cd .fxtool && xtool dev --configuration release`
    },
    tv: {
      name: "AVZ-SOFT/vixo-tv",
      lane: "frontend",
      branch: "feat/VIXO-001",
      stack: "TypeScript (npm workspaces) · Vite · Canvas 2D 1080p · Vitest",
      tests: "12 / 12 passed · typecheck & vite build (7.04 kB gzip) exit 0",
      commits: [
        "bc13e9c feat(receiver): add keyboard fallback and joints-to-gesture adapter for live spike playback",
        "8bd243e feat(receiver): add Samsung Tizen web receiver with ephemeral pairing and direct LAN WebSocket transport",
        "5034082 feat(runner): add deterministic 3-lane Runner engine and 1080p Tizen Canvas 2D renderer over @vixo/sdk",
        "f4e1175 feat(sdk): bootstrap vixo-tv monorepo and @vixo/sdk with sequence guard and command deduplication"
      ],
      tree: `vixo-tv/
├── packages/sdk/          # @vixo/sdk (VixoGameClient, guardia seq AC-9, LRU commandId)
├── games/runner/          # @vixo/game-runner (engine.ts + renderer.ts + isolation.test.ts)
└── apps/receiver/         # @vixo/receiver (PairingClient + DirectConsoleTransport + audio.ts)`,
      commands: `cd worktrees/VIXO-001/vixo-tv
npm test --workspaces && npm run typecheck --workspaces && npm run build --workspaces

# Servir en LAN para Samsung Tizen
npm run dev --workspace=apps/receiver -- --host 0.0.0.0 --port 5173`
    },
    signaling: {
      name: "AVZ-SOFT/vixo-signaling",
      lane: "backend",
      branch: "feat/VIXO-001",
      stack: "Node.js · TypeScript · ws · Vitest · 100 % Memoria Volátil",
      tests: "7 / 7 passed (dominio + HTTP/WS + redacción de logs)",
      commits: [
        "016ebb8 feat(server): add HTTP/WS signaling server with rate limiting, correlation headers, and redacted logging",
        "4420b98 feat(pairing): add O(1) in-memory PairingStore, RFC1918 anti-SSRF validator, and PairingService"
      ],
      tree: `vixo-signaling/
├── src/domain/            # PairingStore O(1), validators.ts (anti-SSRF RFC1918), types.ts
├── src/application/       # PairingService (TTL 300s, claim atómico, sweep 30s)
├── src/infrastructure/    # http-ws-server.ts (OP-1..4), rate-limiter.ts, logger.ts
└── test/                  # pairing-service.test.ts + http-ws-server.test.ts`,
      commands: `cd worktrees/VIXO-001/vixo-signaling
npm test && npm run typecheck && npm run build
PORT=3000 npm start`
    }
  } as Record<"mobile" | "tv" | "signaling", RepoInfo>,

  nfrs: [
    { id: "NFR-1", name: "Latencia LAN & Cero Backend", target: "p95 <= 40 ms · 0 req backend", observed: "6 ms RTT real (iPhone 15 ↔ TV)" },
    { id: "NFR-2", name: "FPS Inferencia & Render", target: ">= 20 FPS iOS · >= 30 FPS TV", observed: "30 FPS estables (13.7–16.2 ms Vision)" },
    { id: "NFR-3", name: "Idempotencia Telemetría", target: "100 % duplicados descartados", observed: "Verificado en @vixo/sdk (AC-9)" },
    { id: "NFR-4", name: "Auditabilidad Segura", target: "0 PII, tokens, PINs ni frames", observed: "Redacción automática + scan clean" },
    { id: "NFR-5", name: "Ergonomía Smart TV", target: "Legible >= 2.5 m · Audio opcional", observed: "Alto contraste + fallback Tizen" },
    { id: "NFR-6", name: "Retención y Privacidad", target: "0 s video · TTL PIN <= 5 min", observed: "Solo NSCamera + NSLocalNetwork" }
  ],

  securityControls: [
    { title: "Anti-SSRF Estricto (OP-3)", desc: "Solo acepta ws:// sobre IPv4 privada RFC1918 (10/8, 172.16/12, 192.168/16), puerto 1024..65535 y ruta /v1/console." },
    { title: "Tokens 256-bit Tiempo Constante", desc: "tvAuthToken (OP-2) y sessionToken de un solo uso (OP-5) comparados en tiempo constante contra timing attacks." },
    { title: "Exclusividad de Sesión", desc: "Máximo 1 Smart TV conectada por consola (409 ERR_SESSION_OCCUPIED) y límite de payload WS 8 KB (413)." },
    { title: "Rate Limiting Anti-Bruteforce", desc: "Máximo 20 sesiones/min (OP-1) y 10 claims/min (OP-3) por IP en vixo-signaling (429)." }
  ]
};
