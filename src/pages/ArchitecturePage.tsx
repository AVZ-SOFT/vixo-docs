import { useState } from "react";
import { CodeBlock } from "../components/CodeBlock";
import { ARCHITECTURE_DATA } from "../data/architecture";
import type { ArchNodeInfo } from "../data/types";

export function ArchitecturePage() {
  const [mode, setMode] = useState<"handshake" | "gameplay">("gameplay");
  const [activeNode, setActiveNode] = useState<ArchNodeInfo["id"]>("mobile");
  const [repoTab, setRepoTab] = useState<"mobile" | "tv" | "signaling">("mobile");

  const isHandshake = mode === "handshake";
  const node = ARCHITECTURE_DATA.nodes[activeNode];
  const repo = ARCHITECTURE_DATA.repos[repoTab];

  return (
    <>
      <section className="hero-banner" style={{ padding: "30px 34px" }}>
        <div className="hero-eyebrow">🧩 Arquitectura, Repositorios y Seguridad</div>
        <h1>Enlace Directo LAN sin Backend en Juego</h1>
        <p className="lead">Cambia entre <strong>Fase 1 (Handshake)</strong> y <strong>Fase 2 (Partida Activa)</strong> para visualizar cómo <code>vixo-signaling</code> queda completamente fuera del tráfico de juego. Haz clic en cualquier módulo del diagrama para inspeccionarlo.</p>
      </section>

      <div className="bento-card" style={{ marginBottom: 28 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12, marginBottom: 16 }}>
          <div className="tabs-bar" style={{ margin: 0 }}>
            <button className={`tab-chip ${isHandshake ? "active" : ""}`} type="button" onClick={() => setMode("handshake")}>1️⃣ Fase 1: Handshake PIN/QR</button>
            <button className={`tab-chip ${!isHandshake ? "active" : ""}`} type="button" onClick={() => setMode("gameplay")}>2️⃣ Fase 2: Partida Activa (Directo LAN · 0 Backend)</button>
          </div>
          <span className={`badge ${isHandshake ? "amber" : "lime"}`}>
            {isHandshake ? "● vixo-signaling activo (TTL 300s)" : "⚡ vixo-signaling APAGADO · 30 Hz directo (6 ms RTT)"}
          </span>
        </div>

        <div className="svg-stage">
          <svg className="arch-svg" viewBox="0 0 820 335" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <marker id="arrCyan" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 1L10 5L0 9z" fill="#00f0ff" /></marker>
              <marker id="arrLime" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 1L10 5L0 9z" fill="#b8ff3b" /></marker>
              <marker id="arrAmber" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 1L10 5L0 9z" fill="#ffb020" /></marker>
            </defs>

            <g className={`arch-node ${!isHandshake ? "dimmed" : ""}`} onClick={() => setActiveNode("signaling")}>
              <rect x="270" y="16" width="280" height="82" rx="14" fill={activeNode === "signaling" ? "#261f0e" : "#11192e"} stroke={isHandshake ? "#ffb020" : "#475569"} strokeWidth={activeNode === "signaling" ? 3 : 1.8} />
              <text x="410" y="44" textAnchor="middle" fill="#f8fafc" fontFamily="Space Grotesk, sans-serif" fontWeight="700" fontSize="14">vixo-signaling (Node.js/TS)</text>
              <text x="410" y="64" textAnchor="middle" fill="#94a3b8" fontSize="11">OP-1..OP-4 · PIN 6 dígitos · Anti-SSRF RFC1918</text>
              <text x="410" y="83" textAnchor="middle" fill={isHandshake ? "#ffb020" : "#ff4778"} fontFamily="JetBrains Mono, monospace" fontSize="10.5" fontWeight="700">
                {isHandshake ? "● HANDSHAKE ACTIVO" : "○ 0 TRÁFICO EN PARTIDA (APAGABLE)"}
              </text>
            </g>

            <g className="arch-node" onClick={() => setActiveNode("mobile")}>
              <rect x="20" y="160" width="242" height="150" rx="14" fill={activeNode === "mobile" ? "#0d2638" : "#11192e"} stroke="#00f0ff" strokeWidth={activeNode === "mobile" ? 3 : 1.8} />
              <text x="141" y="188" textAnchor="middle" fill="#00f0ff" fontFamily="Space Grotesk, sans-serif" fontWeight="700" fontSize="14">📱 vixo-mobile (Flutter)</text>
              <text x="141" y="208" textAnchor="middle" fill="#cbd5e1" fontSize="11">iPhone 15 · FXTool + xtool 1.26.0</text>
              <rect x="36" y="222" width="210" height="32" rx="8" fill="#080d1a" stroke="#334155" />
              <text x="141" y="242" textAnchor="middle" fill="#b8ff3b" fontFamily="JetBrains Mono, monospace" fontSize="10.5">vixo_pose_sensor (Apple Vision)</text>
              <rect x="36" y="262" width="210" height="32" rx="8" fill="#080d1a" stroke="#334155" />
              <text x="141" y="282" textAnchor="middle" fill="#00f0ff" fontFamily="JetBrains Mono, monospace" fontSize="10.5">DirectConsoleServer (dart:io WS)</text>
            </g>

            <rect x="390" y="146" width="410" height="174" rx="16" fill="rgba(167,139,250,0.08)" stroke="rgba(167,139,250,0.35)" strokeDasharray="5 4" />
            <text x="410" y="168" fill="#c4b5fd" fontFamily="Space Grotesk, sans-serif" fontWeight="700" fontSize="12">📺 Smart TV Samsung Tizen — AVZ-SOFT/vixo-tv</text>

            <g className="arch-node" onClick={() => setActiveNode("receiver")}>
              <rect x="406" y="182" width="120" height="122" rx="12" fill={activeNode === "receiver" ? "#1e1b4b" : "#11192e"} stroke="#a78bfa" strokeWidth={activeNode === "receiver" ? 3 : 1.8} />
              <text x="466" y="212" textAnchor="middle" fill="#f8fafc" fontWeight="700" fontSize="12.5">apps/receiver</text>
              <text x="466" y="232" textAnchor="middle" fill="#94a3b8" fontSize="10">PairingClient</text>
              <text x="466" y="248" textAnchor="middle" fill="#94a3b8" fontSize="10">DirectTransport</text>
              <text x="466" y="274" textAnchor="middle" fill="#00f0ff" fontFamily="JetBrains Mono, monospace" fontSize="10">7.04 kB gzip</text>
            </g>

            <g className="arch-node" onClick={() => setActiveNode("sdk")}>
              <rect x="542" y="182" width="112" height="122" rx="12" fill={activeNode === "sdk" ? "#292111" : "#11192e"} stroke="#ffd54f" strokeWidth={activeNode === "sdk" ? 3 : 1.8} />
              <text x="598" y="212" textAnchor="middle" fill="#ffd54f" fontWeight="700" fontSize="12.5">@vixo/sdk</text>
              <text x="598" y="234" textAnchor="middle" fill="#94a3b8" fontSize="10">VixoGameClient</text>
              <text x="598" y="250" textAnchor="middle" fill="#94a3b8" fontSize="10">Guardia seq AC-9</text>
              <text x="598" y="274" textAnchor="middle" fill="#b8ff3b" fontFamily="JetBrains Mono, monospace" fontSize="10">OP-9 Público</text>
            </g>

            <g className="arch-node" onClick={() => setActiveNode("runner")}>
              <rect x="670" y="182" width="114" height="122" rx="12" fill={activeNode === "runner" ? "#0f2a1c" : "#11192e"} stroke="#b8ff3b" strokeWidth={activeNode === "runner" ? 3 : 1.8} />
              <text x="727" y="212" textAnchor="middle" fill="#b8ff3b" fontWeight="700" fontSize="12.5">games/runner</text>
              <text x="727" y="234" textAnchor="middle" fill="#94a3b8" fontSize="10">Canvas 2D 1080p</text>
              <text x="727" y="250" textAnchor="middle" fill="#94a3b8" fontSize="10">3 Carriles</text>
              <text x="727" y="274" textAnchor="middle" fill="#f8fafc" fontFamily="JetBrains Mono, monospace" fontSize="10">Dogfooding</text>
            </g>

            <line x1="526" y1="243" x2="540" y2="243" stroke="#00f0ff" strokeWidth="2" markerEnd="url(#arrCyan)" />
            <line x1="654" y1="243" x2="668" y2="243" stroke="#b8ff3b" strokeWidth="2" markerEnd="url(#arrLime)" />

            {isHandshake ? (
              <>
                <path d="M 160 158 Q 190 70 268 60" fill="none" stroke="#ffb020" strokeWidth="2.5" className="flow-line" markerEnd="url(#arrAmber)" />
                <text x="148" y="102" fill="#ffb020" fontFamily="JetBrains Mono, monospace" fontSize="10">OP-3: POST /claim</text>
                <path d="M 552 60 Q 615 80 480 180" fill="none" stroke="#ffb020" strokeWidth="2.5" className="flow-line" markerEnd="url(#arrAmber)" />
                <text x="580" y="106" fill="#ffb020" fontFamily="JetBrains Mono, monospace" fontSize="10">OP-1/2: PIN + directWsUrl</text>
              </>
            ) : (
              <>
                <line x1="264" y1="243" x2="402" y2="243" stroke="#b8ff3b" strokeWidth="3.5" className="flow-line" markerEnd="url(#arrLime)" />
                <rect x="275" y="208" width="114" height="24" rx="6" fill="#0d2618" stroke="#b8ff3b" />
                <text x="332" y="224" textAnchor="middle" fill="#b8ff3b" fontFamily="JetBrains Mono, monospace" fontSize="10" fontWeight="700">WS LAN 30 Hz · 6ms</text>
                <text x="332" y="264" textAnchor="middle" fill="#94a3b8" fontFamily="JetBrains Mono, monospace" fontSize="9.5">OP-5 / OP-6 / OP-7</text>
              </>
            )}
          </svg>
        </div>

        <div className="bento-card" style={{ marginTop: 16, background: "var(--bg-elevated)" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 8, marginBottom: 8 }}>
            <h3 style={{ margin: 0, color: "var(--cyan)" }}>{node.title}</h3>
            <span className="badge violet">{node.badge}</span>
          </div>
          <p>{node.summary}</p>
          <ul style={{ margin: "6px 0 0", paddingLeft: 20, color: "var(--text-body)", fontSize: "0.88rem" }}>
            {node.points.map((pt) => <li key={pt} style={{ marginBottom: 5 }}>{pt}</li>)}
          </ul>
        </div>
      </div>

      <div className="section-title-row">
        <div>
          <h2>📦 Repositorios, Estructura y Toolchain</h2>
          <div className="section-sub">Código, commits y comandos de compilación/pruebas por repositorio</div>
        </div>
      </div>

      <div className="tabs-bar">
        <button className={`tab-chip ${repoTab === "mobile" ? "active" : ""}`} type="button" onClick={() => setRepoTab("mobile")}>📱 vixo-mobile (Flutter + SwiftPM)</button>
        <button className={`tab-chip ${repoTab === "tv" ? "active" : ""}`} type="button" onClick={() => setRepoTab("tv")}>📺 vixo-tv (Monorepo TS + SDK)</button>
        <button className={`tab-chip ${repoTab === "signaling" ? "active" : ""}`} type="button" onClick={() => setRepoTab("signaling")}>📡 vixo-signaling (Node.js/TS)</button>
      </div>

      <div className="bento-card" style={{ marginBottom: 32 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 10, marginBottom: 10 }}>
          <h3 style={{ fontSize: "1.25rem", margin: 0 }}>{repo.name}</h3>
          <div style={{ display: "flex", gap: 8 }}>
            <span className="badge cyan">Carril: {repo.lane}</span>
            <span className="badge lime">Rama: {repo.branch}</span>
          </div>
        </div>
        <p><strong>Stack:</strong> {repo.stack}</p>
        <p><strong>Suite de tests:</strong> <span style={{ color: "var(--lime)", fontWeight: 600 }}>{repo.tests}</span></p>
        <div className="bento-grid" style={{ margin: "14px 0 0" }}>
          <div className="span-6">
            <div className="metric-label">Estructura de archivos</div>
            <CodeBlock code={repo.tree} label="tree" />
          </div>
          <div className="span-6">
            <div className="metric-label">Comandos clave</div>
            <CodeBlock code={repo.commands} label="bash" />
            <div className="metric-label" style={{ marginTop: 14 }}>Últimos commits</div>
            <ul style={{ margin: "6px 0 0", paddingLeft: 18, fontFamily: "var(--font-mono)", fontSize: "0.78rem", color: "var(--text-body)" }}>
              {repo.commits.map((c) => <li key={c} style={{ marginBottom: 4 }}>{c}</li>)}
            </ul>
          </div>
        </div>
      </div>

      <div className="section-title-row">
        <div>
          <h2>🛡️ Seguridad, Privacidad y NFRs</h2>
          <div className="section-sub">Garantías medibles y controles auditados en Gate G2</div>
        </div>
      </div>

      <div className="bento-grid">
        {ARCHITECTURE_DATA.securityControls.map((c) => (
          <div className="bento-card span-6" key={c.title}>
            <h3>🔐 {c.title}</h3>
            <p style={{ margin: 0, fontSize: "0.88rem" }}>{c.desc}</p>
          </div>
        ))}
      </div>

      <div className="table-shell">
        <table>
          <thead><tr><th>ID</th><th>Requisito No Funcional</th><th>Meta</th><th>Evidencia Observada</th></tr></thead>
          <tbody>
            {ARCHITECTURE_DATA.nfrs.map((n) => (
              <tr key={n.id}>
                <td><strong>{n.id}</strong></td>
                <td>{n.name}</td>
                <td><code>{n.target}</code></td>
                <td style={{ color: "var(--lime)", fontWeight: 600 }}>{n.observed}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
