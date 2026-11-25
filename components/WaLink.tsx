import type { AnchorHTMLAttributes, ReactNode } from 'react';
import { waLink } from '@/lib/site';

type WaLinkProps = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href'> & {
  /** The pre-written message that opens in WhatsApp. */
  text: string;
  children: ReactNode;
};

/** A WhatsApp link with a pre-written message, opened in a new tab. */
export function WaLink({ text, children, ...rest }: WaLinkProps) {
  return (
    <a {...rest} href={waLink(text)} target="_blank" rel="noopener">
      {children}
    </a>
  );
}
