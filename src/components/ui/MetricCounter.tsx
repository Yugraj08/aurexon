import { useRef, useState } from 'react';
import { gsap } from '@/lib/gsap';
import { useGsapContext } from '@/hooks/useGsapContext';
import { useReducedMotion } from '@/hooks/useReducedMotion';

interface MetricCounterProps {
  target: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  className?: string;
}

export function MetricCounter({
  target,
  decimals = 0,
  prefix = '',
  suffix = '',
  className = '',
}: MetricCounterProps) {
  const containerRef = useRef<HTMLSpanElement>(null);
  const reducedMotion = useReducedMotion();
  const [displayValue, setDisplayValue] = useState<string>(() =>
    reducedMotion ? target.toFixed(decimals) : (0).toFixed(decimals),
  );

  useGsapContext(
    containerRef,
    () => {
      if (reducedMotion) {
        setDisplayValue(target.toFixed(decimals));
        return;
      }

      const counterState = { value: 0 };
      gsap.to(counterState, {
        value: target,
        duration: 1.4,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 85%',
          once: true,
        },
        onUpdate: () => {
          setDisplayValue(counterState.value.toFixed(decimals));
        },
      });
    },
    [target, decimals, reducedMotion],
  );

  return (
    <span ref={containerRef} className={className}>
      {prefix}
      {displayValue}
      {suffix}
    </span>
  );
}
