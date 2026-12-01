import { useEffect, type DependencyList, type RefObject } from 'react';
import { gsap, syncScrollTriggerWithFonts } from '@/lib/gsap';

/**
 * Runs GSAP animations inside an isolated gsap.context() scoped to containerRef
 * and guarantees deterministic .revert() cleanup on component unmount.
 */
export function useGsapContext(
  scopeRef: RefObject<HTMLElement | null>,
  setup: (context: gsap.Context) => void,
  deps: DependencyList = [],
): void {
  useEffect(() => {
    const element = scopeRef.current;
    if (!element) return;

    syncScrollTriggerWithFonts();

    const ctx = gsap.context((self) => {
      setup(self);
    }, element);

    return () => {
      ctx.revert();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}
