# Phase 2 Plan: Volumetric Silk-Gold WebGL Shader, Mega-Navbar & Hero Stage

## Objective
Overhaul the procedural WebGL shader atmosphere to render dark volumetric silk folds with champagne-gold caustics, rebuild the sticky Navbar around `<LogoMark showWordmark />`, and calibrate the `100svh` Hero stage to the strict `h1` / `p` / `button` typography system.

## Files to Modify
1. **`src/components/webgl/shaders/wave.frag.ts` & `src/components/webgl/GlslShaderCanvas.tsx`**
   - Update color uniforms:
     - `u_color_base`: `vec3(0.020, 0.020, 0.024)` (`#050506`)
     - `u_color_fold`: `vec3(0.055, 0.047, 0.039)` (`#0E0C0A`)
     - `u_color_primary`: `vec3(0.898, 0.765, 0.612)` (`#E5C39C`)
     - `u_color_accent`: `vec3(0.722, 0.537, 0.353)` (`#B8895A`)
     - `u_color_starlight`: `vec3(1.000, 0.973, 0.933)` (`#FFF8EE`)
   - Sculpt silk-fold directional fBm ridges with subtle champagne-gold caustic filaments and cursor-reactive specular glints while maintaining high contrast (`#050506` vignette) behind Hero typography.
   - Retain `0.05` pointer `lerp`, cached uniform locations, `prefers-reduced-motion` static pass, and full WebGL resource disposal.
2. **`src/components/sections/Navbar.tsx`**
   - Render `<LogoMark showWordmark />` on left (`Λ U R E X O N` + `BUILD · INNOVATE · GROW`).
   - Apply `#050506/85` `backdrop-blur-xl` sticky surface with `border-[rgba(229,195,156,0.14)]` hairlines.
   - Mega-dropdown panels styled in `#0E0C0A` / `#14110E` with `#E5C39C` index numerals and hover accents; staggered GSAP mobile drawer updated to Obsidian & Champagne Gold.
3. **`src/components/sections/Hero.tsx`**
   - `100svh` stage displaying `<UnicornScene />` volumetric silk-gold canvas + `#050506` vignette.
   - Masked `<h1>` line reveals using strict global `h1` rules (`clamp(44px, 4.5vw, 56px)`, `800`, `-1.8px` tracking), ensuring mobile line breaks prevent horizontal overflow at `44px`.
   - 5 interactive capability pills and dual CTAs (`BOOK A SYSTEM AUDIT` + `EXPLORE ARCHITECTURE`) styled with `rgba(229, 195, 156, 0.14)` hairlines and `#E5C39C` / `#FFF8EE` accents.

## Verification Gate
- `npm run typecheck` (`0` errors) and `npm run build` clean.
- Responsive width check ensuring `h1` at `44px` (`-1.8px` tracking) fits inside `375px` mobile viewports with zero horizontal overflow.
