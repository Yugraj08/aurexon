# PRD.md — Aurexon Technologies Web Platform

## Phase 1: Foundation, Tokens & Headless CMS Layer (COMPLETED)
- [x] 1.1 Migrate workspace to React 18 + TypeScript (strict) + Vite + Tailwind CSS + GSAP.
- [x] 1.2 Define fluid `rem` spacing rhythm (`--space-3xs` to `--space-4xl`), `clamp()` typography, and `1px` hairline grid utilities in `src/index.css`.
- [x] 1.3 Build `MonogramAx` geometric SVG identity, `HairlineGrid`, `Button`, `Badge`, `MetricCounter`, `SpotlightCard`, and `JsonLdSchema` (`Organization` + `FAQPage`).
- [x] 1.4 Implement typed SVG diagram registry (`BlueprintDiagram.tsx`) and `leadService.ts` async capture adapter.
- [x] 1.5 Populate typed headless CMS collections (`navigation.json`, `services.json`, `caseStudies.json`, `process.json`, `faqs.json`, `insights.json`, `offices.json`, `metrics.json`) and `repository.ts`.

## Phase 2: WebGL Shader Engine, Mega-Navbar & Hero Stage (COMPLETED)
- [x] 2.1 Implement raw GLSL vertex/fragment shaders (`wave.vert.ts`, `wave.frag.ts`), `webglUtils.ts`, `GlslShaderCanvas.tsx` (cursor `lerp`, reduced-motion fallback, resource disposal), and `UnicornScene.tsx`.
- [x] 2.2 Build Dual-Mode Architectural `Navbar.tsx` with indexed mega-dropdowns and staggered GSAP mobile menu.
- [x] 2.3 Build 100svh `Hero.tsx` with masked line reveals, 5 interactive capability pills, and dual CTAs.

## Phase 3: GSAP + ScrollTrigger Storytelling & Interactive Sections (COMPLETED)
- [x] 3.1 Build `WhyAurexon.tsx` split narrative + 2x2 hairline KPI count-up grid.
- [x] 3.2 Build `CapabilityMatrix.tsx` with 6 spotlight action-verb modules (`ACQUIRE` -> `SCALE`).
- [x] 3.3 Build `CaseBlueprints.tsx` pinned horizontal scroll track with pointer-drag inertia + `BlueprintDiagram`.
- [x] 3.4 Build `ExecutionTimeline.tsx` (6-stage scrub-linked vertical spine), `DifferentiatorStrip.tsx`, and `CommitmentBanner.tsx`.
- [x] 3.5 Build `FaqAccordion.tsx` (with `ScrollTrigger.refresh()`), `InsightsSection.tsx`, and `ContentReaderDrawer.tsx`.

## Phase 4: Multi-Timezone Footer, Diagnostic Drawer & Production QA (COMPLETED)
- [x] 4.1 Build `Footer.tsx` with real-time `Intl.DateTimeFormat` clocks (`Vadodara`, `Dubai`, `London`, `New York`).
- [x] 4.2 Build 3-step `DiagnosticDrawer.tsx` wired to `leadService.ts` (`VITE_LEAD_WEBHOOK_URL` + local fallback).
- [x] 4.3 Run full TypeScript, bundle, responsive, and CodeRabbit QA audit.
