# Phase 4 Plan: Live Multi-Hub Footer, Diagnostic Drawer & Final QA

## Objective
Complete the Obsidian & Champagne Gold overhaul across the multi-timezone Footer and 3-Step Diagnostic Drawer, then execute a thorough codebase audit and production verification.

## Files to Modify
1. **`src/components/sections/Footer.tsx`**
   - Mount `<LogoMark showWordmark />` (`Λ U R E X O N // BUILD · INNOVATE · GROW`).
   - Style live `Intl.DateTimeFormat` hub clocks (`Vadodara`, `Dubai`, `London`, `New York`) in `#0E0C0A` hairline cells with `#F5F2ED` tabular clock numerals, `#E5C39C` status tags, and `#9E9890`/`#635E58` coordinates.
2. **`src/components/sections/DiagnosticDrawer.tsx`**
   - Overhaul progress bar (`#E5C39C`), selectable bottleneck/channel/ERP option cards (`#14110E` active border `rgba(229, 195, 156, 0.45)`), form inputs (`#050506` background, `#E5C39C` focus border), and recommendation confirmation card.
3. **`src/App.tsx` & `PRD.md` / `progress.txt`**
   - Update root background (`#050506`), text color (`#F5F2ED`), and phase tracking logs.

## Verification Gate
- `npm run typecheck` (`tsc --noEmit`) -> `0` errors.
- `npm run build` (`tsc -b && vite build`) -> clean bundle.
- Grep verification confirming zero legacy `#070B12`, `#0D131F`, `#121A2A`, `#2DD4BF`, `#14B8A6`, or `MonogramAx` references remain anywhere in `src/` or `index.html`.
- Live dev server verification at `http://localhost:5173/` (`HTTP 200`).
