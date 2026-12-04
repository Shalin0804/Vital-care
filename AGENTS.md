# VitalCare Homeopathy Clinic — Website & Dashboard Prototype

Project root: `D:\CF\Codes\Client code\Vital care`
When calling the claude-code MCP tool, always pass absolute paths under this project root — the tool's working directory is Antigravity's install folder, not this project.

## Scope
Frontend-only, high-fidelity redesign of https://vitalcarehomeopathy.my.canva.site/ for VitalCare Homeopathy Clinic (Dr. Jay Sarvaiya, BHMS, Rajkot & Paddhari).
No backend, API, real auth or real WhatsApp integration. Every interaction uses local state and mock data.

## Content rules (important)
- **Verified clinic facts live only in `src/data/clinic.ts`** (doctor, qualification, OPD addresses/timings, phone, WhatsApp, email, socials, "why choose" points, published success stories, video testimonial posters). They were copied from the existing Canva site.
- Never invent clinic claims: no years of experience, patient counts, ratings, certifications, fees or outcome statistics on public pages.
- Treatment categories and condition lists in `src/data/mock.ts` mirror the clinic's "We treat…" section.
- Everything else in `src/data/mock.ts` (patients, appointments, prescriptions, metrics, blog posts, written testimonials) is fictional demo data and must stay labelled as demo in the UI.
- Clinic images are in `public/clinic/` (logo, doctor photo, remedies photo, case photos, video posters).

## Stack
React 19 + Vite + TypeScript, Tailwind CSS v4 (`@tailwindcss/vite`, tokens in `src/index.css` `@theme`), Framer Motion, Recharts, Lucide React, React Router.

## Commands
- `npm run dev` — dev server (http://localhost:5173)
- `npm run build` — type-check + production build

## Layout
- `src/components/ui.tsx` — design-system atoms (Button, Reveal, Counter, Tabs, Modal, Toggle, Badge, Toast…)
- `src/components/charts.tsx` — Recharts wrappers (AreaChart, BarChart, Donut, Sparkline)
- `src/components/BookingFlow.tsx`, `WhatsAppPreview.tsx`, `TreatmentIcon.tsx` — shared by site, portal and admin
- `src/layouts/SiteLayout.tsx` (public nav/footer/quick contact), `DashboardShell.tsx` (portal + admin shell)
- `src/pages/site|portal|admin` — screens; routes in `src/App.tsx`

## Design rules
Palette: Sage #718B73, Forest #254C3A, Ivory #FAF9F4, Beige #E8E1D3, White, Charcoal #252B27, plus logo accents Leaf #95A800 and Brand #3E6913 (use sparingly). Headings Playfair Display (`font-serif`), body DM Sans. Avoid repetitive card grids; keep animations subtle. Lucide has no brand icons — don't import Instagram/Facebook etc.
