# Vital Care — Homeopathy Clinic UI Prototype

Project root: `D:\CF\Codes\Client code\Vital care`
When calling the claude-code MCP tool, always pass absolute paths under this project root — the tool's working directory is Antigravity's install folder, not this project.

## Scope
Frontend-only, high-fidelity prototype. No backend, API, real auth or real WhatsApp integration. All data is mock (`src/data/mock.ts`).

## Stack
React 19 + Vite + TypeScript, Tailwind CSS v4 (`@tailwindcss/vite`, tokens in `src/index.css` `@theme`), Framer Motion, Lucide React, React Router.

## Commands
- `npm run dev` — dev server (http://localhost:5173)
- `npm run build` — type-check + production build

## Layout
- `src/components/ui.tsx` — design-system atoms (Button, Reveal, Counter, Tabs, Modal, Toggle, Badge, Toast…)
- `src/components/charts.tsx` — pure-SVG charts (no chart lib)
- `src/components/BookingFlow.tsx`, `WhatsAppPreview.tsx` — shared by site + portal
- `src/layouts/SiteLayout.tsx` (public nav/footer), `DashboardShell.tsx` (portal + admin shell)
- `src/pages/site|portal|admin` — screens; routes in `src/App.tsx`

## Design rules
Palette: Sage #718B73, Forest #254C3A, Ivory #FAF9F4, Beige #E8E1D3, White, Charcoal #252B27. Headings Playfair Display (`font-serif`), body DM Sans. Avoid repetitive card grids; keep animations subtle. Lucide has no brand icons — don't import Instagram/Facebook etc.
