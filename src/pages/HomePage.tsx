import { FEATURES_REGISTRY } from "../data/features";
import { PLATFORM_DATA } from "../data/platform";
import type { PageId } from "../data/types";

interface HomePageProps {
  onNavigate: (page: PageId) => void;
}

export function HomePage({ onNavigate }: HomePageProps) {
  const active = FEATURES_REGISTRY[0];
  const doneCount = active.tasks.filter((t) => t.status === "done").length;
  const pct = Math.round((doneCount / active.tasks.length) * 100);

  return (
    <>
      <section className="hero-banner">
        <div className="hero-eyebrow">⚡ {PLATFORM_DATA.version} · {PLATFORM_DATA.currentPhase}</div>
        <h1>{PLATFORM_DATA.tagline}</h1>
        <p className="lead">{PLATFORM_DATA.summary}</p>
        <div className="hero-cta-row">
          <button className="btn primary" type="button" onClick={() => onNavigate("architecture")}>🧩 Explorar Arquitectura en Vivo</button>
          <button className="btn" type="button" onClick={() => onNavigate("functional")}>🎮 Probar Simulador de Pose &amp; Estados</button>
          <button className="btn" type="button" onClick={() => onNavigate("features")}>📒 Diario de Features ({FEATURES_REGISTRY.length})</button>
          <button className="btn" type="button" onClick={() => onNavigate("contracts")}>🔌 APIs &amp; @vixo/sdk</button>
        </div>
      </section>

      <div className="bento-grid">
        {PLATFORM_DATA.kpis.map((k) => (
          <div className="bento-card span-4" key={k.label}>
            <div className="metric-label">{k.label}</div>
            <div className={`metric-val ${k.tone}`}>{k.value}</div>
            <div className="metric-sub">{k.sub}</div>
          </div>
        ))}
      </div>

      <div className="section-title-row">
        <div>
          <h2>Cómo funciona VIXO en 3 actos</h2>
          <div className="section-sub">Arquitectura desacoplada Edge → LAN Directo → Smart TV SDK</div>
        </div>
      </div>

      <div className="bento-grid">
        <div className="bento-card span-4 clickable" onClick={() => onNavigate("architecture")}>
          <span className="badge amber" style={{ marginBottom: 10 }}>Paso 1 · Handshake</span>
          <h3>Emparejamiento Efímero PIN/QR</h3>
          <p>La Smart TV solicita un PIN de 6 dígitos a <code>vixo-signaling</code>. El iPhone reclama el PIN entregando su endpoint LAN + token 256-bit y el backend sale del camino de inmediato.</p>
        </div>
        <div className="bento-card span-4 clickable" onClick={() => onNavigate("functional")}>
          <span className="badge cyan" style={{ marginBottom: 10 }}>Paso 2 · Visión Edge</span>
          <h3>Inferencia 100 % On-Device</h3>
          <p>El iPhone 15 corre <strong>Apple Vision</strong> a <strong>30 FPS</strong> (~15 ms), extrae 13 articulaciones canónicas y clasifica gestos. Cero frames de video abandonan el teléfono.</p>
        </div>
        <div className="bento-card span-4 clickable" onClick={() => onNavigate("contracts")}>
          <span className="badge lime" style={{ marginBottom: 10 }}>Paso 3 · Juego Directo</span>
          <h3>Render en TV sobre @vixo/sdk</h3>
          <p>La tele recibe telemetría directa por WebSocket LAN (<strong>6 ms RTT</strong>, <code>0 KB/s</code> backend) y ejecuta <code>VIXO Runner</code> o futuros juegos de terceros en Canvas 2D 1080p.</p>
        </div>
      </div>

      <div className="section-title-row">
        <div>
          <h2>Invariantes Arquitectónicos &amp; Pulso del Ticket Activo</h2>
          <div className="section-sub">Reglas inquebrantables del sistema y estado actual de {active.id}</div>
        </div>
      </div>

      <div className="bento-grid">
        <div className="bento-card span-8">
          <h3>🔒 4 Reglas Inquebrantables</h3>
          <div className="bento-grid" style={{ margin: "14px 0 0", gap: 12 }}>
            {PLATFORM_DATA.invariants.map((inv) => (
              <div className="bento-card span-6" key={inv.title} style={{ padding: 16, background: "var(--bg-elevated)" }}>
                <span className={`badge ${inv.tone}`} style={{ marginBottom: 8 }}>{inv.badge}</span>
                <h3 style={{ fontSize: "0.96rem" }}>{inv.title}</h3>
                <p style={{ fontSize: "0.84rem", margin: 0 }}>{inv.desc}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="bento-card span-4 clickable" onClick={() => onNavigate("features")}>
          <span className="badge cyan" style={{ marginBottom: 10 }}>Ticket Activo · {active.id}</span>
          <h3>Avance MVP 1: {pct}%</h3>
          <div className="progress-track" style={{ margin: "12px 0" }}>
            <div className="progress-fill" style={{ width: `${pct}%` }} />
          </div>
          <p style={{ fontSize: "0.86rem" }}><strong>{doneCount} de {active.tasks.length}</strong> unidades atómicas completadas (<code>T1</code>–<code>T9</code> en verde).</p>
          <p style={{ fontSize: "0.84rem" }}><strong>Siguiente paso:</strong> <code>T10</code> (integración física LAN iPhone 15 ↔ Samsung Tizen + prueba <code>AC-10</code> apagando backend) y <code>T11</code> (receipts G3/G4 + auditoría 4R).</p>
          <span className="badge lime">Abrir ficha completa →</span>
        </div>
      </div>
    </>
  );
}
