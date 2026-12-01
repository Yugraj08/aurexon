import { useCallback, useEffect, useState } from 'react';
import type { CaseStudyBlueprint, InsightArticle } from '@/cms/types';
import { CapabilityMatrix } from '@/components/sections/CapabilityMatrix';
import { CaseBlueprints } from '@/components/sections/CaseBlueprints';
import { CommitmentBanner } from '@/components/sections/CommitmentBanner';
import {
  ContentReaderDrawer,
  type ReaderContent,
} from '@/components/sections/ContentReaderDrawer';
import { DiagnosticDrawer } from '@/components/sections/DiagnosticDrawer';
import { DifferentiatorStrip } from '@/components/sections/DifferentiatorStrip';
import { ExecutionTimeline } from '@/components/sections/ExecutionTimeline';
import { FaqAccordion } from '@/components/sections/FaqAccordion';
import { Footer } from '@/components/sections/Footer';
import { Hero } from '@/components/sections/Hero';
import { InsightsSection } from '@/components/sections/InsightsSection';
import { Navbar } from '@/components/sections/Navbar';
import { WhyAurexon } from '@/components/sections/WhyAurexon';
import { JsonLdSchema } from '@/components/ui/JsonLdSchema';
import { useDiagnosticDrawer } from '@/hooks/useDiagnosticDrawer';

export function App() {
  const [highlightedId, setHighlightedId] = useState<string | null>(null);
  const [readerContent, setReaderContent] = useState<ReaderContent | null>(null);
  const diagnostic = useDiagnosticDrawer();

  const handleNavigateAnchor = useCallback((href: string) => {
    const cleanId = href.replace(/^#/, '');
    if (cleanId === 'top') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    const target = document.getElementById(cleanId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'center' });
      setHighlightedId(cleanId);
    }
  }, []);

  useEffect(() => {
    if (!highlightedId) return;
    const timer = window.setTimeout(() => setHighlightedId(null), 2200);
    return () => window.clearTimeout(timer);
  }, [highlightedId]);

  const handleOpenDiagnostic = useCallback(
    (sourceLabel: string) => {
      diagnostic.openDrawer({ sourceLabel });
    },
    [diagnostic],
  );

  const handleSelectBlueprint = useCallback((blueprint: CaseStudyBlueprint) => {
    setReaderContent({ kind: 'blueprint', data: blueprint });
  }, []);

  const handleSelectInsight = useCallback((article: InsightArticle) => {
    setReaderContent({ kind: 'insight', data: article });
  }, []);

  return (
    <div className="min-h-screen bg-[#050506] text-[#F5F2ED]">
      <JsonLdSchema />

      <Navbar
        onOpenDiagnostic={handleOpenDiagnostic}
        onNavigateAnchor={handleNavigateAnchor}
      />

      <main>
        <Hero
          onOpenDiagnostic={handleOpenDiagnostic}
          onSelectCapability={handleNavigateAnchor}
        />

        <WhyAurexon onOpenDiagnostic={handleOpenDiagnostic} />

        <CapabilityMatrix
          highlightedId={highlightedId}
          onOpenDiagnostic={handleOpenDiagnostic}
        />

        <CaseBlueprints onSelectBlueprint={handleSelectBlueprint} />

        <ExecutionTimeline />

        <DifferentiatorStrip />

        <CommitmentBanner onOpenDiagnostic={handleOpenDiagnostic} />

        <FaqAccordion />

        <InsightsSection onSelectInsight={handleSelectInsight} />
      </main>

      <Footer
        onOpenDiagnostic={handleOpenDiagnostic}
        onNavigateAnchor={handleNavigateAnchor}
      />

      <ContentReaderDrawer
        content={readerContent}
        onClose={() => setReaderContent(null)}
        onOpenDiagnostic={handleOpenDiagnostic}
      />

      <DiagnosticDrawer
        isOpen={diagnostic.isOpen}
        prefill={diagnostic.prefill}
        onClose={diagnostic.closeDrawer}
      />
    </div>
  );
}
