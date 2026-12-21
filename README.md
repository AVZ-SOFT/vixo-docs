# VIXO Docs — Portal de Documentación Viva de la Plataforma VIXO

Repositorio oficial de documentación interactiva de **VIXO Platform** (`AVZ-SOFT`).
Construido con **HTML5 + CSS3 + JavaScript modular** (cero dependencias externas, cero paso de compilación), diseñado para evolucionar junto con cada ticket y feature del ecosistema (`vixo-mobile`, `vixo-tv` y `vixo-signaling`).

---

## Estructura del Repositorio

```text
vixo-docs/
├── index.html                           # Portal principal
├── assets/favicon.svg                   # Ícono SVG VIXO
├── css/
│   ├── tokens.css                       # Paleta VIXO (Dark & Light) y tipografía
│   ├── layout.css                       # Barra flotante, Bento Grids y layout editorial
│   └── components.css                   # Simuladores, diagramas, tarjetas y modales
├── data/
│   ├── platform.js                      # Visión, KPIs, invariantes, ADRs, equipo y glosario
│   ├── architecture.js                  # Componentes, repositorios, seguridad y NFRs
│   ├── contracts.js                     # Contratos técnicos OP-1 a OP-9
│   ├── roadmap.js                       # Hoja de ruta (MVP 1, MVP 2, v2.0)
│   └── features/
│       ├── VIXO-001.js                  # Documentación completa del desarrollo VIXO-001
│       └── _TEMPLATE.js                 # Plantilla base para nuevos desarrollos (VIXO-002+)
├── js/
│   ├── app.js                           # Router, buscador Ctrl+K y gestor de tema
│   ├── render-home.js                   # Vista principal (Bento Hub)
│   ├── render-architecture.js           # Arquitectura interactiva, repos y seguridad
│   ├── render-functional.js             # Máquina de 8 estados y simulador de pose 13 pts
│   ├── render-contracts.js              # Explorador de contratos OP-1..OP-9
│   ├── render-features.js               # Diario de Features por ticket (VIXO-001, etc.)
│   └── render-roadmap.js                # Roadmap, ADRs, equipo, PERT y glosario
└── .github/workflows/deploy-pages.yml   # Publicación automática en GitHub Pages
```

---

## Ejecutar en Local

Puedes abrir `index.html` directamente en tu navegador o levantarlo con un servidor estático:

```bash
python3 -m http.server 8095
# Abrir http://localhost:8095
```

---

## Cómo Documentar una Nueva Feature o Ticket

Cada vez que se complete o avance un desarrollo (por ejemplo `VIXO-002`):

1. Copia `data/features/_TEMPLATE.js` a `data/features/VIXO-002.js`.
2. Completa el objeto de la feature (resumen, estado de Gates, tareas `T#`, criterios `AC-#`, commits y bitácora).
3. Registra el archivo en `index.html` justo debajo de `VIXO-001.js`:
   ```html
   <script src="data/features/VIXO-002.js"></script>
   ```
4. Si la feature agrega endpoints, componentes o cambios de roadmap, actualiza `data/contracts.js`, `data/architecture.js` o `data/roadmap.js`.
5. Haz commit y push a `main` — el workflow de GitHub Actions publicará la actualización automáticamente en GitHub Pages.

---

## Publicar en GitHub (`AVZ-SOFT/vixo-docs`)

```bash
gh repo create AVZ-SOFT/vixo-docs --private --source=. --remote=origin --push
```

Luego habilita **Settings → Pages → Build and deployment → Source: GitHub Actions** en el repositorio.
