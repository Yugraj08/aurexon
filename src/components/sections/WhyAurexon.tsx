import { useRef } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { getKpiMetrics } from '@/cms/repository';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { HairlineGrid } from '@/components/ui/HairlineGrid';
import { MetricCounter } from '@/components/ui/MetricCounter';
import { useGsapContext } from '@/hooks/useGsapContext';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { gsap } from '@/lib/gsap';

interface WhyAurexonProps {
  onOpenDiagnostic: (sourceLabel: string) => void;
}

export function WhyAurexon({ onOpenDiagnostic }: WhyAurexonProps) {
  const kpis = getKpiMetrics();
  const sectionRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();

  useGsapContext(
    sectionRef,
    () => {
      if (reducedMotion) return;

      gsap.fromTo(
        '.why-stagger',
        { opacity: 0, y: 24 },
        {
          opacity: 1,
          y: 0,
          duration: 0.75,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 78%',
            once: true,
          },
        },
      );
    },
    [reducedMotion],
  );

  return (
    <section
      id="why-aurexon"
      ref={sectionRef}
      className="border-b border-[rgba(229,195,156,0.14)] py-3xl"
    >
      <div className="container-platform grid grid-cols-1 gap-xl lg:grid-cols-12 lg:gap-2xl">
        {/* Left Sticky Positioning Narrative */}
        <div className="lg:col-span-5">
          <div className="why-stagger lg:sticky lg:top-[calc(var(--navbar-height)+2.5rem)]">
            <Badge>01 // WHY ΛUREXON</Badge>
            <h2 className="mt-md text-[#F5F2ED]">
              One Connected Pipeline. Zero Siloed Drag.
            </h2>
            <p className="mt-md text-[#9E9890]">
              Most growth stalls in the gaps between disconnected vendors: ad agencies chase raw
              clicks, web freelancers ship slow templates, and back-office teams reconcile orders
              by hand.
            </p>
            <p className="mt-sm text-[#9E9890]">
              Aurexon unifies <strong className="font-medium text-[#F5F2ED]">Acquire</strong>,{' '}
              <strong className="font-medium text-[#F5F2ED]">Convert</strong>, and{' '}
              <strong className="font-medium text-[#F5F2ED]">Operate</strong> under one strict
              engineering architecture—ensuring every paid dollar routes cleanly into verified ERP
              margin.
            </p>

            <div className="mt-lg border-t border-[rgba(229,195,156,0.14)] pt-lg">
              <Button
                variant="outline"
                onClick={() => onOpenDiagnostic('Why Aurexon Discovery CTA')}
                icon={<ArrowUpRight className="h-4 w-4 text-[#E5C39C]" />}
              >
                BOOK A DISCOVERY CALL
              </Button>
            </div>
          </div>
        </div>

        {/* Right 2x2 Hairline Metric Grid */}
        <div className="why-stagger lg:col-span-7">
          <HairlineGrid className="bg-[#0E0C0A]/80">
            <div className="grid grid-cols-1 divide-y divide-[rgba(229,195,156,0.14)] sm:grid-cols-2 sm:divide-y-0">
              {kpis.map((kpi, idx) => (
                <div
                  key={kpi.id}
                  className={`flex flex-col justify-between p-lg lg:p-xl ${
                    idx % 2 === 1 ? 'sm:border-l sm:border-[rgba(229,195,156,0.14)]' : ''
                  } ${idx >= 2 ? 'sm:border-t sm:border-[rgba(229,195,156,0.14)]' : ''}`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-telemetry text-[#635E58]">
                      KPI_{kpi.index} // VERIFIED
                    </span>
                    <span className="h-1.5 w-1.5 rounded-full bg-[#E5C39C]" />
                  </div>

                  <div className="my-lg">
                    <div className="font-display text-4xl font-bold tracking-tight text-[#E5C39C] lg:text-5xl">
                      <MetricCounter
                        target={kpi.numericTarget}
                        decimals={kpi.decimals}
                        prefix={kpi.prefix}
                        suffix={kpi.suffix}
                      />
                    </div>
                    <h3 className="mt-xs text-lg font-semibold text-[#F5F2ED]">
                      {kpi.title}
                    </h3>
                  </div>

                  <p className="text-[#9E9890]">{kpi.description}</p>
                </div>
              ))}
            </div>
          </HairlineGrid>
        </div>
      </div>
    </section>
  );
}
