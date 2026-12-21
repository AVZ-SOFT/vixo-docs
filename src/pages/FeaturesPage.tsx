import { useState } from "react";
import { CodeBlock } from "../components/CodeBlock";
import { FEATURES_REGISTRY } from "../data/features";

export function FeaturesPage() {
  const [featureId, setFeatureId] = useState(FEATURES_REGISTRY[0].id);
  const [taskFilter, setTaskFilter] = useState("ALL");

  const feat = FEATURES_REGISTRY.find((f) => f.id === featureId) ?? FEATURES_REGISTRY[0];
  const done = feat.tasks.filter((t) => t.status === "done").length;
  const pct = Math.round((done / feat.tasks.length) * 100);
  const filteredTasks = taskFilter === "ALL"
    ? feat.tasks
    : feat.tasks.filter((t) => t.status === taskFilter || t.repo === taskFilter);

  return (
    <>
      <section className="hero-banner" style={{ padding: "30px 34px" }}>
        <div className="hero-eyebrow">📒 Diario Vivo de Desarrollos y Features</div>
        <h1>Registro Evolutivo por Ticket</h1>
        <p className="lead">Cada nueva funcionalidad de VIXO se documenta como un módulo TypeScript tipado en <code>src/data/features/VIXO-XXX.ts</code> con sus Gates, unidades ODD, criterios Gherkin y bitácora.</p>
        <div className="tabs-bar" style={{ margin: "14px 0 0" }}>
          {FEATURES_REGISTRY.map((f) => (
            <button key={f.id} className={`tab-chip ${f.id === feat.id ? "active" : ""}`} type="button" onClick={() => setFeatureId(f.id)}>
              {f.id} · {f.status}
            </button>
          ))}
        </div>
      </section>

      <div className="bento-card" style={{ marginBottom: 24 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: 12, marginBottom: 12 }}>
          <div>
            <span className="badge cyan">{feat.id} · Talla {feat.size}</span>
            <span className="badge lime" style={{ marginLeft: 6 }}>Rama: {feat.branch}</span>
            <h2 style={{ marginTop: 10 }}>{feat.title}</h2>
          </div>
          <div style={{ minWidth: 180 }}>
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.8rem", marginBottom: 5 }}>
              <span>Progreso ODD</span>
              <strong style={{ color: "var(--cyan)" }}>{pct}% ({done}/{feat.tasks.length})</strong>
            </div>
            <div className="progress-track"><div className="progress-fill" style={{ width: `${pct}%` }} /></div>
          </div>
        </div>
        <p style={{ marginBottom: 18 }}>{feat.summary}</p>

        <div className="bento-grid" style={{ margin: 0 }}>
          {feat.gates.map((g) => (
            <div className="bento-card span-3" key={g.id} style={{ background: "var(--bg-elevated)", padding: 14 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 6 }}>
                <strong>{g.id}</strong>
                <span className={`badge ${g.status === "approved" ? "lime" : "amber"}`}>{g.status === "approved" ? "Aprobado" : "Pendiente"}</span>
              </div>
              <div style={{ fontSize: "0.82rem", fontWeight: 600, marginBottom: 4 }}>{g.name}</div>
              <div style={{ fontSize: "0.74rem", color: "var(--text-muted)", fontFamily: "var(--font-mono)" }}>
                {g.approver} · {g.date}<br />SHA: {g.sha}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="section-title-row">
        <div><h2>✅ Unidades Atómicas ({feat.tasks.length})</h2></div>
      </div>

      <div className="tabs-bar">
        {["ALL", "done", "pending", "vixo-mobile", "vixo-tv", "vixo-signaling"].map((f) => (
          <button key={f} className={`tab-chip ${taskFilter === f ? "active" : ""}`} type="button" onClick={() => setTaskFilter(f)}>
            {f === "ALL" ? "Todas" : f === "done" ? "Completadas" : f === "pending" ? "Pendientes" : f}
          </button>
        ))}
      </div>

      <div className="table-shell" style={{ marginBottom: 30 }}>
        <table>
          <thead><tr><th>ID</th><th>Repo</th><th>Estado</th><th>Descripción</th><th>Commit / Evidencia</th></tr></thead>
          <tbody>
            {filteredTasks.map((t) => (
              <tr key={t.id}>
                <td><strong>{t.id}</strong> <span style={{ color: "var(--text-muted)", fontSize: "0.74rem" }}>({t.spec})</span></td>
                <td><code>{t.repo}</code></td>
                <td><span className={`badge ${t.status === "done" ? "lime" : "amber"}`}>{t.status === "done" ? "Done" : "Pending"}</span></td>
                <td>{t.title}</td>
                <td style={{ fontSize: "0.8rem" }}><code>{t.commit}</code><br /><span style={{ color: "var(--text-body)" }}>{t.evidence}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="section-title-row">
        <div><h2>🧪 Criterios de Aceptación Gherkin</h2></div>
      </div>
      <div className="bento-grid">
        {feat.acceptanceCriteria.map((ac) => (
          <div className="bento-card span-6" key={ac.id}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 6 }}>
              <strong style={{ fontFamily: "var(--font-mono)", color: "var(--cyan)" }}>{ac.id}</strong>
              <span className={`badge ${ac.status === "implemented" ? "lime" : "amber"}`}>{ac.status === "implemented" ? "Implementado" : "Validar físico T10"}</span>
            </div>
            <h3 style={{ fontSize: "0.96rem" }}>{ac.title}</h3>
            <p style={{ fontSize: "0.84rem", margin: 0 }}>{ac.desc}</p>
          </div>
        ))}
      </div>

      <div className="section-title-row">
        <div><h2>📜 Bitácora de Desarrollo ({feat.id})</h2></div>
      </div>
      <div className="timeline" style={{ marginBottom: 32 }}>
        {feat.log.map((l) => (
          <div className="tl-item" key={l.id}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8, marginBottom: 4 }}>
              <strong>{l.id} · {l.title}</strong>
              <span className="badge">{l.date}</span>
            </div>
            <p style={{ margin: 0, fontSize: "0.86rem" }}>{l.desc}</p>
          </div>
        ))}
      </div>

      <div className="bento-card" style={{ background: "var(--bg-elevated)" }}>
        <h3>➕ Cómo agregar la próxima feature (ej. VIXO-002)</h3>
        <p>Copia la plantilla tipada y regístrala en <code>src/data/features/index.ts</code>:</p>
        <CodeBlock
          label="bash"
          code={`cp src/data/features/_TEMPLATE.ts src/data/features/VIXO-002.ts
# Importa VIXO_002 en src/data/features/index.ts
npm run build   # Valida TypeScript + genera bundle para GitHub Pages`}
        />
      </div>
    </>
  );
}
