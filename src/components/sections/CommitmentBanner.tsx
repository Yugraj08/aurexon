import { useRef } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { HairlineGrid } from '@/components/ui/HairlineGrid';
import { useGsapContext } from '@/hooks/useGsapContext';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { gsap } from '@/lib/gsap';

interface CommitmentBannerProps {
  onOpenDiagnostic: (sourceLabel: string) => void;
}

export function CommitmentBanner({ onOpenDiagnostic }: CommitmentBannerProps) {
  const bannerRef = useRef<HTMLElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  useGsapContext(
    bannerRef,
    () => {
      if (reducedMotion || !glowRef.current) return;

      gsap.fromTo(
        glowRef.current,
        { scale: 0.78, opacity: 0.35 },
        {
          scale: 1.15,
          opacity: 0.78,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: bannerRef.current,
            start: 'top 85%',
            end: 'bottom 40%',
            scrub: 1,
          },
        },
      );
    },
    [reducedMotion],
  );

  return (
    <section
      ref={bannerRef}
      className="border-b border-[rgba(229,195,156,0.14)] py-3xl"
    >
      <div className="container-platform">
        <HairlineGrid className="relative overflow-hidden bg-[#0E0C0A] p-xl lg:p-3xl">
          {/* Scrubbed Radial Champagne-Gold Glow */}
          <div
            ref={glowRef}
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 left-1/2 h-[360px] w-[720px] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(229,195,156,0.2),transparent_70%)] blur-2xl"
          />

          <div className="relative z-10 mx-auto flex max-w-3xl flex-col items-center text-center">
            <Badge pulse>SINGLE-SLA EXECUTION COMMITMENT</Badge>
            <h2 className="mt-md text-[#F5F2ED]">
              We Engineer Everything. You Approve &amp; Scale.
            </h2>
            <p className="mt-md max-w-2xl text-[#9E9890]">
              From ad creative attribution and sub-second React architecture to live ERP billing
              and inventory automation—our pod ships the complete revenue machine.
            </p>

            <div className="mt-xl flex flex-wrap justify-center gap-4">
              <Button
                variant="primary"
                onClick={() => onOpenDiagnostic('Commitment Banner Primary CTA')}
                icon={<ArrowUpRight className="h-4 w-4" />}
              >
                LAUNCH 3-STEP SYSTEM DIAGNOSTIC
              </Button>
            </div>
          </div>
        </HairlineGrid>
      </div>
    </section>
  );
}
