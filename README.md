# Aurexon Technologies — Revenue & Operations Engineering

Production web platform for **Aurexon Technologies**, engineered with React 18, strict TypeScript, Vite, Tailwind CSS, GSAP + ScrollTrigger, raw GLSL WebGL shaders, and typed headless CMS collections.

## Architecture Overview

- **Acquire → Convert → Operate:** Unifies B2B LinkedIn & Meta paid media, sub-second custom web engineering, and automated ERP back-office systems.
- **Motion Engine:** Centralized GSAP + ScrollTrigger (`src/lib/gsap.ts`) synced with `document.fonts.ready` and deterministic `gsap.context()` cleanup (`src/hooks/useGsapContext.ts`).
- **WebGL Pipeline:** Custom 4-octave fBm caustic shader (`src/components/webgl/GlslShaderCanvas.tsx`) with `0.05` lerp cursor reactivity, `prefers-reduced-motion` static fallback, and optional `UnicornScene` adapter.
- **Headless CMS Layer:** Typed JSON collections under `src/cms/collections/` queried via `src/cms/repository.ts`.
- **Interactive Drawers:** Slide-over `ContentReaderDrawer` (Blueprints & Insights) and 3-step `DiagnosticDrawer` wired to `src/lib/leadService.ts`.

## Local Development npm

```bash
npm install
npm run dev
```

Preview URL: `http://localhost:5173/`

## Verification & Production Build

```bash
npm run typecheck
npm run build
npm run preview
```

## Environment Variables Used

Copy `.env.example` to `.env` and configure optionally:

- `VITE_LEAD_WEBHOOK_URL` — Async POST endpoint for diagnostic submissions (falls back locally if unset).
- `VITE_UNICORN_PROJECT_ID` — Optional Unicorn Studio scene ID (falls back to `GlslShaderCanvas` if unset).
