# Phase 1 Plan: Brand Identity, Obsidian-Gold Tokens & Strict Typography

## Objective
Establish the complete **Obsidian & Champagne Gold** visual foundation, strict global typography contract, and official **`Λ U R E X O N`** SVG brand lockup across CSS, Tailwind, HTML metadata, and core UI primitives.

## Files to Create / Modify
1. **`src/index.css`**
   - Replace teal/slate variables with `--color-canvas-base: #050506`, `--color-surface-fold: #0E0C0A`, `--color-surface-elevated: #14110E`, `--color-gold-primary: #E5C39C`, `--color-gold-bronze: #B8895A`, `--color-starlight: #FFF8EE`, `--color-text-primary: #F5F2ED`, `--color-text-secondary: #9E9890`, `--color-text-muted: #635E58`, `--border-hairline: rgba(229, 195, 156, 0.14)`, `--border-hairline-active: rgba(229, 195, 156, 0.45)`.
   - Implement exact base rules for `h1`, `h2`, `p`, and `button` matching the typography specification.
   - Update `.spotlight-surface` hover border & radial gradient to champagne-gold glow (`rgba(229, 195, 156, 0.12)`).
2. **`tailwind.config.ts`**
   - Update `canvas`, `gold`, `ink`, and `borderColor` theme extensions to match Obsidian & Champagne Gold tokens.
3. **`public/favicon.svg` & `index.html`**
   - Update favicon to render the crossbar-free `A` + orbital swoosh + 4-point starlight flare in `#B8895A` → `#E5C39C` → `#FFF8EE` over `#050506`.
   - Update `<meta name="theme-color" content="#050506" />` and `<body class="bg-[#050506] text-[#F5F2ED] ...">`.
4. **`src/components/ui/LogoMark.tsx`** *(New — replaces `MonogramAx.tsx`)*
   - Renders the crisp SVG orbital `A` + 4-point starlight emblem using unique `useId()` linear gradients (`#B8895A` → `#E5C39C` → `#FFF8EE`).
   - Supports optional `showWordmark` prop rendering `Λ U R E X O N` (with custom SVG/CSS 3-bar horizontal champagne-gold `E`) and `BUILD  ·  INNOVATE  ·  GROW` sub-tagline.
   - Remove obsolete `src/components/ui/MonogramAx.tsx` after migrating references.
5. **`src/components/ui/Button.tsx`, `Badge.tsx`, `HairlineGrid.tsx`, `SpotlightCard.tsx`, `MetricCounter.tsx`**
   - Transition primary CTA styling to Champagne Gold (`#E5C39C` fill with `#050506` ink, hover `#FFF8EE` specular border/glow) and outline/mono variants to `#14110E` with `rgba(229, 195, 156, 0.14)` hairline borders.
   - Ensure `Button.tsx` respects the base `button` typography rule (`Inter`, `13px`, `600`, `0.3px` tracking).

## Verification Gate
- `npm run typecheck` (`tsc --noEmit`) passes with `0` errors.
- `npm run build` passes cleanly.
- Visual CSS rule audit confirms exact `h1`, `h2`, `p`, `button` declarations and zero teal hex codes in `src/index.css` & `src/components/ui/`.
