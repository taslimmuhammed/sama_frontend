'use client';

import { createElement, useEffect, useRef, useState, type CSSProperties, type HTMLAttributes, type ReactNode } from 'react';
import { cx } from '@/lib/site';

type RevealState = 'hidden' | 'in' | 'done';

/**
 * Scroll-reveal: the element renders with `data-reveal` (hidden by CSS once
 * the `js` class is on <html>), gains `is-in` when it scrolls into view, and
 * drops `data-reveal` after the transition so hover effects aren't affected.
 */
export function useReveal<T extends HTMLElement>(className?: string, enabled = true) {
  const ref = useRef<T>(null);
  const [state, setState] = useState<RevealState>('hidden');

  useEffect(() => {
    const el = ref.current;
    if (!enabled || !el) return;
    if (!('IntersectionObserver' in window)) {
      setState('in');
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        setState('in');
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [enabled]);

  useEffect(() => {
    if (state !== 'in' || !ref.current) return;
    const delay = parseFloat(getComputedStyle(ref.current).transitionDelay) || 0;
    const t = setTimeout(() => setState('done'), 1100 + delay * 1000);
    return () => clearTimeout(t);
  }, [state]);

  return {
    ref,
    isIn: state !== 'hidden',
    revealProps: enabled
      ? { className: cx(className, state !== 'hidden' && 'is-in') || undefined, 'data-reveal': state === 'done' ? undefined : '' }
      : { className },
  };
}

type RevealTag = 'div' | 'article' | 'ol' | 'p';

type RevealProps = HTMLAttributes<HTMLElement> & {
  as?: RevealTag;
  /** Transition delay, e.g. ".1s" (sets the `--d` custom property). */
  delay?: string;
  children?: ReactNode;
};

/** Renders `as` (default div) with scroll-reveal behaviour, no wrapper element. */
export function Reveal({ as = 'div', delay, className, style, children, ...rest }: RevealProps) {
  const { ref, revealProps } = useReveal<HTMLElement>(className);
  const mergedStyle: CSSProperties | undefined = delay ? { ...style, '--d': delay } : style;
  return createElement(as, { ...rest, ref, ...revealProps, style: mergedStyle }, children);
}
