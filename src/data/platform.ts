import type { AdrItem, InvariantItem, KpiItem } from "./types";

export const PLATFORM_DATA = {
  name: "VIXO Platform",
  org: "AVZ-SOFT",
  version: "MVP 1 (v1.0.0-rc)",
  lastUpdated: "2026-12-21",
  currentPhase: "Fase 5 — Unidades Atómicas y TDD (Listo para T10)",
  tagline: "Videojuegos activos controlados por tu cuerpo. Tu smartphone es el sensor; tu Smart TV es la consola.",
  summary:
    "Plataforma de videojuegos interactivos controlados por movimiento corporal sin hardware dedicado. El smartphone (Flutter + Apple Vision / MediaPipe) procesa la cámara 100 % en el dispositivo y transmite únicamente telemetría ligera por enlace LAN directo a la Smart TV, donde corre un SDK Web (@vixo/sdk) abierto a terceros.",

  kpis: [
    { label: "Avance VIXO-001", value: "82%", sub: "9 de 11 unidades ODD completadas (T1–T9)", tone: "cyan" },
    { label: "Latencia LAN Real", value: "6 ms", sub: "RTT medido iPhone 15 ↔ TV (meta <= 40 ms p95)", tone: "lime" },
    { label: "Apple Vision Engine", value: "30 FPS", sub: "13.7–16.2 ms/frame en Neural Engine", tone: "cyan" },
    { label: "Tráfico Backend en Juego", value: "0 KB/s", sub: "Invariante absoluto: 100 % directo LAN", tone: "lime" },
    { label: "Tests en Verde", value: "41 / 41", sub: "mobile (22) · tv (12) · signaling (7)", tone: "violet" },
    { label: "Bundle Smart TV", value: "7.04 kB", sub: "Gzip optimizado para Samsung Tizen", tone: "cyan" }
  ] as KpiItem[],

  invariants: [
    {
      badge: "AC-10 · NFR-1",
      tone: "lime",
      title: "Cero tráfico al backend durante el juego",
      desc: "vixo-signaling interviene solo en el handshake inicial PIN/QR. Una vez abierto el enlace directo Teléfono ↔ TV, puedes apagar el backend y la partida sigue intacta."
    },
    {
      badge: "NFR-6 · Privacidad",
      tone: "cyan",
      title: "Cero video fuera del smartphone",
      desc: "Los frames de cámara (CMSampleBuffer) viven 0 segundos fuera de la RAM del teléfono. Por la red LAN solo viajan 13 coordenadas normalizadas (~420 B) y gestos."
    },
    {
      badge: "ADR-001 · Linux → iOS",
      tone: "amber",
      title: "Cero CocoaPods en iOS MVP 1",
      desc: "vixo_pose_sensor usa SwiftPM puro (AVFoundation + Apple Vision), permitiendo compilar, firmar y desplegar a iPhone 15 desde Linux con FXTool + xtool 1.26.0."
    },
    {
      badge: "AC-5 · Ecosistema",
      tone: "violet",
      title: "Dogfooding obligatorio de @vixo/sdk",
      desc: "VIXO Runner no puede importar nada de apps/receiver. Todo juego oficial o de terceros consume exclusivamente VixoGameClient de @vixo/sdk."
    }
  ] as InvariantItem[],

  adrs: [
    {
      id: "ADR-001",
      title: "Renderizado desacoplado en Smart TV, SDK Web y cliente móvil Flutter compilado vía FXTool + xtool",
      status: "Acordado · 2026-11-23",
      ticket: "VIXO-001",
      authors: "@tech-lead, @product-owner",
      context:
        "El desarrollo se realiza en Linux x86_64 sin macOS y la validación física es en iPhone 15 + Samsung Tizen. Hacer screen mirroring añade 150–400 ms de latencia y acopla el futuro SDK a las tiendas móviles.",
      decisions: [
        "Separar Sensor (iPhone Flutter) de Pantalla/Render (Smart TV Web Canvas 2D).",
        "Construir @vixo/sdk en TypeScript desde el día 1 y validarlo con dogfooding en games/runner.",
        "Implementar vixo_pose_sensor en SwiftPM puro (AVFoundation + Apple Vision, 0 CocoaPods) para compilar desde Linux con FXTool + xtool.",
        "Usar vixo-signaling solo para el handshake inicial PIN/QR y levantar un servidor WebSocket dart:io en el teléfono (extensible a WebRTC DataChannel P2P en v2)."
      ],
      mitigations:
        "Topología Apple Vision (19 pts) vs MediaPipe (33 pts) unificada en 13 articulaciones canónicas; mixed-content de Tizen mitigado sirviendo por http:// en LAN en MVP 1 y migrando a WebRTC DataChannel en v2."
    }
  ] as AdrItem[],

  team: [
    { role: "Product Owner", alias: "@product-owner", lane: "Producto", repos: "Todos", gates: "G1, G4" },
    { role: "Technical Lead", alias: "@tech-lead", lane: "Arquitectura", repos: "mobile, tv, signaling", gates: "G1, G2, G3, G4" },
    { role: "Mobile Engineer", alias: "@mobile-eng", lane: "mobile", repos: "vixo-mobile", gates: "G2 (sensor), Peer PR" },
    { role: "Frontend & SDK Engineer", alias: "@frontend-eng", lane: "frontend", repos: "vixo-tv", gates: "G2 (@vixo/sdk), Peer PR" },
    { role: "Backend Engineer", alias: "@backend-eng", lane: "backend", repos: "vixo-signaling", gates: "G2 (handshake), Peer PR" },
    { role: "QA & Security Lead", alias: "@qa-sec-lead", lane: "Calidad / Sec", repos: "Todos", gates: "G3 (4R), G4 (Receipts)" }
  ],

  pert: [
    { lane: "backend (vixo-signaling)", o: 2, m: 3, p: 5, e: 3.17, sigma: 0.50, committed: 6.32 },
    { lane: "frontend (vixo-tv + @vixo/sdk + runner)", o: 4, m: 6, p: 10, e: 6.33, sigma: 1.00, committed: 11.64 },
    { lane: "mobile (Flutter + SwiftPM + spike iOS)", o: 5, m: 8, p: 14, e: 8.50, sigma: 1.50, committed: 15.62 }
  ],

  glossary: [
    { term: "Sesión de Emparejamiento", def: "Vínculo temporal entre vixo-mobile y vixo-tv mediante PIN de 6 dígitos o QR efímero en vixo-signaling (TTL 300 s).", avoid: "No llamarlo 'cuenta' ni 'login'." },
    { term: "Puerto vixo_pose_sensor", def: "Plugin local Flutter (Ports & Adapters) que encapsula Apple Vision en iOS (SwiftPM) y MediaPipe Pose Lite en Android.", avoid: "No acoplar dominio a tipos de Vision/MediaPipe." },
    { term: "PoseTelemetryFrame", def: "Payload JSON compacto (~420 B) con 13 articulaciones normalizadas [x,y,conf] y gestos discretos enviado a 20–30 Hz directo por LAN.", avoid: "No confundir con video ni screen mirroring." },
    { term: "SDK Web @vixo/sdk", def: "Librería TypeScript con eventos tipados e idempotentes (onPoseFrame, onGesture, onSessionState) para crear minijuegos portables.", avoid: "No confundir con FXTool/xtool." },
    { term: "Modo Consola Móvil", def: "Uso del teléfono exclusivamente como sensor/controlador sin duplicar el render del juego; la Smart TV es la única pantalla.", avoid: "No confundir con modo tablet (v2)." }
  ]
};
