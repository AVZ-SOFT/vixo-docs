import type { ContractOp } from "./types";

export const CONTRACTS_DATA: ContractOp[] = [
  {
    id: "OP-1", boundary: "A", method: "POST", path: "/api/v1/pairing/sessions",
    summary: "Crear sesión efímera de emparejamiento (emite PIN 6 dígitos + QR + tvAuthToken)",
    timeout: "3000 ms", idempotency: "No (Idempotency-Key 30 s opcional)",
    errors: "400 ERR_INVALID_PAYLOAD · 422 ERR_VALIDATION_FAILED · 429 ERR_RATE_LIMITED · 503 ERR_CAPACITY_EXCEEDED",
    request: `{\n  "receiverPlatform": "samsung-tizen",\n  "receiverVersion": "1.0.0"\n}`,
    response: `// 201 Created\n{\n  "schemaVersion": "1.0",\n  "pairingId": "00000000-0000-4000-8000-000000000001",\n  "pin": "482916",\n  "qrPayload": "vixo://pair?v=1&pin=482916&host=192.168.1.10:3000",\n  "tvAuthToken": "<REDACTED:256-bit-token>",\n  "tvStreamPath": "/ws/v1/pairing/00000000-0000-4000-8000-000000000001",\n  "ttlSeconds": 300\n}`
  },
  {
    id: "OP-2", boundary: "A", method: "WS", path: "/ws/v1/pairing/{pairingId}?auth={tvAuthToken}",
    summary: "Canal efímero de espera de la TV (se cierra inmediatamente al emitir PAIRING_COMPLETED)",
    timeout: "TTL 300 s máx.", idempotency: "1 suscripción activa por pairingId",
    errors: "401/4401 ERR_UNAUTHORIZED_TV · 404/4404 ERR_PAIRING_NOT_FOUND · 409/4409 ERR_PIN_ALREADY_CLAIMED",
    request: `// WebSocket ?auth={tvAuthToken}`,
    response: `// Server -> TV (cierre inmediato tras emitir)\n{\n  "schemaVersion": "1.0",\n  "type": "PAIRING_COMPLETED",\n  "directWsUrl": "ws://192.168.1.42:8765/v1/console",\n  "sessionToken": "<REDACTED:single-use-token>",\n  "consoleMeta": { "platform": "ios", "sensorEngine": "apple-vision" }\n}`
  },
  {
    id: "OP-3", boundary: "A", method: "POST", path: "/api/v1/pairing/claim",
    summary: "Reclamar PIN atómicamente y entregar endpoint LAN del teléfono (allowlist anti-SSRF RFC1918)",
    timeout: "3000 ms", idempotency: "Uso único atómico (2do intento -> 409)",
    errors: "400 ERR_INVALID_PIN_FORMAT · 404 ERR_PIN_NOT_FOUND · 409 ERR_PIN_ALREADY_CLAIMED · 410 ERR_PIN_EXPIRED · 422 ERR_INVALID_ENDPOINT · 429 ERR_RATE_LIMITED",
    request: `{\n  "pin": "482916",\n  "directWsUrl": "ws://192.168.1.42:8765/v1/console",\n  "sessionToken": "<REDACTED:256-bit-base64url>",\n  "deviceCapabilities": { "platform": "ios", "sensorEngine": "apple-vision", "appVersion": "1.0.0" }\n}`,
    response: `// 200 OK\n{\n  "schemaVersion": "1.0",\n  "pairingId": "00000000-0000-4000-8000-000000000001",\n  "status": "CLAIMED",\n  "tvNotified": true\n}`
  },
  {
    id: "OP-4", boundary: "A", method: "GET", path: "/health",
    summary: "Healthcheck del servicio de emparejamiento y contador de sesiones efímeras activas",
    timeout: "1000 ms", idempotency: "Sí",
    errors: "Ninguno",
    request: `GET /health`,
    response: `{\n  "status": "ok",\n  "service": "vixo-signaling",\n  "version": "1.0.0",\n  "activePairings": 0\n}`
  },
  {
    id: "OP-5", boundary: "B", method: "WS", path: "ws://<iphone-lan-ip>:<port>/v1/console?token={sessionToken}",
    summary: "Handshake directo hacia el servidor embebido dart:io en el iPhone (0 tráfico backend)",
    timeout: "Handshake 3000 ms · Heartbeat 1 s / 3 s", idempotency: "Máximo 1 Smart TV conectada",
    errors: "401/4401 ERR_INVALID_SESSION_TOKEN · 409/4409 ERR_SESSION_OCCUPIED · 413/4413 ERR_PAYLOAD_TOO_LARGE",
    request: `// Conexión directa LAN Samsung Tizen -> iPhone 15`,
    response: `// Mobile -> TV (CONSOLE_HELLO)\n{\n  "schemaVersion": "1.0",\n  "type": "CONSOLE_HELLO",\n  "state": "CAMERA_PERMISSION",\n  "sensorEngine": "apple-vision",\n  "targetFps": 30\n}`
  },
  {
    id: "OP-6", boundary: "B", method: "WS", path: "Canal directo OP-5 (Mobile → TV, 20–30 Hz)",
    summary: "Mensajes POSE_TELEMETRY (~420 B), SESSION_STATE y CONTROL_COMMAND con seq monotónico",
    timeout: "Descarte automático si seq <= lastAcceptedSeq", idempotency: "seq uint32 creciente + commandId UUID",
    errors: "Frames fuera de orden descartados en @vixo/sdk",
    request: `{\n  "type": "POSE_TELEMETRY",\n  "seq": 1042,\n  "inFrame": true,\n  "confidence": 0.94,\n  "gesture": { "lane": 0, "jump": false, "duck": false, "running": true, "lastEvent": "RUN" },\n  "joints": { "nose": [0.50, 0.18, 0.96], "...": "13 articulaciones" }\n}`,
    response: `{\n  "type": "CONTROL_COMMAND",\n  "commandId": "uuid-v4",\n  "command": "START_GAME | PAUSE_GAME | RESUME_GAME | RESTART_GAME | RECALIBRATE | DISCONNECT"\n}`
  },
  {
    id: "OP-7", boundary: "B", method: "WS", path: "Canal directo OP-5 (Bidireccional TV ↔ Mobile)",
    summary: "Eventos de juego (GAME_EVENT) y latidos HEARTBEAT_PING / HEARTBEAT_PONG",
    timeout: "Ping 1 s · Desconexión <= 3 s", idempotency: "Sí",
    errors: "Timeout > 3 s -> DISCONNECTED",
    request: `{\n  "type": "GAME_EVENT",\n  "event": "SCORE_UPDATE",\n  "score": 1250,\n  "bestScore": 1800,\n  "coins": 14,\n  "lives": 2\n}`,
    response: `{ "type": "HEARTBEAT_PING", "pingId": 42, "tsMs": 1795479031000 }\n{ "type": "HEARTBEAT_PONG", "pingId": 42, "tsMs": 1795479031006 }`
  },
  {
    id: "OP-8", boundary: "C", method: "PORT", path: "MethodChannel & EventChannel (com.avzsoft.vixo/pose_sensor/*)",
    summary: "Puerto nativo Ports & Adapters para captura de cámara e inferencia de 13 articulaciones",
    timeout: "Stream continuo 30 FPS", idempotency: "startCapture / stopCapture / switchCamera",
    errors: "ERR_CAMERA_PERMISSION_DENIED · ERR_CAMERA_UNAVAILABLE · ERR_VISION_PIPELINE_FAILED",
    request: `requestCameraPermission() -> "granted" | "denied" | "restricted"\nstartCapture({ targetFps: 30, width: 640, height: 480, position: "front" | "back" })\nstopCapture()`,
    response: `{ "tsMs": 1795479025100, "inFrame": true, "confidence": 0.94, "joints": { "nose": [0.5, 0.18, 0.96] } }`
  },
  {
    id: "OP-9", boundary: "D", method: "SDK", path: "import { createVixoGameClient, VixoGameClient } from '@vixo/sdk'",
    summary: "Interfaz pública TypeScript para crear minijuegos desacoplados del receptor",
    timeout: "Event-driven tiempo real", idempotency: "Guardia seq AC-9 + LRU 256 commandId",
    errors: "Tolerancia segura ante enums desconocidos (N/N-1)",
    request: `export interface VixoGameClient {\n  onPoseFrame(cb: (frame: VixoPoseFrame) => void): () => void;\n  onGesture(cb: (gesture: VixoGestureSnapshot, seq: number) => void): () => void;\n  onSessionState(cb: (state: VixoSessionState, reason?: string) => void): () => void;\n  onControlCommand(cb: (cmd: string, id: string) => void): () => void;\n  emitGameEvent(ev: VixoGameEventPayload): void;\n  getStats(): { lastAcceptedSeq: number; droppedOutOfOrder: number; latencyMs: number };\n}`,
    response: `client.onGesture((g) => {\n  player.setLane(g.lane);\n  if (g.jump) player.jump();\n  if (g.duck) player.duck();\n});`
  }
];
