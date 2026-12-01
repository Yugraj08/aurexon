import type { ReactNode } from 'react';

interface BadgeProps {
  children: ReactNode;
  pulse?: boolean;
  className?: string;
}

export function Badge({ children, pulse = false, className = '' }: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center gap-2 border border-[rgba(229,195,156,0.18)] bg-[#0E0C0A]/95 px-3 py-1 font-mono text-[11px] font-medium uppercase tracking-[0.1em] text-[#9E9890] ${className}`}
    >
      {pulse ? (
        <span className="relative flex h-2 w-2">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#E5C39C] opacity-60" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-[#E5C39C]" />
        </span>
      ) : null}
      <span>{children}</span>
    </span>
  );
}
