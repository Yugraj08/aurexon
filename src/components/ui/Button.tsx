import type { ButtonHTMLAttributes, ReactNode } from 'react';

export type ButtonVariant = 'primary' | 'outline' | 'ghost' | 'mono';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  children: ReactNode;
  icon?: ReactNode;
}

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    'bg-gradient-to-r from-[#B8895A] via-[#E5C39C] to-[#FFF8EE] text-[#050506] border border-[#E5C39C]/80 hover:brightness-105 shadow-[0_0_28px_-8px_rgba(229,195,156,0.45)]',
  outline:
    'bg-[#0E0C0A]/90 text-[#F5F2ED] border border-[rgba(229,195,156,0.22)] hover:border-[rgba(229,195,156,0.55)] hover:bg-[#14110E]',
  ghost:
    'bg-transparent text-[#9E9890] hover:text-[#F5F2ED] hover:bg-[#14110E]/70 border border-transparent',
  mono:
    'bg-[#14110E] text-[#E5C39C] font-mono uppercase border border-[rgba(229,195,156,0.3)] hover:border-[#E5C39C] hover:text-[#FFF8EE]',
};

export function Button({
  variant = 'primary',
  children,
  icon,
  className = '',
  type = 'button',
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={`inline-flex items-center justify-center gap-2.5 px-5 py-3 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E5C39C] focus-visible:ring-offset-2 focus-visible:ring-offset-[#050506] disabled:opacity-50 disabled:pointer-events-none ${VARIANT_CLASSES[variant]} ${className}`}
      {...props}
    >
      <span>{children}</span>
      {icon ? <span className="shrink-0">{icon}</span> : null}
    </button>
  );
}
