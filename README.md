# VIXO Docs — Portal de Documentación Viva (React + TypeScript + Vite)

Repositorio oficial de documentación interactiva de **VIXO Platform** (`AVZ-SOFT`).
Construido con **React 19 + TypeScript + Vite**, con tipado estricto para documentar cada nuevo desarrollo, contrato técnico, arquitectura, decisión (ADR) y roadmap del ecosistema (`vixo-mobile`, `vixo-tv` y `vixo-signaling`).

---

## Ejecutar en Local

```bash
npm install
npm run dev
```

Build de producción y verificación de tipos:

```bash
npm run typecheck
npm run build
npm run preview
```

---

## Estructura del Repositorio

```text
vixo-docs/
├── index.html
├── package.json
├── vite.config.ts
├── public/favicon.svg
├── .github/workflows/deploy-pages.yml   # Build & deploy automático a GitHub Pages
└── src/
    ├── App.tsx                          # Barra flotante, tema claro/oscuro y buscador Ctrl+K
    ├── styles/                          # tokens.css, layout.css, components.css
    ├── components/                      # CodeBlock.tsx, SearchModal.tsx
    ├── pages/                           # Home, Architecture, Functional, Contracts, Features, Roadmap
    └── data/
        ├── types.ts                     # Tipos estrictos TypeScript
        ├── platform.ts                  # KPIs, invariantes, ADRs, equipo, PERT y glosario
        ├── architecture.ts              # Diagrama interactivo, repos, seguridad y NFRs
        ├── contracts.ts                 # Operaciones OP-1 a OP-9
        ├── roadmap.ts                   # Hoja de ruta MVP 1, MVP 2 y v2.0
        └── features/
            ├── index.ts                 # Registro central de features
            ├── VIXO-001.ts              # Ficha completa del desarrollo VIXO-001
            └── _TEMPLATE.ts             # Plantilla tipada para VIXO-002+
```

---

## Cómo Documentar una Nueva Feature (ej. `VIXO-002`)

1. Copia `src/data/features/_TEMPLATE.ts` a `src/data/features/VIXO-002.ts`.
2. Completa el objeto tipado `FeatureDoc` (Gates, tareas `T#`, criterios `AC-#` y bitácora).
3. Impórtalo y agrégalo al arreglo en `src/data/features/index.ts`.
4. Ejecuta `npm run build` para validar tipos y haz push a `main` (GitHub Actions publicará la nueva versión en GitHub Pages).

---

## Publicar en GitHub (`AVZ-SOFT/vixo-docs`)

```bash
gh repo create AVZ-SOFT/vixo-docs --private --source=. --remote=origin --push
```
