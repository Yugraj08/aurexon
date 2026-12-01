import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

gsap.defaults({
  ease: 'power3.out',
  duration: 0.8,
});

let fontsSyncInitialized = false;

/**
 * Ensures ScrollTrigger recalculates pinned offsets only after web fonts finish
 * loading, preventing vertical shift on masked headings and horizontal pin math.
 */
export function syncScrollTriggerWithFonts(): void {
  if (typeof window === 'undefined' || fontsSyncInitialized) return;
  fontsSyncInitialized = true;

  if (document.fonts && typeof document.fonts.ready?.then === 'function') {
    document.fonts.ready.then(() => {
      ScrollTrigger.refresh();
    });
  }
}

export { gsap, ScrollTrigger };
