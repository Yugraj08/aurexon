import { useRef } from 'react';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { UnicornScene } from '@/components/webgl/UnicornScene';
import { useGsapContext } from '@/hooks/useGsapContext';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { gsap } from '@/lib/gsap';

interface HeroProps {
  onOpenDiagnostic: (sourceLabel: string) => void;
  onSelectCapability: (targetAnchor: string) => void;
}

interface HeroCapabilityPill {
  index: string;
  label: string;
  targetAnchor: string;
}

const CAPABILITY_PILLS: HeroCapabilityPill[] = [
  { index: '01', label: 'LinkedIn Marketing', targetAnchor: '#capability-acquire' },
  { index: '02', label: 'Instagram & Meta Ads', targetAnchor: '#capability-amplify' },
  { index: '03', label: 'Web Engineering', targetAnchor: '#capability-convert' },
  { index: '04', label: 'ERP Management', targetAnchor: '#capability-operate' },
  { index: '05', label: 'Workflow Automation', targetAnchor: '#capability-connect' },
];

const PIPELINE_TELEMETRY = [
  { code: 'STAGE 01', label: 'ACQUIRE', detail: 'LinkedIn ABM + Meta CAPI' },
  { code: 'STAGE 02', label: 'CONVERT', detail: '99/100 Custom Web & AEO' },
  { code: 'STAGE 03', label: 'OPERATE', detail: 'ERP Core & Webhook Sync' },
];

export function Hero({ onOpenDiagnostic, onSelectCapability }: HeroProps) {
  const heroRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();

  useGsapContext(
    heroRef,
    () => {
      if (reducedMotion) return;

      const tl = gsap.timeline();

      tl.fromTo(
        '.hero-eyebrow',
        { opacity: 0, y: 14 },
        { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' },
      )
        .fromTo(
          '.hero-reveal-line',
          { yPercent: 105 },
          {
            yPercent: 0,
            duration: 0.9,
            stagger: 0.11,
            ease: 'power4.out',
          },
          '-=0.35',
        )
        .fromTo(
          '.hero-fade-item',
          { opacity: 0, y: 18 },
          {
            opacity: 1,
            y: 0,
            duration: 0.65,
            stagger: 0.08,
            ease: 'power3.out',
          },
          '-=0.45',
        )
        .fromTo(
          '.hero-pill',
          { opacity: 0, y: 14 },
          {
            opacity: 1,
            y: 0,
            duration: 0.5,
            stagger: 0.05,
            ease: 'power3.out',
          },
          '-=0.35',
        );
    },
    [reducedMotion],
  );

  return (
    <section
      id="top"
      ref={heroRef}
      className="relative flex min-h-[calc(100svh-var(--navbar-height))] flex-col justify-between overflow-hidden border-b border-[rgba(229,195,156,0.14)]"
    >
      {/* Volumetric Silk-Gold WebGL Canvas + Obsidian Vignette */}
      <UnicornScene />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_28%,#050506_94%)]"
      />

      {/* Main Hero Editorial Stage */}
      <div className="container-platform relative z-[var(--z-content)] flex flex-1 flex-col justify-center py-xl lg:py-2xl">
        <div className="max-w-4xl">
          <div className="hero-eyebrow mb-md">
            <Badge pulse>Λ U R E X O N // REVENUE &amp; OPERATIONS ENGINEERING</Badge>
          </div>

          <h1 className="text-[#F5F2ED]">
            <span className="block overflow-hidden pb-[0.14em]">
              <span className="hero-reveal-line block">Growth Engines,</span>
            </span>
            <span className="block overflow-hidden pb-[0.14em]">
              <span className="hero-reveal-line block">High-Converting Web &amp;</span>
            </span>
            <span className="block overflow-hidden pb-[0.14em]">
              <span className="hero-reveal-line block">
                ERP Systems for{' '}
                <span className="bg-gradient-to-r from-[#B8895A] via-[#E5C39C] to-[#FFF8EE] bg-clip-text text-transparent">
                  Modern Brands.
                </span>
              </span>
            </span>
          </h1>

          <p className="hero-fade-item mt-md max-w-2xl text-[#9E9890]">
            Revenue &amp; Operations Engineering under one roof. We unify{' '}
            <span className="text-[#F5F2ED]">B2B LinkedIn &amp; Meta acquisition</span>, sub-second
            custom web platforms, and <span className="text-[#F5F2ED]">automated ERP cores</span>{' '}
            into a single measurable growth pipeline.
          </p>

          {/* 5 Interactive Capability Pills */}
          <div
            role="group"
            aria-label="Core Platform Capabilities"
            className="mt-lg flex flex-wrap gap-2.5"
          >
            {CAPABILITY_PILLS.map((pill) => (
              <button
                key={pill.index}
                type="button"
                onClick={() => onSelectCapability(pill.targetAnchor)}
                className="hero-pill group inline-flex items-center gap-2 border border-[rgba(229,195,156,0.18)] bg-[#0E0C0A]/85 px-3.5 py-2 text-[#F5F2ED] backdrop-blur-md transition-all duration-200 hover:border-[rgba(229,195,156,0.55)] hover:bg-[#14110E] hover:text-[#E5C39C]"
              >
                <span className="font-mono text-[10px] text-[#635E58] group-hover:text-[#E5C39C]">
                  {pill.index}
                </span>
                <span>{pill.label}</span>
              </button>
            ))}
          </div>

          {/* Dual High-Contrast CTAs */}
          <div className="hero-fade-item mt-xl flex flex-wrap items-center gap-4">
            <Button
              variant="primary"
              onClick={() => onOpenDiagnostic('Hero System Audit CTA')}
              icon={<ArrowUpRight className="h-4 w-4" />}
            >
              BOOK A SYSTEM AUDIT
            </Button>

            <Button
              variant="outline"
              onClick={() => onSelectCapability('#why-aurexon')}
              icon={<ArrowDown className="h-4 w-4 text-[#E5C39C]" />}
            >
              EXPLORE ARCHITECTURE
            </Button>
          </div>
        </div>
      </div>

      {/* Bottom Architectural Pipeline Strip */}
      <div className="relative z-[var(--z-content)] border-t border-[rgba(229,195,156,0.14)] bg-[#050506]/85 backdrop-blur-md">
        <div className="container-platform grid grid-cols-1 divide-y divide-[rgba(229,195,156,0.14)] sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          {PIPELINE_TELEMETRY.map((item) => (
            <div
              key={item.code}
              className="flex items-center justify-between py-sm sm:px-md first:sm:pl-0 last:sm:pr-0"
            >
              <div>
                <span className="font-mono text-[10px] tracking-[0.1em] text-[#635E58]">
                  {item.code}
                </span>
                <div className="font-display text-sm font-bold tracking-[0.06em] text-[#F5F2ED]">
                  {item.label}
                </div>
              </div>
              <span className="font-mono text-xs text-[#E5C39C]">{item.detail}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
