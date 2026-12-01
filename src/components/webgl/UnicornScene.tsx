import { useEffect, useState } from 'react';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { GlslShaderCanvas } from './GlslShaderCanvas';

interface UnicornSceneProps {
  projectId?: string;
  className?: string;
}

const UNICORN_CDN_URL = 'https://cdn.unicorn.studio/v1.3.2/unicornStudio.umd.js';
let unicornScriptPromise: Promise<void> | null = null;

function loadUnicornScript(): Promise<void> {
  if (typeof window === 'undefined') return Promise.reject(new Error('No window'));
  if (window.UnicornStudio) return Promise.resolve();
  if (unicornScriptPromise) return unicornScriptPromise;

  unicornScriptPromise = new Promise<void>((resolve, reject) => {
    const script = document.createElement('script');
    script.src = UNICORN_CDN_URL;
    script.async = true;
    script.onload = () => resolve();
    script.onerror = () => {
      unicornScriptPromise = null;
      reject(new Error('Unicorn Studio script failed to load.'));
    };
    document.head.appendChild(script);
  });

  return unicornScriptPromise;
}

export function UnicornScene({ projectId, className = '' }: UnicornSceneProps) {
  const effectiveProjectId = projectId ?? import.meta.env.VITE_UNICORN_PROJECT_ID;
  const reducedMotion = useReducedMotion();
  const [useFallback, setUseFallback] = useState<boolean>(!effectiveProjectId || reducedMotion);

  useEffect(() => {
    if (!effectiveProjectId || reducedMotion) {
      setUseFallback(true);
      return;
    }

    let cancelled = false;

    const bootUnicorn = async () => {
      try {
        await loadUnicornScript();
        if (!cancelled && window.UnicornStudio?.init) {
          await window.UnicornStudio.init();
          setUseFallback(false);
        }
      } catch {
        if (!cancelled) {
          setUseFallback(true);
        }
      }
    };

    void bootUnicorn();

    return () => {
      cancelled = true;
    };
  }, [effectiveProjectId, reducedMotion]);

  if (useFallback || !effectiveProjectId) {
    return <GlslShaderCanvas className={className} />;
  }

  return (
    <div
      data-us-project={effectiveProjectId}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}
    />
  );
}
