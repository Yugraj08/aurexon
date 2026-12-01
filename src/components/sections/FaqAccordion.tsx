import { useEffect, useRef, useState } from 'react';
import { Minus, Plus } from 'lucide-react';
import { getFaqs } from '@/cms/repository';
import type { FaqItem } from '@/cms/types';
import { Badge } from '@/components/ui/Badge';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { gsap, ScrollTrigger } from '@/lib/gsap';

type CategoryFilter = 'All' | FaqItem['category'];

const CATEGORIES: CategoryFilter[] = [
  'All',
  'Architecture',
  'Growth & Attribution',
  'ERP & Security',
  'Engagement',
];

interface FaqRowProps {
  faq: FaqItem;
  isOpen: boolean;
  onToggle: () => void;
  reducedMotion: boolean;
}

function FaqRow({ faq, isOpen, onToggle, reducedMotion }: FaqRowProps) {
  const panelRef = useRef<HTMLDivElement>(null);
  const isFirstRender = useRef(true);

  useEffect(() => {
    const el = panelRef.current;
    if (!el) return;

    if (isFirstRender.current) {
      isFirstRender.current = false;
      gsap.set(el, {
        height: isOpen ? 'auto' : 0,
        opacity: isOpen ? 1 : 0,
      });
      return;
    }

    if (reducedMotion) {
      gsap.set(el, {
        height: isOpen ? 'auto' : 0,
        opacity: isOpen ? 1 : 0,
      });
      ScrollTrigger.refresh();
      return;
    }

    const tween = isOpen
      ? gsap.fromTo(
          el,
          { height: 0, opacity: 0 },
          {
            height: 'auto',
            opacity: 1,
            duration: 0.38,
            ease: 'power2.inOut',
            onComplete: () => ScrollTrigger.refresh(),
          },
        )
      : gsap.to(el, {
          height: 0,
          opacity: 0,
          duration: 0.3,
          ease: 'power2.inOut',
          onComplete: () => ScrollTrigger.refresh(),
        });

    return () => {
      tween.kill();
    };
  }, [isOpen, reducedMotion]);

  return (
    <div className="border-b border-[rgba(229,195,156,0.14)] bg-[#0E0C0A]/45 transition-colors hover:bg-[#14110E]/75">
      <button
        type="button"
        aria-expanded={isOpen}
        aria-controls={`faq-panel-${faq.id}`}
        onClick={onToggle}
        className="flex w-full items-start justify-between gap-4 px-lg py-md text-left"
      >
        <div className="flex items-start gap-4">
          <span className="mt-1 font-mono text-xs text-[#E5C39C]">{faq.index}</span>
          <div>
            <span className="font-mono text-[10px] uppercase tracking-[0.08em] text-[#635E58]">
              {faq.category}
            </span>
            <h3 className="font-display mt-1 text-base font-semibold text-[#F5F2ED] sm:text-lg">
              {faq.question}
            </h3>
          </div>
        </div>

        <span
          aria-hidden="true"
          className={`mt-1 inline-flex h-8 w-8 shrink-0 items-center justify-center border transition-colors ${
            isOpen
              ? 'border-[#E5C39C]/60 bg-[#14110E] text-[#E5C39C]'
              : 'border-[rgba(229,195,156,0.18)] bg-[#050506] text-[#9E9890]'
          }`}
        >
          {isOpen ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
        </span>
      </button>

      <div
        id={`faq-panel-${faq.id}`}
        ref={panelRef}
        className="overflow-hidden"
        style={{ height: isOpen ? 'auto' : 0, opacity: isOpen ? 1 : 0 }}
      >
        <div className="border-t border-[rgba(229,195,156,0.1)] px-lg pt-sm pb-lg pl-14 sm:pl-16">
          <p className="text-[#9E9890]">{faq.answer}</p>
          {faq.details.length > 0 ? (
            <ul className="mt-sm space-y-1.5 border-l border-[#E5C39C]/35 pl-4">
              {faq.details.map((detail) => (
                <li key={detail} className="font-mono text-xs text-[#F5F2ED]/85">
                  {detail}
                </li>
              ))}
            </ul>
          ) : null}
        </div>
      </div>
    </div>
  );
}

export function FaqAccordion() {
  const faqs = getFaqs();
  const [selectedCategory, setSelectedCategory] = useState<CategoryFilter>('All');
  const [openId, setOpenId] = useState<string | null>(faqs[0]?.id ?? null);
  const reducedMotion = useReducedMotion();

  const visibleFaqs =
    selectedCategory === 'All'
      ? faqs
      : faqs.filter((item) => item.category === selectedCategory);

  const handleCategoryChange = (category: CategoryFilter) => {
    setSelectedCategory(category);
    window.requestAnimationFrame(() => ScrollTrigger.refresh());
  };

  return (
    <section
      id="faqs"
      className="border-b border-[rgba(229,195,156,0.14)] py-3xl"
    >
      <div className="container-platform grid grid-cols-1 gap-xl lg:grid-cols-12">
        <div className="lg:col-span-4">
          <Badge>06 // TECHNICAL FAQ</Badge>
          <h2 className="mt-md text-[#F5F2ED]">
            Engineering Clarity Before Sprint One.
          </h2>
          <p className="mt-sm text-[#9E9890]">
            Direct answers on server-side attribution, ERP integration security, Core Web Vitals,
            and code ownership.
          </p>

          <div className="mt-lg flex flex-wrap gap-2">
            {CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => handleCategoryChange(category)}
                  className={`border px-3 py-1.5 transition-colors ${
                    active
                      ? 'border-[#E5C39C] bg-[#14110E] text-[#E5C39C]'
                      : 'border-[rgba(229,195,156,0.16)] bg-[#0E0C0A] text-[#9E9890] hover:border-[rgba(229,195,156,0.4)] hover:text-[#F5F2ED]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        <div className="lg:col-span-8">
          <div className="border-t border-x border-[rgba(229,195,156,0.14)]">
            {visibleFaqs.map((faq) => (
              <FaqRow
                key={faq.id}
                faq={faq}
                isOpen={openId === faq.id}
                onToggle={() => setOpenId((prev) => (prev === faq.id ? null : faq.id))}
                reducedMotion={reducedMotion}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
