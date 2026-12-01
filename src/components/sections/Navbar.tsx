import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowUpRight, ChevronDown, Menu, X } from 'lucide-react';
import { getNavigation } from '@/cms/repository';
import type { NavCategoryKey, NavGroup } from '@/cms/types';
import { Button } from '@/components/ui/Button';
import { LogoMark } from '@/components/ui/LogoMark';
import { useGsapContext } from '@/hooks/useGsapContext';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { gsap } from '@/lib/gsap';

interface NavbarProps {
  onOpenDiagnostic: (sourceLabel: string) => void;
  onNavigateAnchor: (href: string) => void;
}

export function Navbar({ onOpenDiagnostic, onNavigateAnchor }: NavbarProps) {
  const nav = getNavigation();
  const [activeGroupId, setActiveGroupId] = useState<NavCategoryKey | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const mobileDrawerRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  const activeGroup: NavGroup | undefined = nav.groups.find(
    (group) => group.id === activeGroupId,
  );

  const closeMenus = useCallback(() => {
    setActiveGroupId(null);
    setMobileOpen(false);
  }, []);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        closeMenus();
      }
    };

    const handleClickOutside = (event: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(event.target as Node)) {
        setActiveGroupId(null);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [closeMenus]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  useGsapContext(
    mobileDrawerRef,
    () => {
      if (!mobileOpen || reducedMotion) return;
      gsap.fromTo(
        '.mobile-nav-stagger',
        { opacity: 0, y: 18 },
        {
          opacity: 1,
          y: 0,
          duration: 0.45,
          stagger: 0.05,
          ease: 'power3.out',
        },
      );
    },
    [mobileOpen, reducedMotion],
  );

  const handleAnchorClick = (href: string) => {
    closeMenus();
    onNavigateAnchor(href);
  };

  return (
    <header
      ref={headerRef}
      onMouseLeave={() => setActiveGroupId(null)}
      className="sticky top-0 z-[var(--z-sticky-nav)] border-b border-[rgba(229,195,156,0.14)] bg-[#050506]/85 backdrop-blur-xl"
    >
      <div className="container-platform flex h-[var(--navbar-height)] items-center justify-between gap-4">
        {/* Official Orbital A + Λ U R E X O N Lockup */}
        <a
          href="#top"
          onClick={(event) => {
            event.preventDefault();
            handleAnchorClick('#top');
          }}
          className="group inline-flex items-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E5C39C]"
        >
          <LogoMark
            size={40}
            showWordmark
            className="transition-opacity duration-200 group-hover:opacity-95"
          />
        </a>

        {/* Desktop Indexed Mega-Dropdown Triggers */}
        <nav aria-label="Primary Navigation" className="hidden items-center gap-1 lg:flex">
          {nav.groups.map((group) => {
            const isOpen = activeGroupId === group.id;
            return (
              <button
                key={group.id}
                type="button"
                aria-expanded={isOpen}
                onMouseEnter={() => setActiveGroupId(group.id)}
                onClick={() => setActiveGroupId(isOpen ? null : group.id)}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 transition-colors ${
                  isOpen
                    ? 'bg-[#14110E] text-[#E5C39C]'
                    : 'text-[#9E9890] hover:text-[#F5F2ED]'
                }`}
              >
                <span>{group.label}</span>
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform duration-200 ${
                    isOpen ? 'rotate-180 text-[#E5C39C]' : ''
                  }`}
                />
              </button>
            );
          })}
        </nav>

        {/* Primary CTA & Mobile Drawer Trigger */}
        <div className="flex items-center gap-3">
          <Button
            variant="primary"
            onClick={() => {
              closeMenus();
              onOpenDiagnostic('Navbar CTA');
            }}
            icon={<ArrowUpRight className="h-4 w-4" />}
            className="hidden sm:inline-flex !px-4 !py-2.5"
          >
            {nav.primaryCtaLabel}
          </Button>

          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center border border-[rgba(229,195,156,0.2)] bg-[#0E0C0A] text-[#F5F2ED] transition-colors hover:border-[#E5C39C] lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Desktop Mega-Dropdown Panel */}
      {activeGroup ? (
        <div className="hidden border-t border-[rgba(229,195,156,0.14)] bg-[#0E0C0A]/95 backdrop-blur-2xl lg:block">
          <div className="container-platform grid grid-cols-12 divide-x divide-[rgba(229,195,156,0.14)]">
            <div className="col-span-4 py-lg pr-lg">
              <span className="font-telemetry text-[#E5C39C]">
                MODULE // {activeGroup.label}
              </span>
              <p className="mt-xs text-[#9E9890]">{activeGroup.description}</p>
              <button
                type="button"
                onClick={() => {
                  closeMenus();
                  onOpenDiagnostic(`Mega Menu (${activeGroup.label})`);
                }}
                className="mt-md inline-flex items-center gap-1.5 text-[#E5C39C] hover:text-[#FFF8EE]"
              >
                <span>Request Architecture Audit</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </button>
            </div>

            <div className="col-span-8 grid grid-cols-2 divide-x divide-y divide-[rgba(229,195,156,0.14)]">
              {activeGroup.items.map((item) => (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={(event) => {
                    event.preventDefault();
                    handleAnchorClick(item.href);
                  }}
                  className="group flex flex-col justify-between p-md transition-colors hover:bg-[#14110E]"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs text-[#635E58] group-hover:text-[#E5C39C]">
                      {item.index}
                    </span>
                    {item.badge ? (
                      <span className="border border-[rgba(229,195,156,0.3)] bg-[#14110E] px-2 py-0.5 font-mono text-[10px] tracking-[0.08em] text-[#E5C39C]">
                        {item.badge}
                      </span>
                    ) : null}
                  </div>
                  <div className="mt-sm">
                    <div className="flex items-center justify-between text-sm font-semibold text-[#F5F2ED] group-hover:text-[#E5C39C]">
                      <span>{item.label}</span>
                      <ArrowUpRight className="h-3.5 w-3.5 opacity-0 transition-opacity group-hover:opacity-100" />
                    </div>
                    <p className="mt-1 !text-[13px] text-[#9E9890]">
                      {item.outcomeSubtitle}
                    </p>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </div>
      ) : null}

      {/* Full-Screen Staggered Mobile Drawer */}
      {mobileOpen ? (
        <div
          ref={mobileDrawerRef}
          className="fixed inset-x-0 top-[var(--navbar-height)] bottom-0 z-[var(--z-drawer)] overflow-y-auto border-t border-[rgba(229,195,156,0.14)] bg-[#050506] p-md lg:hidden"
        >
          <div className="flex flex-col gap-lg pb-2xl">
            {nav.groups.map((group) => (
              <div
                key={group.id}
                className="mobile-nav-stagger border border-[rgba(229,195,156,0.14)] bg-[#0E0C0A]"
              >
                <div className="border-b border-[rgba(229,195,156,0.14)] px-md py-xs">
                  <span className="font-telemetry text-[#E5C39C]">{group.label}</span>
                </div>
                <div className="divide-y divide-[rgba(229,195,156,0.12)]">
                  {group.items.map((item) => (
                    <a
                      key={item.id}
                      href={item.href}
                      onClick={(event) => {
                        event.preventDefault();
                        handleAnchorClick(item.href);
                      }}
                      className="flex items-start gap-3 px-md py-sm transition-colors hover:bg-[#14110E]"
                    >
                      <span className="mt-0.5 font-mono text-xs text-[#E5C39C]">
                        {item.index}
                      </span>
                      <div>
                        <div className="text-sm font-medium text-[#F5F2ED]">{item.label}</div>
                        <p className="mt-0.5 !text-[13px] text-[#9E9890]">
                          {item.outcomeSubtitle}
                        </p>
                      </div>
                    </a>
                  ))}
                </div>
              </div>
            ))}

            <div className="mobile-nav-stagger">
              <Button
                variant="primary"
                onClick={() => {
                  closeMenus();
                  onOpenDiagnostic('Mobile Drawer CTA');
                }}
                icon={<ArrowUpRight className="h-4 w-4" />}
                className="w-full"
              >
                {nav.primaryCtaLabel}
              </Button>
            </div>
          </div>
        </div>
      ) : null}
    </header>
  );
}
