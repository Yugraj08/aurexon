# Phase 3 Plan: Editorial Sections, Blueprint Diagrams & Slide-Over Reader

## Objective
Harmonize every GSAP + ScrollTrigger storytelling section, the typed SVG diagram registry, and the slide-over Content Reader Drawer with the Obsidian & Champagne Gold palette and strict `h2` / `p` / `button` typography contract.

## Files to Modify
1. **`src/components/diagrams/BlueprintDiagram.tsx`**
   - Update SVG background grid (`rgba(229, 195, 156, 0.04)`), node fills (`#0E0C0A` / `#14110E`), highlighted node strokes (`rgba(229, 195, 156, 0.55)`), dashed telemetry lines (`#E5C39C`), and node labels (`#F5F2ED` / `#E5C39C` / `#9E9890`).
2. **`src/components/sections/WhyAurexon.tsx`**
   - Sticky left narrative + `2×2` hairline KPI grid using `#0E0C0A`/`#14110E` surfaces, `rgba(229, 195, 156, 0.14)` borders, and `#E5C39C` count-up figures.
3. **`src/components/sections/CapabilityMatrix.tsx`**
   - 6 spotlight cards (`ACQUIRE` → `SCALE`) with `#E5C39C` action tags, `#9E9890` warm stone body copy (`15px`), and champagne-gold hover rings.
4. **`src/components/sections/CaseBlueprints.tsx`**
   - Pinned horizontal scroll track (`gsap.matchMedia()`, pointer-drag inertia, exact container inner-width math) styled in `#0E0C0A` cards with `#E5C39C` headline metrics and bronze/gold borders.
5. **`src/components/sections/ExecutionTimeline.tsx`**
   - Scrubbed vertical spine gradient (`#B8895A` → `#E5C39C` → `#FFF8EE`) with soft gold shadow glow (`rgba(229, 195, 156, 0.45)`) illuminating stages `01`–`06`.
6. **`src/components/sections/DifferentiatorStrip.tsx` & `CommitmentBanner.tsx`**
   - 3 editorial pillars and full-width conversion banner featuring a scrubbed radial champagne-gold glow (`rgba(229, 195, 156, 0.18)`).
7. **`src/components/sections/FaqAccordion.tsx`, `InsightsSection.tsx` & `ContentReaderDrawer.tsx`**
   - Category pills, GSAP smooth height accordions (`ScrollTrigger.refresh()` on complete), editorial insight cards, and slide-over Content Reader styled in `#0E0C0A` / `#14110E` with `#E5C39C` highlights.

## Verification Gate
- `npm run typecheck` and `npm run build` pass with `0` errors.
- Confirm `h2` (`clamp(28px, 2.8vw, 32px)`), `p` (`15px`), and `button` (`13px`) styles are preserved without conflicting utility font-size overrides on section headings or paragraphs.
