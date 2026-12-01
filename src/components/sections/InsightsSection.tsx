import { useRef } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { getInsights } from '@/cms/repository';
import type { InsightArticle } from '@/cms/types';
import { Badge } from '@/components/ui/Badge';
import { SpotlightCard } from '@/components/ui/SpotlightCard';
import { useGsapContext } from '@/hooks/useGsapContext';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { gsap } from '@/lib/gsap';

interface InsightsSectionProps {
  onSelectInsight: (article: InsightArticle) => void;
}

export function InsightsSection({ onSelectInsight }: InsightsSectionProps) {
  const articles = getInsights();
  const sectionRef = useRef<HTMLElement>(null);
  const reducedMotion = useReducedMotion();

  useGsapContext(
    sectionRef,
    () => {
      if (reducedMotion) return;

      gsap.fromTo(
        '.insight-card',
        { opacity: 0, y: 24 },
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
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
      id="insights"
      ref={sectionRef}
      className="border-b border-[rgba(229,195,156,0.14)] py-3xl"
    >
      <div className="container-platform">
        <div className="mb-2xl flex flex-col justify-between gap-md lg:flex-row lg:items-end">
          <div>
            <Badge>07 // ENGINEERING INSIGHTS</Badge>
            <h2 className="mt-md text-[#F5F2ED]">
              Field Notes on Revenue, WebGL &amp; ERP Systems.
            </h2>
          </div>
          <span className="font-mono text-xs uppercase tracking-[0.08em] text-[#635E58]">
            SELECT ANY BRIEF TO READ IN SLIDE-OVER READER
          </span>
        </div>

        <div className="grid grid-cols-1 gap-md md:grid-cols-2">
          {articles.map((article) => (
            <SpotlightCard
              key={article.id}
              onClick={() => onSelectInsight(article)}
              className="insight-card group flex cursor-pointer flex-col justify-between p-lg lg:p-xl"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[rgba(229,195,156,0.14)] pb-sm">
                  <span className="font-mono text-xs text-[#E5C39C]">
                    {article.index} // {article.tag}
                  </span>
                  <span className="font-mono text-[10px] text-[#635E58]">
                    {article.readTime} · {article.date}
                  </span>
                </div>

                <h3 className="font-display-3 mt-md text-[#F5F2ED] transition-colors group-hover:text-[#E5C39C]">
                  {article.title}
                </h3>
                <p className="mt-sm text-[#9E9890]">{article.abstract}</p>
              </div>

              <div className="mt-lg flex items-center justify-between border-t border-[rgba(229,195,156,0.14)] pt-md">
                <span className="font-mono text-[11px] text-[#635E58]">
                  {article.authors.join(', ')}
                </span>
                <span className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.08em] text-[#E5C39C] group-hover:text-[#FFF8EE]">
                  <span>Read Brief</span>
                  <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </div>
            </SpotlightCard>
          ))}
        </div>
      </div>
    </section>
  );
}
