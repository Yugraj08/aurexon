import { ArrowUpRight } from 'lucide-react';
import { getNavigation, getOffices } from '@/cms/repository';
import { Button } from '@/components/ui/Button';
import { HairlineGrid } from '@/components/ui/HairlineGrid';
import { LogoMark } from '@/components/ui/LogoMark';
import { useTimezoneClocks } from '@/hooks/useTimezoneClocks';

interface FooterProps {
  onOpenDiagnostic: (sourceLabel: string) => void;
  onNavigateAnchor: (href: string) => void;
}

export function Footer({ onOpenDiagnostic, onNavigateAnchor }: FooterProps) {
  const offices = getOffices();
  const nav = getNavigation();
  const liveClocks = useTimezoneClocks(offices);
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#050506] pt-3xl pb-xl">
      <div className="container-platform">
        {/* Top Conversion & Brand Row */}
        <div className="grid grid-cols-1 gap-xl border-b border-[rgba(229,195,156,0.14)] pb-2xl lg:grid-cols-12">
          <div className="lg:col-span-5">
            <LogoMark size={44} showWordmark appIconFrame />

            <p className="mt-md max-w-md text-[#9E9890]">
              Engineering connected B2B LinkedIn &amp; Meta acquisition engines, sub-second custom
              web platforms, and automated ERP back-offices for high-velocity brands.
            </p>

            <div className="mt-lg">
              <Button
                variant="primary"
                onClick={() => onOpenDiagnostic('Footer Audit CTA')}
                icon={<ArrowUpRight className="h-4 w-4" />}
              >
                BOOK A SYSTEM AUDIT
              </Button>
            </div>
          </div>

          {/* Dynamic CMS Navigation Columns */}
          <div className="grid grid-cols-2 gap-lg sm:grid-cols-4 lg:col-span-7">
            {nav.groups.map((group) => (
              <div key={group.id}>
                <h3 className="font-telemetry mb-sm text-[#F5F2ED]">{group.label}</h3>
                <ul className="space-y-2.5">
                  {group.items.map((item) => (
                    <li key={item.id}>
                      <a
                        href={item.href}
                        onClick={(event) => {
                          event.preventDefault();
                          onNavigateAnchor(item.href);
                        }}
                        className="group inline-flex items-baseline gap-2 text-xs text-[#9E9890] transition-colors hover:text-[#E5C39C]"
                      >
                        <span className="font-mono text-[10px] text-[#635E58] group-hover:text-[#E5C39C]">
                          {item.index}
                        </span>
                        <span>{item.label}</span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Multi-Hub Live Timezone Clock Matrix */}
        <div className="py-2xl">
          <div className="mb-md flex flex-wrap items-center justify-between gap-2">
            <span className="font-telemetry text-[#635E58]">
              GLOBAL DELIVERY NODES // LIVE TELEMETRY CLOCKS
            </span>
            <span className="inline-flex items-center gap-2 font-mono text-[11px] text-[#E5C39C]">
              <span className="h-2 w-2 rounded-full bg-[#E5C39C]" />
              <span>ALL HUBS OPERATIONAL</span>
            </span>
          </div>

          <HairlineGrid className="bg-[#0E0C0A]/75">
            <div className="grid grid-cols-1 divide-y divide-[rgba(229,195,156,0.14)] sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4">
              {liveClocks.map((hub, idx) => (
                <div
                  key={hub.id}
                  className={`flex flex-col justify-between p-lg ${
                    idx % 2 === 1 ? 'sm:border-l sm:border-[rgba(229,195,156,0.14)]' : ''
                  } ${idx > 0 ? 'lg:border-l lg:border-[rgba(229,195,156,0.14)]' : ''} ${
                    idx >= 2
                      ? 'sm:border-t sm:border-[rgba(229,195,156,0.14)] lg:border-t-0'
                      : ''
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[10px] uppercase tracking-[0.08em] text-[#E5C39C]">
                      {hub.status}
                    </span>
                    <span className="border border-[rgba(229,195,156,0.16)] bg-[#050506] px-2 py-0.5 font-mono text-[10px] text-[#635E58]">
                      {hub.regionCode} // {hub.tzLabel}
                    </span>
                  </div>

                  <div className="my-md">
                    <div className="font-mono text-2xl font-medium tracking-wider text-[#F5F2ED] tabular-nums">
                      {hub.formattedTime}
                    </div>
                    <div className="mt-1 font-mono text-[11px] text-[#635E58]">
                      {hub.formattedDate}
                    </div>
                  </div>

                  <div className="border-t border-[rgba(229,195,156,0.14)] pt-sm">
                    <div className="font-display text-sm font-semibold text-[#F5F2ED]">
                      {hub.city}, {hub.country}
                    </div>
                    <div className="mt-0.5 font-mono text-[10px] text-[#635E58]">
                      {hub.coordinates}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </HairlineGrid>
        </div>

        {/* Bottom Legal & System Telemetry Bar */}
        <div className="flex flex-col items-start justify-between gap-4 border-t border-[rgba(229,195,156,0.14)] pt-lg font-mono text-[11px] text-[#635E58] sm:flex-row sm:items-center">
          <div>
            © {currentYear} AUREXON TECHNOLOGIES. ALL RIGHTS RESERVED.
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <span>BUILD · INNOVATE · GROW</span>
            <span className="text-[#E5C39C]">SYSTEM STATUS: 99.98% SLA</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
