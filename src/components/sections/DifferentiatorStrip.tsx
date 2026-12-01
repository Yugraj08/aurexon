import { useRef } from 'react';
import { getDifferentiators } from '@/cms/repository';
import { Badge } from '@/components/ui/Badge';
import { HairlineGrid } from '@/components/ui/HairlineGrid';
import { useGsapContext } from '@/hooks/useGsapContext';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { gsap } from '@/lib/gsap';

export function DifferentiatorStrip() {
  const pillars = getDifferentiators();
  const stripRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();

  useGsapContext(
    stripRef,
    () => {
      if (reducedMotion) return;

      gsap.fromTo(
        '.diff-pillar',
        { opacity: 0, y: 24 },
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          stagger: 0.12,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: stripRef.current,
            start: 'top 80%',
            once: true,
          },
        },
      );
    },
    [reducedMotion],
  );

  return (
    <section
      ref={stripRef}
      className="border-b border-[rgba(229,195,156,0.14)] py-3xl"
    >
      <div className="container-platform">
        <div className="mb-xl max-w-2xl">
          <Badge>05 // ENGINEERING PRINCIPLES</Badge>
          <h2 className="mt-md text-[#F5F2ED]">
            Built to Outlast Agency Churn and Template Fragility.
          </h2>
        </div>

        <HairlineGrid className="bg-[#0E0C0A]/75">
          <div className="grid grid-cols-1 divide-y divide-[rgba(229,195,156,0.14)] lg:grid-cols-3 lg:divide-x lg:divide-y-0">
            {pillars.map((pillar) => (
              <div
                key={pillar.index}
                className="diff-pillar flex flex-col justify-between p-lg lg:p-xl"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-2xl font-bold text-[#E5C39C]">
                      {pillar.index}
                    </span>
                    <span className="border border-[rgba(229,195,156,0.3)] bg-[#14110E] px-2.5 py-0.5 font-mono text-[10px] tracking-[0.08em] text-[#E5C39C]">
                      {pillar.proofBadge}
                    </span>
                  </div>

                  <h3 className="font-display-3 mt-md text-[#F5F2ED]">{pillar.title}</h3>
                  <div className="mt-xs font-mono text-xs text-[#B8895A]">
                    {pillar.problemEliminated}
                  </div>
                  <p className="mt-md text-[#9E9890]">{pillar.description}</p>
                </div>

                <div className="mt-lg border-t border-[rgba(229,195,156,0.12)] pt-sm font-mono text-[10px] uppercase tracking-[0.09em] text-[#635E58]">
                  DIRECTIVE // {pillar.code}
                </div>
              </div>
            ))}
          </div>
        </HairlineGrid>
      </div>
    </section>
  );
}
