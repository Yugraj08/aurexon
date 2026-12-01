import { useRef, useState } from 'react';
import { getProcessStages } from '@/cms/repository';
import { Badge } from '@/components/ui/Badge';
import { useGsapContext } from '@/hooks/useGsapContext';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { gsap } from '@/lib/gsap';

export function ExecutionTimeline() {
  const stages = getProcessStages();
  const sectionRef = useRef<HTMLElement>(null);
  const spineRef = useRef<HTMLDivElement>(null);
  const [activeStepIndex, setActiveStepIndex] = useState(0);
  const reducedMotion = useReducedMotion();

  useGsapContext(
    sectionRef,
    () => {
      if (reducedMotion || !spineRef.current) return;

      gsap.fromTo(
        spineRef.current,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: 'none',
          transformOrigin: 'top center',
          scrollTrigger: {
            trigger: '#timeline-track',
            start: 'top 65%',
            end: 'bottom 80%',
            scrub: 0.5,
            onUpdate: (self) => {
              const stepIdx = Math.min(
                stages.length - 1,
                Math.floor(self.progress * stages.length),
              );
              setActiveStepIndex(stepIdx);
            },
          },
        },
      );
    },
    [reducedMotion, stages.length],
  );

  return (
    <section
      id="execution-timeline"
      ref={sectionRef}
      className="border-b border-[rgba(229,195,156,0.14)] py-3xl"
    >
      <div className="container-platform">
        <div className="mb-2xl max-w-3xl">
          <Badge>04 // EXECUTION TIMELINE</Badge>
          <h2 className="mt-md text-[#F5F2ED]">
            Six Disciplined Milestones From Audit to Compounding Scale.
          </h2>
          <p className="mt-sm text-[#9E9890]">
            Every build moves through explicit architecture gates—preventing scope drift,
            broken attribution, and operational surprises.
          </p>
        </div>

        <div id="timeline-track" className="relative pl-8 sm:pl-12">
          <div
            aria-hidden="true"
            className="absolute top-0 bottom-0 left-[11px] w-[2px] bg-[rgba(229,195,156,0.12)] sm:left-[15px]"
          />
          <div
            ref={spineRef}
            aria-hidden="true"
            className="absolute top-0 bottom-0 left-[11px] w-[2px] bg-gradient-to-b from-[#B8895A] via-[#E5C39C] to-[#FFF8EE] shadow-[0_0_16px_rgba(229,195,156,0.45)] sm:left-[15px]"
            style={{
              transform: reducedMotion ? 'scaleY(1)' : 'scaleY(0)',
              transformOrigin: 'top center',
            }}
          />

          <div className="space-y-lg">
            {stages.map((stage, idx) => {
              const isIlluminated = reducedMotion || idx <= activeStepIndex;
              return (
                <div
                  key={stage.step}
                  className={`relative border p-lg transition-colors duration-300 ${
                    isIlluminated
                      ? 'border-[rgba(229,195,156,0.4)] bg-[#0E0C0A]'
                      : 'border-[rgba(229,195,156,0.12)] bg-[#0E0C0A]/45'
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`absolute top-8 -left-[29px] flex h-4 w-4 items-center justify-center rounded-full border transition-all duration-300 sm:-left-[41px] ${
                      isIlluminated
                        ? 'border-[#E5C39C] bg-[#050506] shadow-[0_0_14px_rgba(229,195,156,0.7)]'
                        : 'border-[#635E58] bg-[#050506]'
                    }`}
                  >
                    <span
                      className={`h-1.5 w-1.5 rounded-full ${
                        isIlluminated ? 'bg-[#FFF8EE]' : 'bg-[#635E58]'
                      }`}
                    />
                  </span>

                  <div className="grid grid-cols-1 gap-md lg:grid-cols-12 lg:items-start">
                    <div className="lg:col-span-5">
                      <div className="flex items-center gap-3">
                        <span className="font-mono text-xs font-semibold text-[#E5C39C]">
                          STAGE_{stage.step}
                        </span>
                        <span className="border border-[rgba(229,195,156,0.16)] bg-[#050506] px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.08em] text-[#9E9890]">
                          {stage.duration}
                        </span>
                      </div>
                      <h3 className="font-display-3 mt-xs text-[#F5F2ED]">{stage.title}</h3>
                      <div className="mt-1 font-mono text-xs text-[#635E58]">{stage.subtitle}</div>
                    </div>

                    <div className="lg:col-span-4">
                      <p className="text-[#9E9890]">{stage.focus}</p>
                      <ul className="mt-sm space-y-1.5">
                        {stage.deliverables.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2 text-[13px] text-[#F5F2ED]/85"
                          >
                            <span className="font-mono text-[#E5C39C]">→</span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="flex flex-col justify-between gap-2 border-t border-[rgba(229,195,156,0.14)] pt-sm lg:col-span-3 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-md">
                      <div>
                        <span className="font-mono text-[10px] uppercase tracking-[0.08em] text-[#635E58]">
                          TELEMETRY TARGET
                        </span>
                        <div className="mt-1 font-mono text-sm font-semibold text-[#E5C39C]">
                          {stage.telemetryMetric}
                        </div>
                      </div>
                      <div className="border border-[rgba(229,195,156,0.12)] bg-[#050506] px-2.5 py-1.5 font-mono text-[10px] text-[#9E9890]">
                        {stage.systemCheckpoint}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
