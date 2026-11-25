'use client';

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';

/** `domain: ''` means "Not sure yet". */
export type BookingRequest = { domain?: string; doctorId?: string };
type BookingHandler = (req: BookingRequest) => void;

type SiteContextValue = {
  toast: (msg: string) => void;
  /** Jump to the booking form, pre-filled with a service and/or specialist. */
  book: (req: BookingRequest) => void;
  /** Used by the booking form to receive `book()` calls. */
  registerBooking: (fn: BookingHandler) => () => void;
};

const SiteContext = createContext<SiteContextValue | null>(null);

export function useSite() {
  const ctx = useContext(SiteContext);
  if (!ctx) throw new Error('useSite must be used inside <SiteProvider>');
  return ctx;
}

export function SiteProvider({ children }: { children: ReactNode }) {
  const [toastMsg, setToastMsg] = useState('');
  const [toastVisible, setToastVisible] = useState(false);
  const toastTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const bookingHandler = useRef<BookingHandler | null>(null);

  const toast = useCallback((msg: string) => {
    setToastMsg(msg);
    setToastVisible(true);
    clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToastVisible(false), 2600);
  }, []);

  const book = useCallback((req: BookingRequest) => bookingHandler.current?.(req), []);

  const registerBooking = useCallback((fn: BookingHandler) => {
    bookingHandler.current = fn;
    return () => {
      if (bookingHandler.current === fn) bookingHandler.current = null;
    };
  }, []);

  // A gentle confirmation whenever any WhatsApp link is opened.
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const target = e.target as Element | null;
      if (target?.closest?.('a[href^="https://wa.me/"]')) toast('Opening WhatsApp…');
    };
    document.addEventListener('click', onClick);
    return () => {
      document.removeEventListener('click', onClick);
      clearTimeout(toastTimer.current);
    };
  }, [toast]);

  const value = useMemo(() => ({ toast, book, registerBooking }), [toast, book, registerBooking]);

  return (
    <SiteContext.Provider value={value}>
      {children}
      <div className={toastVisible ? 'toast is-visible' : 'toast'} role="status" aria-live="polite">
        {toastMsg}
      </div>
    </SiteContext.Provider>
  );
}
