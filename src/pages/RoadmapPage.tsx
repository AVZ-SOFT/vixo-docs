import { PLATFORM_DATA } from "../data/platform";
import { ROADMAP_DATA } from "../data/roadmap";

export function RoadmapPage() {
  return (
    <>
      <section className="hero-banner" style={{ padding: "30px 34px" }}>
        <div className="hero-eyebrow">🗺️ Evolución, Decisiones y Gobierno</div>
        <h1>Roadmap, ADRs, Equipo y Glosario</h1>
        <p className="lead">Hacia dónde evoluciona VIXO después del cierre de MVP 1 (<code>T10</code>–<code>T11</code>), junto con las decisiones arquitectónicas, estimaciones PERT y lenguaje ubicuo del dominio.</p>
      </section>

      {ROADMAP_DATA.map((phase, i) => (
        <div key={phase.stage}>
          <div className="section-title-row">
            <div><h2>{i === 0 ? "🔥" : i === 1 ? "🚀" : "🌌"} {phase.stage}</h2></div>
            <span className={`badge ${phase.tone}`}>{phase.badge}</span>
          </div>
          <div className="bento-grid">
            {phase.items.map((it) => (
              <div className="bento-card span-4" key={it.title}>
                <h3>{it.title}</h3>
                <p style={{ margin: 0, fontSize: "0.86rem" }}>{it.desc}</p>
              </div>
            ))}
          </div>
        </div>
      ))}

      <div className="section-title-row">
        <div><h2>🏛️ Decisiones Arquitectónicas (ADRs)</h2></div>
      </div>
      {PLATFORM_DATA.adrs.map((a) => (
        <div className="bento-card" key={a.id} style={{ marginBottom: 26 }}>
          <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 8, marginBottom: 10 }}>
            <h3 style={{ margin: 0 }}>{a.id} — {a.title}</h3>
            <span className="badge lime">{a.status}</span>
          </div>
          <p><strong>Contexto:</strong> {a.context}</p>
          <ul style={{ margin: "0 0 10px", paddingLeft: 20, color: "var(--text-body)", fontSize: "0.88rem" }}>
            {a.decisions.map((d) => <li key={d} style={{ marginBottom: 4 }}>{d}</li>)}
          </ul>
          <p style={{ margin: 0 }}><strong>Mitigaciones:</strong> {a.mitigations}</p>
        </div>
      ))}

      <div className="section-title-row">
        <div><h2>👥 Equipo AVZ-SOFT &amp; Estimación PERT</h2></div>
      </div>
      <div className="bento-grid">
        <div className="span-7 table-shell">
          <table>
            <thead><tr><th>Rol</th><th>Alias</th><th>Repos</th><th>Gates</th></tr></thead>
            <tbody>
              {PLATFORM_DATA.team.map((m) => (
                <tr key={m.alias}>
                  <td><strong>{m.role}</strong></td>
                  <td><code>{m.alias}</code></td>
                  <td>{m.repos}</td>
                  <td><span className="badge cyan">{m.gates}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="span-5 table-shell">
          <table>
            <thead><tr><th>Carril (PERT)</th><th>E</th><th>Comprometido</th></tr></thead>
            <tbody>
              {PLATFORM_DATA.pert.map((p) => (
                <tr key={p.lane}>
                  <td><strong>{p.lane}</strong></td>
                  <td>{p.e} d</td>
                  <td><strong style={{ color: "var(--cyan)" }}>{p.committed} d</strong></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="section-title-row">
        <div><h2>📖 Glosario de Lenguaje Ubicuo</h2></div>
      </div>
      <div className="table-shell">
        <table>
          <thead><tr><th>Término</th><th>Definición</th><th>Evitar confundir con</th></tr></thead>
          <tbody>
            {PLATFORM_DATA.glossary.map((g) => (
              <tr key={g.term}>
                <td><strong>{g.term}</strong></td>
                <td>{g.def}</td>
                <td style={{ color: "var(--amber)", fontSize: "0.83rem" }}>{g.avoid}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
