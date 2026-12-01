# ROADMAP — v2.0 Obsidian & Champagne Gold Overhaul

## Milestone Overview
Visual and structural overhaul transitioning the Aurexon Technologies platform from the initial teal/slate aesthetic to the official **Obsidian & Champagne Gold** architectural identity (`Λ U R E X O N // BUILD · INNOVATE · GROW`).

---

### Phase 0: Plan-First Architecture & GSD Planning Gate *(CURRENT)*
- Update `.planning/PROJECT.md`, `.planning/ROADMAP.md`, `.planning/STATE.md`, and phase specs `.planning/phases/01..04`.
- Present the updated **Phase 0 Implementation Plan** for explicit user confirmation.
- **Gate:** Zero application code modified until user confirms.

### Phase 1: Brand Identity, Obsidian-Gold Tokens & Strict Typography
- Implement exact CSS custom properties (`#050506`, `#0E0C0A`, `#14110E`, `#E5C39C`, `#B8895A`, `#FFF8EE`, `#F5F2ED`, `#9E9890`, `#635E58`) and strict `h1`, `h2`, `p`, `button` typography rules in `src/index.css`.
- Update `tailwind.config.ts` and `index.html` (`theme-color: #050506`, official wordmark metadata, `public/favicon.svg` matching the new orbital `A` + starlight logo).
- Build `src/components/ui/LogoMark.tsx` (orbital `A` + 4-point starlight flare + `Λ U R E X O N` with 3-bar gold `E` + `BUILD · INNOVATE · GROW`), deprecating `MonogramAx.tsx`.
- Overhaul `Button.tsx`, `Badge.tsx`, `HairlineGrid.tsx`, `SpotlightCard.tsx`, and `MetricCounter.tsx` to Champagne Gold hairline & warm-charcoal elevation tokens.

### Phase 2: Volumetric Silk-Gold WebGL Shader, Mega-Navbar & Hero Stage
- Overhaul `src/components/webgl/shaders/wave.frag.ts` and `GlslShaderCanvas.tsx` to render deep obsidian silk folds (`#050506` / `#0E0C0A`) with brushed champagne-gold caustic ribbons (`#E5C39C` / `#B8895A`) and specular starlight glints (`#FFF8EE`).
- Redesign `Navbar.tsx` using `<LogoMark showWordmark />`, champagne-gold hairline dividers, indexed mega-dropdowns, and staggered GSAP mobile drawer.
- Redesign `Hero.tsx` with masked `h1` reveals (`clamp(44px, 4.5vw, 56px)`, `-1.8px` tracking), subtle warm-stone subcopy, 5 capability pills, champagne-gold dual CTAs, and 3-pillar pipeline telemetry strip.

### Phase 3: Editorial Sections, Blueprint Diagrams & Slide-Over Reader
- Overhaul `WhyAurexon.tsx`, `CapabilityMatrix.tsx`, `CaseBlueprints.tsx`, `ExecutionTimeline.tsx`, `DifferentiatorStrip.tsx`, `CommitmentBanner.tsx`, `FaqAccordion.tsx`, `InsightsSection.tsx`, `ContentReaderDrawer.tsx`, and `BlueprintDiagram.tsx` to Obsidian & Champagne Gold tokens and exact `h2` / `p` / `button` typography specs.
- Preserve all GSAP `ScrollTrigger` pins, `document.fonts.ready` sync, FAQ `ScrollTrigger.refresh()`, and `overflow-x: clip` sticky behavior.

### Phase 4: Live Multi-Hub Footer, Diagnostic Drawer & Final QA
- Overhaul `Footer.tsx` (`LogoMark`, `Λ U R E X O N`, live `Intl.DateTimeFormat` hub clocks in warm pearl & champagne gold) and `DiagnosticDrawer.tsx` (3-step audit form & recommendation engine styled in Obsidian Charcoal + Burnished Bronze/Gold).
- Run `npm run typecheck`, `npm run build`, grep static audit (verifying zero leftover `#2DD4BF` / `#070B12` / `MonogramAx` teal-slate references), and verify `http://localhost:5173/`.
