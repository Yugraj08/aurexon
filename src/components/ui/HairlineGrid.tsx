import type { ReactNode } from 'react';

interface HairlineGridProps {
  children: ReactNode;
  className?: string;
  showCrosshairs?: boolean;
}

export function HairlineGrid({
  children,
  className = '',
  showCrosshairs = true,
}: HairlineGridProps) {
  return (
    <div className={`relative border border-[rgba(229,195,156,0.14)] ${className}`}>
      {showCrosshairs ? (
        <>
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -top-[7px] -left-[4px] font-mono text-[11px] leading-none text-[#E5C39C]/35 select-none"
          >
            +
          </span>
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -top-[7px] -right-[4px] font-mono text-[11px] leading-none text-[#E5C39C]/35 select-none"
          >
            +
          </span>
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-[7px] -left-[4px] font-mono text-[11px] leading-none text-[#E5C39C]/35 select-none"
          >
            +
          </span>
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-[7px] -right-[4px] font-mono text-[11px] leading-none text-[#E5C39C]/35 select-none"
          >
            +
          </span>
        </>
      ) : null}
      {children}
    </div>
  );
}
