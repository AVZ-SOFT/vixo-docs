import { useEffect, useMemo, useRef, useState } from "react";
import { CONTRACTS_DATA } from "../data/contracts";
import { FEATURES_REGISTRY } from "../data/features";
import { PLATFORM_DATA } from "../data/platform";
import { ROADMAP_DATA } from "../data/roadmap";
import type { PageId } from "../data/types";

interface SearchModalProps {
  open: boolean;
  onClose: () => void;
  onNavigate: (page: PageId) => void;
}

interface SearchEntry {
  page: PageId;
  tag: string;
  title: string;
  sub: string;
}

export function SearchModal({ open, onClose, onNavigate }: SearchModalProps) {
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  const index = useMemo<SearchEntry[]>(() => {
    const list: SearchEntry[] = [
      { page: "home", tag: "Sección", title: "Visión y Resumen Ejecutivo", sub: "KPIs, cómo funciona VIXO e invariantes" },
      { page: "architecture", tag: "Sección", title: "Arquitectura Interactiva", sub: "Diagrama animado LAN, repositorios, seguridad y NFRs" },
      { page: "functional", tag: "Sección", title: "Funcional & Laboratorio de Pose", sub: "Máquina de 8 estados y simulador de 13 articulaciones" },
      { page: "contracts", tag: "Sección", title: "Contratos y APIs (OP-1..9)", sub: "Handshake, Directo LAN, Sensor Nativo y @vixo/sdk" },
      { page: "features", tag: "Sección", title: "Diario de Features", sub: "Fichas por ticket (VIXO-001), Gates, T1–T11 y bitácora" },
      { page: "roadmap", tag: "Sección", title: "Roadmap, ADRs y Glosario", sub: "MVP 2, WebRTC v2.0, equipo y PERT" }
    ];
    CONTRACTS_DATA.forEach((op) =>
      list.push({ page: "contracts", tag: op.id, title: `${op.id} · ${op.method} ${op.path}`, sub: op.summary })
    );
    FEATURES_REGISTRY.forEach((f) => {
      list.push({ page: "features", tag: f.id, title: f.title, sub: f.summary });
      f.tasks.forEach((t) => list.push({ page: "features", tag: `${f.id} ${t.id}`, title: `${t.id} (${t.repo})`, sub: t.title }));
    });
    ROADMAP_DATA.forEach((r) =>
      r.items.forEach((i) => list.push({ page: "roadmap", tag: r.badge, title: i.title, sub: i.desc }))
    );
    PLATFORM_DATA.glossary.forEach((g) =>
      list.push({ page: "roadmap", tag: "Glosario", title: g.term, sub: g.def })
    );
    return list;
  }, []);

  useEffect(() => {
    if (open) {
      setQuery("");
      setTimeout(() => inputRef.current?.focus(), 20);
    }
  }, [open]);

  if (!open) return null;

  const q = query.trim().toLowerCase();
  const matches = q
    ? index.filter((x) => x.title.toLowerCase().includes(q) || x.sub.toLowerCase().includes(q) || x.tag.toLowerCase().includes(q)).slice(0, 14)
    : index.slice(0, 9);

  return (
    <div className="modal-bg" role="dialog" aria-modal="true" aria-label="Buscador global" onClick={onClose}>
      <div className="cmd-modal" onClick={(e) => e.stopPropagation()}>
        <div className="cmd-input-row">
          <span>🔍</span>
          <input
            ref={inputRef}
            className="cmd-input"
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Buscar features, OP-1..9, Apple Vision, T10, WebRTC, ADRs..."
          />
          <span className="kbd">ESC</span>
        </div>
        <div className="cmd-results">
          {matches.length === 0 ? (
            <div style={{ padding: 18, textAlign: "center", color: "var(--text-muted)" }}>
              Sin resultados para &ldquo;{query}&rdquo;
            </div>
          ) : (
            matches.map((m, idx) => (
              <button
                key={`${m.tag}-${idx}`}
                className="cmd-item"
                type="button"
                onClick={() => {
                  onClose();
                  onNavigate(m.page);
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 8, fontWeight: 600, fontSize: "0.9rem" }}>
                  <span className="badge cyan" style={{ padding: "2px 7px", fontSize: "0.68rem" }}>{m.tag}</span>
                  <span>{m.title}</span>
                </div>
                <div style={{ fontSize: "0.79rem", color: "var(--text-body)" }}>{m.sub}</div>
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
