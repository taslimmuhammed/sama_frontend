'use client';

import { useEffect, useState } from 'react';
import { Icon } from './Icon';
import { Nudge } from './Nudge';
import { WaLink } from './WaLink';
import { WA_TEXT } from '@/lib/site';

/** "Back to top" button, shown after scrolling past ~1.2 screens. */
export function ToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > window.innerHeight * 1.2);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <button
      type="button"
      className={visible ? 'to-top is-visible' : 'to-top'}
      id="toTop"
      aria-label="Back to top"
      onClick={() => {
        const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
      }}
    >
      <Icon name="arrow-up" />
    </button>
  );
}

/** The current year: `fallback` is the year at build time, refreshed in the browser. */
export function CurrentYear({ fallback }: { fallback: number }) {
  const [year, setYear] = useState<number | null>(null);
  useEffect(() => setYear(new Date().getFullYear()), []);
  return <span id="year">{year ?? fallback}</span>;
}

export function FloatingActions() {
  return (
    <>
      <ToTop />
      <WaLink className="fab-wa" text={WA_TEXT.general} aria-label="Chat with us on WhatsApp">
        <Icon name="wa" /><span className="fab-wa__label">Chat with us</span>
      </WaLink>
      <Nudge />
    </>
  );
}
