import { useEffect, useState } from 'react';
import type { GlobalOfficeHub } from '@/cms/types';

export interface LiveOfficeClock extends GlobalOfficeHub {
  formattedTime: string;
  formattedDate: string;
}

function formatHubClock(office: GlobalOfficeHub, now: Date): LiveOfficeClock {
  const timeFormatter = new Intl.DateTimeFormat('en-GB', {
    timeZone: office.timeZone,
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  });

  const dateFormatter = new Intl.DateTimeFormat('en-US', {
    timeZone: office.timeZone,
    weekday: 'short',
    month: 'short',
    day: '2-digit',
  });

  return {
    ...office,
    formattedTime: timeFormatter.format(now),
    formattedDate: dateFormatter.format(now),
  };
}

export function useTimezoneClocks(offices: GlobalOfficeHub[]): LiveOfficeClock[] {
  const [clocks, setClocks] = useState<LiveOfficeClock[]>(() => {
    const now = new Date();
    return offices.map((office) => formatHubClock(office, now));
  });

  useEffect(() => {
    const tick = () => {
      const now = new Date();
      setClocks(offices.map((office) => formatHubClock(office, now)));
    };

    tick();
    const intervalId = window.setInterval(tick, 1000);
    return () => window.clearInterval(intervalId);
  }, [offices]);

  return clocks;
}
