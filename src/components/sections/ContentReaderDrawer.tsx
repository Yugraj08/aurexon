import { useEffect, useRef } from 'react';
import { ArrowUpRight, X } from 'lucide-react';
import type { CaseStudyBlueprint, InsightArticle } from '@/cms/types';
import { BlueprintDiagram } from '@/components/diagrams/BlueprintDiagram';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { gsap } from '@/lib/gsap';

export type ReaderContent =
  | { kind: 'blueprint'; data: CaseStudyBlueprint }
  | { kind: 'insight'; data: InsightArticle };

interface ContentReaderDrawerProps {
  content: ReaderContent | null;
  onClose: () => void;
  onOpenDiagnostic: (sourceLabel: string) => void;
}

export function ContentReaderDrawer({
  content,
  onClose,
  onOpenDiagnostic,
}: ContentReaderDrawerProps) {
  const backdropRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (!content) return;

    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);

    if (!reducedMotion && backdropRef.current && panelRef.current) {
      gsap.fromTo(
        backdropRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 0.3, ease: 'power2.out' },
      );
      gsap.fromTo(
        panelRef.current,
        { xPercent: 100 },
        { xPercent: 0, duration: 0.45, ease: 'power3.out' },
      );
    }

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [content, onClose, reducedMotion]);

  if (!content) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={content.data.title}
      className="fixed inset-0 z-[var(--z-drawer)] flex justify-end"
    >
      <div
        ref={backdropRef}
        onClick={onClose}
        className="fixed inset-0 bg-[#050506]/82 backdrop-blur-sm"
      />

      <aside
        ref={panelRef}
        className="relative z-10 flex h-full w-full max-w-2xl flex-col border-l border-[rgba(229,195,156,0.22)] bg-[#0E0C0A] shadow-[var(--shadow-elevated)]"
      >
        <div className="flex items-center justify-between border-b border-[rgba(229,195,156,0.14)] bg-[#050506]/95 px-lg py-md backdrop-blur-md">
          <Badge pulse>
            {content.kind === 'blueprint'
              ? `BLUEPRINT_${content.data.index} // ${content.data.clientCode}`
              : `BRIEF_${content.data.index} // ${content.data.tag}`}
          </Badge>

          <button
            type="button"
            aria-label="Close reader drawer"
            onClick={onClose}
            className="inline-flex h-9 w-9 items-center justify-center border border-[rgba(229,195,156,0.2)] bg-[#0E0C0A] text-[#9E9890] transition-colors hover:border-[#E5C39C] hover:text-[#F5F2ED]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-lg lg:p-xl">
          {content.kind === 'blueprint' ? (
            <div className="space-y-lg">
              <div>
                <div className="flex items-baseline gap-3">
                  <span className="font-display text-4xl font-bold text-[#E5C39C]">
                    {content.data.headlineMetric}
                  </span>
                  <span className="font-mono text-xs uppercase tracking-[0.06em] text-[#9E9890]">
                    {content.data.headlineMetricLabel}
                  </span>
                </div>
                <h2 className="mt-sm text-[#F5F2ED]">{content.data.title}</h2>
                <p className="mt-sm text-[#9E9890]">{content.data.overview}</p>
              </div>

              <BlueprintDiagram diagramId={content.data.diagramId} />

              <div className="grid grid-cols-1 gap-md sm:grid-cols-2">
                <div className="border border-[rgba(229,195,156,0.14)] bg-[#050506] p-md">
                  <span className="font-mono text-[10px] uppercase tracking-[0.08em] text-[#635E58]">
                    IDENTIFIED BOTTLENECK
                  </span>
                  <p className="mt-xs !text-[13px] text-[#9E9890]">
                    {content.data.bottleneck}
                  </p>
                </div>
                <div className="border border-[rgba(229,195,156,0.35)] bg-[#14110E] p-md">
                  <span className="font-mono text-[10px] uppercase tracking-[0.08em] text-[#E5C39C]">
                    DEPLOYED ARCHITECTURE
                  </span>
                  <p className="mt-xs !text-[13px] text-[#F5F2ED]">
                    {content.data.architectureSolution}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-2">
                {content.data.outcomes.map((outcome) => (
                  <div
                    key={outcome.description}
                    className="border border-[rgba(229,195,156,0.14)] bg-[#050506] p-sm"
                  >
                    <div className="font-mono text-lg font-bold text-[#E5C39C]">
                      {outcome.metric}
                    </div>
                    <div className="mt-1 text-[11px] leading-snug text-[#9E9890]">
                      {outcome.description}
                    </div>
                  </div>
                ))}
              </div>

              <div className="space-y-md border-t border-[rgba(229,195,156,0.14)] pt-lg">
                {content.data.deepDiveSections.map((section) => (
                  <div key={section.heading}>
                    <h3 className="font-display text-base font-semibold text-[#F5F2ED]">
                      {section.heading}
                    </h3>
                    <p className="mt-1.5 text-[#9E9890]">{section.body}</p>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="space-y-lg">
              <div>
                <div className="font-mono text-xs text-[#635E58]">
                  {content.data.readTime} · PUBLISHED {content.data.date} ·{' '}
                  {content.data.authors.join(', ')}
                </div>
                <h2 className="mt-sm text-[#F5F2ED]">{content.data.title}</h2>
                <p className="mt-sm border-l-2 border-[#E5C39C] pl-md text-[#F5F2ED]/90">
                  {content.data.abstract}
                </p>
              </div>

              <div className="space-y-lg border-t border-[rgba(229,195,156,0.14)] pt-lg">
                {content.data.sections.map((section) => (
                  <div key={section.heading}>
                    <h3 className="font-display text-lg font-semibold text-[#F5F2ED]">
                      {section.heading}
                    </h3>
                    <div className="mt-sm space-y-sm">
                      {section.paragraphs.map((para) => (
                        <p key={para} className="text-[#9E9890]">
                          {para}
                        </p>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[rgba(229,195,156,0.14)] bg-[#050506]/95 px-lg py-md backdrop-blur-md">
          <span className="font-mono text-[11px] text-[#635E58]">
            READY TO ENGINEER YOUR PIPELINE?
          </span>
          <Button
            variant="primary"
            onClick={() => {
              const title = content.data.title;
              onClose();
              onOpenDiagnostic(`Reader Brief: ${title}`);
            }}
            icon={<ArrowUpRight className="h-4 w-4" />}
            className="!px-4 !py-2"
          >
            BOOK SYSTEM AUDIT
          </Button>
        </div>
      </aside>
    </div>
  );
}
