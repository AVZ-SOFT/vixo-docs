import { useEffect, useState } from "react";
import { SearchModal } from "./components/SearchModal";
import { PLATFORM_DATA } from "./data/platform";
import type { PageId } from "./data/types";
import { ArchitecturePage } from "./pages/ArchitecturePage";
import { ContractsPage } from "./pages/ContractsPage";
import { FeaturesPage } from "./pages/FeaturesPage";
import { FunctionalPage } from "./pages/FunctionalPage";
import { HomePage } from "./pages/HomePage";
import { RoadmapPage } from "./pages/RoadmapPage";

const NAV_ITEMS: { id: PageId; label: string }[] = [
  { id: "home", label: "Visión" },
  { id: "architecture", label: "Arquitectura" },
  { id: "functional", label: "Funcional & Lab" },
  { id: "contracts", label: "APIs & SDK" },
  { id: "features", label: "Diario de Features" },
  { id: "roadmap", label: "Roadmap & ADRs" }
];

function getInitialPage(): PageId {
  const hash = window.location.hash.replace("#", "") as PageId;
  return NAV_ITEMS.some((n) => n.id === hash) ? hash : "home";
}

export function App() {
  const [page, setPage] = useState<PageId>(getInitialPage);
  const [theme, setTheme] = useState<"dark" | "light">(() => (localStorage.getItem("vixo-docs-theme") === "light" ? "light" : "dark"));
  const [searchOpen, setSearchOpen] = useState(false);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("vixo-docs-theme", theme);
  }, [theme]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      } else if (e.key === "Escape") {
        setSearchOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const navigate = (next: PageId) => {
    setPage(next);
    window.location.hash = next;
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      <div className="nav-wrap">
        <header className="floating-nav">
          <button className="brand-btn" type="button" onClick={() => navigate("home")}>
            <div className="brand-mark">VX</div>
            <div>
              <div className="brand-name">{PLATFORM_DATA.name}</div>
              <div className="brand-meta">{PLATFORM_DATA.org} · Living Docs (React)</div>
            </div>
          </button>

          <nav className="nav-pills" aria-label="Navegación principal">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                className={`nav-pill ${page === item.id ? "active" : ""}`}
                type="button"
                onClick={() => navigate(item.id)}
              >
                {item.label}
              </button>
            ))}
          </nav>

          <div className="nav-actions">
            <button className="pill-action" type="button" onClick={() => setSearchOpen(true)}>
              🔍 <span>Buscar</span> <span className="kbd">Ctrl K</span>
            </button>
            <button
              className="pill-action"
              type="button"
              title="Cambiar tema"
              onClick={() => setTheme((t) => (t === "dark" ? "light" : "dark"))}
            >
              {theme === "dark" ? "☀️" : "🌙"}
            </button>
          </div>
        </header>
      </div>

      <main className="stage">
        {page === "home" && <HomePage onNavigate={navigate} />}
        {page === "architecture" && <ArchitecturePage />}
        {page === "functional" && <FunctionalPage />}
        {page === "contracts" && <ContractsPage />}
        {page === "features" && <FeaturesPage />}
        {page === "roadmap" && <RoadmapPage />}
      </main>

      <footer className="site-footer">
        <div>
          <strong style={{ color: "var(--text-main)" }}>{PLATFORM_DATA.name} · {PLATFORM_DATA.org}</strong> — Repositorio React + TypeScript (<code>AVZ-SOFT/vixo-docs</code>)
        </div>
        <div>Actualizado: {PLATFORM_DATA.lastUpdated} · {PLATFORM_DATA.version}</div>
      </footer>

      <SearchModal open={searchOpen} onClose={() => setSearchOpen(false)} onNavigate={navigate} />
    </>
  );
}
