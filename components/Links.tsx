'use client';

import type { AnchorHTMLAttributes, ReactNode } from 'react';
import { useSite } from './SiteProvider';
import { useReveal } from './Reveal';

type BookLinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  /** Service domain to pre-select; '' selects "Not sure yet". */
  domain?: string;
  /** Apply the scroll-reveal effect to this link. */
  reveal?: boolean;
  delay?: string;
  children: ReactNode;
};

/** A link to #book that pre-fills the booking form with a service. */
export function BookLink({ domain, reveal = false, delay, className, style, children, ...rest }: BookLinkProps) {
  const { book } = useSite();
  const { ref, revealProps } = useReveal<HTMLAnchorElement>(className, reveal);
  return (
    <a
      {...rest}
      ref={ref}
      {...revealProps}
      style={delay ? { ...style, '--d': delay } : style}
      href="#book"
      onClick={(e) => {
        e.preventDefault();
        book({ domain });
      }}
    >
      {children}
    </a>
  );
}
