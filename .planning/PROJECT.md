# Aurexon Technologies — Production Web Platform (v2.0 Obsidian & Champagne Gold Edition)

## Brand Identity & Visual Direction
- **Organization:** AUREXON TECHNOLOGIES (*Revenue & Operations Engineering*)
- **Wordmark:** `Λ U R E X O N` (`#F5F2ED` warm pearl, stylized 3-bar metallic Champagne Gold `E`)
- **Sub-Tagline:** `BUILD  ·  INNOVATE  ·  GROW`
- **Custom Logo Mark (`LogoMark.tsx`):** Geometric crossbar-free `A` pierced by a sweeping curved orbital swoosh terminating in a 4-point starlight flare (`#B8895A` → `#E5C39C` → `#FFF8EE`).
- **Core Revenue Pipeline:**
  1. **Acquire:** B2B LinkedIn Demand Gen, Instagram & Meta Paid Media (CAPI).
  2. **Convert:** Custom React + TypeScript + WebGL web engineering, interactive portals, Technical SEO/AEO.
  3. **Operate:** Custom ERP setup & management, idempotent CRM-to-ERP webhooks, automated workflows.

## Design Tokens (Obsidian & Champagne Gold)
- `--color-canvas-base`: `#050506` (Deep Obsidian Void)
- `--color-surface-fold`: `#0E0C0A` (Dark Volumetric Silk Fold)
- `--color-surface-elevated`: `#14110E` (Subtle Warm Charcoal)
- `--color-gold-primary`: `#E5C39C` (Champagne Gold)
- `--color-gold-bronze`: `#B8895A` (Burnished Bronze)
- `--color-starlight`: `#FFF8EE` (Specular Glint)
- `--color-text-primary`: `#F5F2ED` (Warm Pearl)
- `--color-text-secondary`: `#9E9890` (Muted Warm Stone)
- `--color-text-muted`: `#635E58` (Subtle Taupe)
- `--border-hairline`: `rgba(229, 195, 156, 0.14)`
- `--border-hairline-active`: `rgba(229, 195, 156, 0.45)`

## Typography Contract
- `h1`: `Plus Jakarta Sans`, `clamp(44px, 4.5vw, 56px)`, `800`, `line-height: 1.05`, `letter-spacing: -1.8px`
- `h2`: `Plus Jakarta Sans`, `clamp(28px, 2.8vw, 32px)`, `700`, `line-height: 1.2`, `letter-spacing: -0.5px`
- `p`: `Inter`, `15px`, `400`, `line-height: 1.6`
- `button`: `Inter`, `13px`, `600`, `letter-spacing: 0.3px`
- Telemetry / Clocks / Indices: `JetBrains Mono`

## Stack & Motion Architecture
- **Core:** React 18 + Strict TypeScript (`noImplicitAny`, `strictNullChecks`) + Vite + Tailwind CSS
- **Motion:** GSAP + ScrollTrigger (`document.fonts.ready` sync, `gsap.context()` deterministic `.revert()`, FAQ `ScrollTrigger.refresh()`)
- **WebGL:** Raw GLSL volumetric silk-fold & champagne-gold caustic wave shader with `0.05` `lerp` cursor tracking, GPU resource disposal, and `prefers-reduced-motion` static fallback
- **CMS:** Typed JSON collections (`src/cms/collections/*.json`) via `src/cms/repository.ts`
