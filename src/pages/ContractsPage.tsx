import { useState } from "react";
import { CodeBlock } from "../components/CodeBlock";
import { CONTRACTS_DATA } from "../data/contracts";

type BoundaryFilter = "ALL" | "A" | "B" | "C" | "D";

export function ContractsPage() {
  const [boundary, setBoundary] = useState<BoundaryFilter>("ALL");
  const [openIds, setOpenIds] = useState<Record<string, boolean>>({ "OP-1": true });

  const list = boundary === "ALL" ? CONTRACTS_DATA : CONTRACTS_DATA.filter((c) => c.boundary === boundary);

  const toggle = (id: string) => setOpenIds((prev) => ({ ...prev, [id]: !prev[id] }));

  return (
    <>
      <section className="hero-banner" style={{ padding: "30px 34px" }}>
        <div className="hero-eyebrow">🔌 Contratos Congelados en Gate G2 · v1.0.0</div>
        <h1>APIs, Protocolo LAN y SDK Web (@vixo/sdk)</h1>
        <p className="lead">Las 9 operaciones (<code>OP-1</code> a <code>OP-9</code>) organizadas en las 4 fronteras del sistema, con política de compatibilidad aditiva N/N-1 y cero endpoints de telemetría en <code>vixo-signaling</code>.</p>
      </section>

      <div className="tabs-bar">
        {([
          ["ALL", "Todas (9)"],
          ["A", "Boundary A · Handshake (OP-1..4)"],
          ["B", "Boundary B · Directo LAN (OP-5..7)"],
          ["C", "Boundary C · Sensor Nativo (OP-8)"],
          ["D", "Boundary D · @vixo/sdk (OP-9)"]
        ] as [BoundaryFilter, string][]).map(([val, label]) => (
          <button key={val} className={`tab-chip ${boundary === val ? "active" : ""}`} type="button" onClick={() => setBoundary(val)}>
            {label}
          </button>
        ))}
      </div>

      {list.map((op) => {
        const isOpen = !!openIds[op.id];
        return (
          <div className="op-card" key={op.id}>
            <button className="op-head" type="button" onClick={() => toggle(op.id)}>
              <div style={{ display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap" }}>
                <span className={`method-pill m-${op.method}`}>{op.method}</span>
                <strong style={{ fontFamily: "var(--font-mono)", color: "var(--cyan)" }}>{op.id}</strong>
                <code>{op.path}</code>
              </div>
              <span style={{ color: "var(--text-muted)", fontSize: "0.8rem" }}>{isOpen ? "▲" : "▼"}</span>
            </button>
            {isOpen && (
              <div className="op-body">
                <p><strong>{op.summary}</strong></p>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 10 }}>
                  <span className="badge">⏱️ {op.timeout}</span>
                  <span className="badge">🔁 {op.idempotency}</span>
                </div>
                <p style={{ fontSize: "0.82rem", color: "var(--amber)" }}><strong>Errores:</strong> {op.errors}</p>
                <div className="bento-grid" style={{ margin: "12px 0 0" }}>
                  <div className="span-6">
                    <div className="metric-label">Request / Interfaz</div>
                    <CodeBlock code={op.request} />
                  </div>
                  <div className="span-6">
                    <div className="metric-label">Response / Uso</div>
                    <CodeBlock code={op.response} />
                  </div>
                </div>
              </div>
            )}
          </div>
        );
      })}
    </>
  );
}
