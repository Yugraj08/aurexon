import { useRef } from 'react';
import { ArrowUpRight, Check } from 'lucide-react';
import { getServices } from '@/cms/repository';
import { Badge } from '@/components/ui/Badge';
import { SpotlightCard } from '@/components/ui/SpotlightCard';
import { useGsapContext } from '@/hooks/useGsapContext';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { gsap } from '@/lib/gsap';

interface CapabilityMatrixProps {
  highlightedId: string | null;
  onOpenDiagnostic: (sourceLabel: string) => void;
}

export function CapabilityMatrix({
  highlightedId,
  onOpenDiagnostic,
}: CapabilityMatrixProps) {
  const services = getServices();
  const sectionRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();

  useGsapContext(
    sectionRef,
    () => {
      if (reducedMotion) return;

      gsap.fromTo(
        '.capability-card',
        { opacity: 0, y: 28 },
        {
          opacity: 1,
          y: 0,
          duration: 0.75,
          stagger: 0.09,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 76%',
            once: true,
          },
        },
      );
    },
    [reducedMotion],
  );

  return (
    <section
      id="capability-matrix"
      ref={sectionRef}
      className="border-b border-[rgba(229,195,156,0.14)] py-3xl"
    >
      <div className="container-platform">
        <div className="mb-2xl flex flex-col justify-between gap-md lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <Badge>02 // CAPABILITY MATRIX</Badge>
            <h2 className="mt-md text-[#F5F2ED]">
              Six Modular Engines Built to Compound Together.
            </h2>
          </div>
          <p className="max-w-md text-[#9E9890]">
            Engage Aurexon for an individual bottleneck or deploy all six tracks as an integrated
            Revenue &amp; Operations pipeline.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-md md:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => {
            const isHighlighted = highlightedId === service.id;
            return (
              <div
                key={service.id}
                id={service.id}
                className={`capability-card transition-all duration-300 ${
                  isHighlighted
                    ? 'ring-2 ring-[#E5C39C] ring-offset-4 ring-offset-[#050506]'
                    : ''
                }`}
              >
                <SpotlightCard className="flex h-full flex-col justify-between p-lg">
                  <div>
                    <div className="flex items-center justify-between border-b border-[rgba(229,195,156,0.14)] pb-sm">
                      <span className="font-mono text-xs font-medium tracking-[0.1em] text-[#E5C39C]">
                        {service.index} // {service.actionVerb}
                      </span>
                      <span className="border border-[rgba(229,195,156,0.16)] bg-[#050506] px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.08em] text-[#9E9890]">
                        {service.pillar}
                      </span>
                    </div>

                    <h3 className="font-display-3 mt-md text-[#F5F2ED]">{service.title}</h3>
                    <p className="mt-xs font-medium text-[#E5C39C]">
                      {service.tagline}
                    </p>
                    <p className="mt-sm text-[#9E9890]">
                      {service.description}
                    </p>

                    <ul className="mt-md space-y-2 border-t border-[rgba(229,195,156,0.12)] pt-md">
                      {service.deliverables.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-[13px] leading-relaxed text-[#9E9890]"
                        >
                          <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#E5C39C]" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-lg border-t border-[rgba(229,195,156,0.14)] pt-md">
                    <div className="grid grid-cols-2 gap-3 pb-md">
                      {service.metrics.map((metric) => (
                        <div
                          key={metric.label}
                          className="border border-[rgba(229,195,156,0.12)] bg-[#050506] p-2.5"
                        >
                          <div className="font-mono text-base font-semibold text-[#F5F2ED]">
                            {metric.value}
                          </div>
                          <div className="font-mono text-[10px] uppercase tracking-[0.06em] text-[#635E58]">
                            {metric.label}
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="mb-md flex flex-wrap gap-1.5">
                      {service.techStack.map((tech) => (
                        <span
                          key={tech}
                          className="border border-[rgba(229,195,156,0.12)] bg-[#050506] px-2 py-0.5 font-mono text-[10px] text-[#9E9890]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <button
                      type="button"
                      onClick={() =>
                        onOpenDiagnostic(`Module: ${service.actionVerb} — ${service.title}`)
                      }
                      className="group inline-flex w-full items-center justify-between border border-[rgba(229,195,156,0.22)] bg-[#050506] px-4 py-2.5 text-[#F5F2ED] transition-colors hover:border-[#E5C39C] hover:bg-[#14110E] hover:text-[#E5C39C]"
                    >
                      <span>{service.ctaText}</span>
                      <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </button>
                  </div>
                </SpotlightCard>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
