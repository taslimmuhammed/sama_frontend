'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { Icon, LogoMark } from './Icon';

const SEEN_KEY = 'sbl-nudged';

const store = {
  get(k: string) {
    try { return window.localStorage.getItem(k); } catch { return null; }
  },
  set(k: string, v: string) {
    try { window.localStorage.setItem(k, v); } catch { /* storage unavailable */ }
  },
};

/**
 * Welcome card for first-time visitors: after 7s, if they haven't scrolled down
 * to the check-in yet, point them to it. Shown at most once per browser.
 */
export function Nudge() {
  const [hidden, setHidden] = useState(true);
  const [visible, setVisible] = useState(false);
  const open = useRef(false);
  const hideTimer = useRef<number | undefined>(undefined);

  const hide = useCallback(() => {
    if (!open.current) return;
    open.current = false;
    setVisible(false);
    hideTimer.current = window.setTimeout(() => setHidden(true), 500);
  }, []);

  useEffect(() => {
    if (store.get(SEEN_KEY)) return;
    let raf = 0;
    const show = window.setTimeout(() => {
      const feel = document.getElementById('feel');
      if (!feel || window.scrollY > feel.offsetTop - 300 || document.body.classList.contains('menu-open')) return;
      open.current = true;
      setHidden(false);
      raf = window.requestAnimationFrame(() => {
        raf = window.requestAnimationFrame(() => setVisible(true));
      });
      store.set(SEEN_KEY, '1');
    }, 7000);

    const onScroll = () => {
      const feel = document.getElementById('feel');
      if (open.current && feel && window.scrollY > feel.offsetTop - 200) hide();
    };
    window.addEventListener('scroll', onScroll, { passive: true });

    return () => {
      window.clearTimeout(show);
      window.clearTimeout(hideTimer.current);
      window.cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
    };
  }, [hide]);

  return (
    <div className={visible ? 'nudge is-visible' : 'nudge'} id="nudge" role="dialog" aria-label="Welcome" hidden={hidden}>
      <span className="nudge__mark"><LogoMark /></span>
      <div>
        <p className="nudge__title">New here? Welcome.</p>
        <p>Not sure where to start? Tell us how you&apos;re feeling and we&apos;ll guide you.</p>
        <a href="#feel" className="nudge__link" onClick={hide}>Start the check-in <Icon name="arrow" /></a>
      </div>
      <button type="button" className="nudge__close" aria-label="Dismiss" onClick={hide}>
        <Icon name="x" />
      </button>
    </div>
  );
}
