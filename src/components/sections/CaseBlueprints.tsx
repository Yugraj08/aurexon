import { useCallback, useEffect, useRef, useState, type PointerEvent } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { getCaseStudies } from '@/cms/repository';
import type { CaseStudyBlueprint } from '@/cms/types';
import { BlueprintDiagram } from '@/components/diagrams/BlueprintDiagram';
import { Badge } from '@/components/ui/Badge';
import { useGsapContext } from '@/hooks/useGsapContext';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { gsap, ScrollTrigger } from '@/lib/gsap';

interface CaseBlueprintsProps {
  onSelectBlueprint: (blueprint: CaseStudyBlueprint) => void;
}

export function CaseBlueprints({ onSelectBlueprint }: CaseBlueprintsProps) {
  const studies = getCaseStudies();
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const scrollTriggerRef = useRef<ScrollTrigger | null>(null);

  const [activeIndex, setActiveIndex] = useState(0);
  const [isDragging, setIsDragging] = useState(false);

  const dragState = useRef({
    active: false,
    startX: 0,
    lastX: 0,
    velocityX: 0,
    movedDistance: 0,
    inertiaRaf: 0,
  });

  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const state = dragState.current;
    return () => {
      window.cancelAnimationFrame(state.inertiaRaf);
    };
  }, []);

  useGsapContext(
    sectionRef,
    () => {
      const track = trackRef.current;
      const viewport = viewportRef.current;
      if (!track || !viewport) return;

      const mm = gsap.matchMedia();

      mm.add('(min-width: 1024px)', () => {
        if (reducedMotion) return;

        const getTranslateDistance = () => {
          const styles = window.getComputedStyle(viewport);
          const innerWidth =
            viewport.clientWidth -
            parseFloat(styles.paddingLeft) -
            parseFloat(styles.paddingRight);
          return Math.max(0, track.scrollWidth - innerWidth);
        };

        const tween = gsap.to(track, {
          x: () => -getTranslateDistance(),
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top+=72',
            end: () => `+=${Math.max(600, getTranslateDistance())}`,
            pin: true,
            scrub: 1,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              const nextIndex = Math.min(
                studies.length - 1,
                Math.round(self.progress * (studies.length - 1)),
              );
              setActiveIndex(nextIndex);
            },
          },
        });

        scrollTriggerRef.current = tween.scrollTrigger ?? null;
      });

      return () => {
        scrollTriggerRef.current = null;
        mm.revert();
      };
    },
    [reducedMotion, studies.length],
  );

  const stepToIndex = useCallback(
    (targetIndex: number) => {
      const clamped = Math.max(0, Math.min(studies.length - 1, targetIndex));
      setActiveIndex(clamped);

      const st = scrollTriggerRef.current;
      if (st && window.innerWidth >= 1024 && !reducedMotion) {
        const targetScroll =
          st.start + (clamped / Math.max(1, studies.length - 1)) * (st.end - st.start);
        window.scrollTo({ top: targetScroll, behavior: 'smooth' });
        return;
      }

      const track = trackRef.current;
      const card = track?.children[clamped] as HTMLElement | undefined;
      card?.scrollIntoView({ behavior: 'smooth', inline: 'start', block: 'nearest' });
    },
    [reducedMotion, studies.length],
  );

  const handlePointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (window.innerWidth < 1024 || reducedMotion) return;
    if ((event.target as HTMLElement).closest('button')) return;

    window.cancelAnimationFrame(dragState.current.inertiaRaf);
    dragState.current.active = true;
    dragState.current.startX = event.clientX;
    dragState.current.lastX = event.clientX;
    dragState.current.velocityX = 0;
    dragState.current.movedDistance = 0;
    setIsDragging(true);
  };

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (!dragState.current.active) return;
    const deltaX = event.clientX - dragState.current.lastX;
    dragState.current.lastX = event.clientX;
    dragState.current.velocityX = deltaX;
    dragState.current.movedDistance += Math.abs(deltaX);

    window.scrollBy({ top: -deltaX * 1.35, behavior: 'auto' });
  };

  const endDrag = () => {
    if (!dragState.current.active) return;
    dragState.current.active = false;
    setIsDragging(false);

    let velocity = dragState.current.velocityX;
    const glide = () => {
      if (Math.abs(velocity) < 0.4) return;
      window.scrollBy({ top: -velocity * 1.15, behavior: 'auto' });
      velocity *= 0.91;
      dragState.current.inertiaRaf = window.requestAnimationFrame(glide);
    };
    dragState.current.inertiaRaf = window.requestAnimationFrame(glide);
  };

  return (
    <section
      id="case-blueprints"
      ref={sectionRef}
      className="overflow-hidden border-b border-[rgba(229,195,156,0.14)] bg-[#050506] py-2xl lg:py-3xl"
    >
      <div className="container-platform mb-xl flex flex-col justify-between gap-md lg:flex-row lg:items-end">
        <div>
          <Badge>03 // CASE BLUEPRINTS</Badge>
          <h2 className="mt-md text-[#F5F2ED]">
            Production Architectures in Live Revenue Environments.
          </h2>
        </div>

        <div className="flex items-center gap-4">
          <span className="font-mono text-xs text-[#635E58]">
            <span className="text-[#E5C39C]">0{activeIndex + 1}</span> / 0{studies.length}
          </span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              aria-label="Previous blueprint"
              onClick={() => stepToIndex(activeIndex - 1)}
              disabled={activeIndex === 0}
              className="inline-flex h-10 w-10 items-center justify-center border border-[rgba(229,195,156,0.2)] bg-[#0E0C0A] text-[#F5F2ED] transition-colors hover:border-[#E5C39C] hover:text-[#E5C39C] disabled:opacity-35"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              aria-label="Next blueprint"
              onClick={() => stepToIndex(activeIndex + 1)}
              disabled={activeIndex === studies.length - 1}
              className="inline-flex h-10 w-10 items-center justify-center border border-[rgba(229,195,156,0.2)] bg-[#0E0C0A] text-[#F5F2ED] transition-colors hover:border-[#E5C39C] hover:text-[#E5C39C] disabled:opacity-35"
            >
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      <div
        ref={viewportRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={endDrag}
        onPointerLeave={endDrag}
        className={`container-platform select-none ${
          isDragging ? 'lg:cursor-grabbing' : 'lg:cursor-grab'
        }`}
      >
        <div
          ref={trackRef}
          className="flex snap-x snap-mandatory gap-md overflow-x-auto pb-4 lg:overflow-visible lg:pb-0"
        >
          {studies.map((study) => (
            <article
              key={study.id}
              onClick={() => {
                if (dragState.current.movedDistance > 10) return;
                onSelectBlueprint(study);
              }}
              className="group flex w-[88vw] max-w-[600px] shrink-0 snap-start flex-col justify-between border border-[rgba(229,195,156,0.14)] bg-[#0E0C0A] p-lg transition-colors duration-200 hover:border-[rgba(229,195,156,0.45)] lg:w-[580px]"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[rgba(229,195,156,0.14)] pb-sm">
                  <span className="font-mono text-xs text-[#E5C39C]">
                    BLUEPRINT_{study.index} // {study.clientCode}
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-[0.08em] text-[#635E58]">
                    {study.industry}
                  </span>
                </div>

                <div className="mt-md flex items-baseline gap-3">
                  <span className="font-display text-3xl font-bold text-[#E5C39C] lg:text-4xl">
                    {study.headlineMetric}
                  </span>
                  <span className="font-mono text-xs uppercase tracking-[0.06em] text-[#9E9890]">
                    {study.headlineMetricLabel}
                  </span>
                </div>

                <h3 className="font-display-3 mt-sm text-[#F5F2ED] transition-colors group-hover:text-[#E5C39C]">
                  {study.title}
                </h3>

                <BlueprintDiagram diagramId={study.diagramId} className="mt-md" />

                <div className="mt-md space-y-2.5 border-t border-[rgba(229,195,156,0.14)] pt-md text-[13px] leading-relaxed">
                  <div>
                    <span className="font-mono uppercase tracking-[0.08em] text-[#635E58]">
                      Bottleneck:{' '}
                    </span>
                    <span className="text-[#9E9890]">{study.bottleneck}</span>
                  </div>
                  <div>
                    <span className="font-mono uppercase tracking-[0.08em] text-[#E5C39C]">
                      Architecture:{' '}
                    </span>
                    <span className="text-[#F5F2ED]">{study.architectureSolution}</span>
                  </div>
                </div>
              </div>

              <div className="mt-lg border-t border-[rgba(229,195,156,0.14)] pt-md">
                <div className="grid grid-cols-3 gap-2 pb-md">
                  {study.outcomes.map((outcome) => (
                    <div
                      key={outcome.description}
                      className="border border-[rgba(229,195,156,0.12)] bg-[#050506] p-2.5"
                    >
                      <div className="font-mono text-sm font-semibold text-[#E5C39C]">
                        {outcome.metric}
                      </div>
                      <div className="mt-1 line-clamp-2 text-[11px] leading-snug text-[#9E9890]">
                        {outcome.description}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex flex-wrap gap-1.5">
                    {study.tags.map((tag) => (
                      <span
                        key={tag}
                        className="border border-[rgba(229,195,156,0.12)] bg-[#050506] px-2 py-0.5 font-mono text-[10px] text-[#9E9890]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <button
                    type="button"
                    onClick={(event) => {
                      event.stopPropagation();
                      onSelectBlueprint(study);
                    }}
                    className="inline-flex items-center gap-1 text-[#E5C39C] hover:text-[#FFF8EE]"
                  >
                    <span>Inspect</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
