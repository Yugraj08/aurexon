import { useCallback, useState } from 'react';

export interface DiagnosticPrefill {
  sourceLabel?: string;
  suggestedTrack?: string;
}

export function useDiagnosticDrawer() {
  const [isOpen, setIsOpen] = useState(false);
  const [prefill, setPrefill] = useState<DiagnosticPrefill>({});

  const openDrawer = useCallback((options: DiagnosticPrefill = {}) => {
    setPrefill(options);
    setIsOpen(true);
  }, []);

  const closeDrawer = useCallback(() => {
    setIsOpen(false);
  }, []);

  return {
    isOpen,
    prefill,
    openDrawer,
    closeDrawer,
  };
}
