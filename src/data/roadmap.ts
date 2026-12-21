import type { Tone } from "./types";

export const ROADMAP_DATA: {
  stage: string;
  badge: string;
  tone: Tone;
  items: { title: string; desc: string }[];
}[] = [
  {
    stage: "Inmediato — Cierre MVP 1 (VIXO-001)",
    badge: "En curso",
    tone: "amber",
    items: [
      { title: "T10 — Validación física LAN extremo a extremo", desc: "Reinstalar vixo-mobile completo (T8-T9) en iPhone 15, levantar vixo-signaling + vixo-tv en Samsung Tizen, medir p95 <= 40 ms y probar AC-10 apagando el backend en partida." },
      { title: "T11 — Receipts SHA256, Auditoría 4R y Gates G3/G4", desc: "Generar receipts en los 3 worktrees, ejecutar check-unit, auditoría 4R en sesión limpia y redactar pr.md." },
      { title: "Publicación de repositorios en AVZ-SOFT", desc: "Sincronizar ramas feat/VIXO-001 hacia GitHub (vixo-mobile, vixo-tv, vixo-signaling y vixo-docs)." }
    ]
  },
  {
    stage: "MVP 2 — Android, Catálogo Multi-Juego y Comunidad @vixo/sdk",
    badge: "Próxima fase",
    tone: "cyan",
    items: [
      { title: "Adaptador Android Nativo (CameraX + MediaPipe Pose Lite)", desc: "Implementar el adaptador Kotlin detrás del puerto vixo_pose_sensor sin reescribir la UI Flutter ni el servidor WebSocket." },
      { title: "Nuevos géneros de minijuegos activos", desc: "Modos de baile rítmico, rutinas fitness/sentadillas, reflejos/boxeo y selector de catálogo en vixo-tv." },
      { title: "Publicación npm de @vixo/sdk + Portal de Desarrolladores", desc: "Starter templates, emulador web de poses y guías para que terceros publiquen sus propios juegos." },
      { title: "Calibración inteligente en iluminación difícil", desc: "Auto-ajuste por estatura/distancia y feedback visual mejorado en salas con poca luz." }
    ]
  },
  {
    stage: "v2.0 — Escala Pública HTTPS, WebRTC P2P y Nuevos Dispositivos",
    badge: "Visión",
    tone: "violet",
    items: [
      { title: "WebRTC DataChannel P2P sobre HTTPS público", desc: "Habilitar hosting público https:// evitando mixed-content, usando vixo-signaling solo para intercambio SDP/ICE y manteniendo 0 tráfico de juego al backend." },
      { title: "Soporte ampliado de Smart TVs (LG webOS, Android TV)", desc: "Certificación de rendimiento Canvas 2D / WebGL y UX de control remoto." },
      { title: "Modo Tablet / Pantalla portátil opcional", desc: "Evaluar visualización directa en tablets manteniendo el desacoplamiento del sensor." },
      { title: "Distribución en App Store & Google Play", desc: "Lanzamiento oficial en tiendas con récords históricos y privacidad estricta." }
    ]
  }
];
