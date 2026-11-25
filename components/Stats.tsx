'use client';

import { useEffect, useState } from 'react';
import { useReveal } from './Reveal';
import { DOCTORS } from '@/lib/doctors';

type StatDef = { value: number; pad?: number; suffix?: string; label: string };

const STATS: StatDef[] = [
  { value: 5, pad: 2, label: 'Service domains under one roof' },
  { value: DOCTORS.length, suffix: '+', label: 'Specialists & educators' },
  { value: 3, pad: 2, label: 'Ways to meet: clinic, video or phone' },
  { value: 100, suffix: '%', label: 'Confidential, always' },
];

const fmt = (v: number, pad = 0, suffix = '') => String(v).padStart(pad, '0') + suffix;

/** Counts up from 0 once `start` is true (eased, 1.4s). */
function CountUp({ value, pad, suffix, start }: StatDef & { start: boolean }) {
  const [shown, setShown] = useState(value);

  useEffect(() => {
    if (!start || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let frame = 0;
    const t0 = performance.now();
    const tick = (t: number) => {
      const p = Math.min(1, (t - t0) / 1400);
      setShown(Math.round(value * (1 - Math.pow(1 - p, 3))));
      if (p < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [start, value]);

  return <span className="stat__num">{fmt(shown, pad, suffix)}</span>;
}

export function Stats() {
  const { ref, isIn, revealProps } = useReveal<HTMLDivElement>('stats');
  return (
    <div ref={ref} {...revealProps}>
      {STATS.map((s) => (
        <div className="stat" key={s.label}>
          <CountUp {...s} start={isIn} />
          <span className="stat__label">{s.label}</span>
        </div>
      ))}
    </div>
  );
}
