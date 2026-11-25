'use client';

import { useEffect, useState } from 'react';
import { LogoMark } from './Icon';

/**
 * Full-screen logo intro, shown once per browser session.
 * The boot script in the layout adds `show-intro` to <html> before paint;
 * without it the overlay is `display: none` and is removed straight away.
 */
export function Intro() {
  const [gone, setGone] = useState(false);

  useEffect(() => {
    if (!document.documentElement.classList.contains('show-intro')) {
      setGone(true);
      return;
    }
    const t = window.setTimeout(() => setGone(true), 2400);
    return () => window.clearTimeout(t);
  }, []);

  if (gone) return null;
  return (
    <div className="intro" aria-hidden="true">
      <div className="intro__inner">
        <LogoMark className="intro__mark" />
        <p className="intro__word">Sema<small>Better Life</small></p>
      </div>
    </div>
  );
}
