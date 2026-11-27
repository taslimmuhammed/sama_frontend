'use client';

import { useEffect, useRef, useState } from 'react';
import { Icon, LogoMark, type IconName } from './Icon';
import { WaLink } from './WaLink';
import { WA_TEXT } from '@/lib/site';

const SERVICE_LINKS: Array<{ href: string; tone: string; icon: IconName; title: string; sub: string; mobile?: string }> = [
  { href: '#service-mental', tone: 'mental', icon: 'chat', title: 'Mental Health & Counselling', sub: 'Therapy for every stage of life' },
  { href: '#service-child', tone: 'child', icon: 'sprout', title: 'Child Development & Learning', sub: 'Special education & support' },
  { href: '#service-corporate', tone: 'corporate', icon: 'briefcase', title: 'Corporate Wellness', sub: 'Healthier minds, stronger teams' },
  { href: '#service-parenting', tone: 'parenting', icon: 'users', title: 'Parenting & Education', sub: 'Parents, teens, teachers & careers' },
  { href: '#service-academy', tone: 'academy', icon: 'cap', title: 'Better Life Academy', sub: 'Courses & training' },
];

const MAIN_LINKS = [
  { href: '#learning', label: 'Learning Hub' },
  { href: '#specialists', label: 'Specialists' },
  { href: '#academy', label: 'Academy' },
  { href: '#contact', label: 'Contact' },
];

const MOBILE_LINKS_AFTER = [
  { href: '#learning', label: 'Learning Support Hub' },
  { href: '#specialists', label: 'Our specialists' },
  { href: '#academy', label: 'Academy & corporate' },
  { href: '#faq', label: 'FAQ' },
  { href: '#contact', label: 'Contact' },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [megaClosed, setMegaClosed] = useState(false);
  const [activeId, setActiveId] = useState('');
  const progressRef = useRef<HTMLSpanElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const triggerRef = useRef<HTMLAnchorElement>(null);

  /* Sticky header style + reading progress bar */
  useEffect(() => {
    let ticking = false;
    const update = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (progressRef.current) progressRef.current.style.transform = `scaleX(${max > 0 ? Math.min(1, y / max) : 0})`;
      ticking = false;
    };
    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(update);
        ticking = true;
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    update();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  /* Mobile menu: lock page scroll, close on Escape or when the desktop nav appears */
  useEffect(() => {
    document.body.classList.toggle('menu-open', menuOpen);
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMenuOpen(false);
        toggleRef.current?.focus();
      }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [menuOpen]);

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1081px)');
    const onChange = (e: MediaQueryListEvent) => e.matches && setMenuOpen(false);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  /* Highlight the nav link for the section in view */
  useEffect(() => {
    if (!('IntersectionObserver' in window)) return;
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((en) => en.isIntersecting && setActiveId(en.target.id)),
      { rootMargin: '-45% 0px -50% 0px' },
    );
    document.querySelectorAll('main section[id]').forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  const linkClass = (href: string) => (href === `#${activeId}` ? 'is-active' : undefined);

  return (
    <>
      <div className="progress" aria-hidden="true">
        <span ref={progressRef} />
      </div>

      <header className={scrolled ? 'site-header is-scrolled' : 'site-header'} id="header">
        <div className="container nav">
          <a className="brand" href="#top" aria-label="Sama Better Life, back to top">
            <LogoMark className="brand__mark" />
            <span className="brand__text">
              <span className="brand__name">Sama</span>
              <span className="brand__sub">Better Life</span>
            </span>
          </a>

          <nav className="nav__links" aria-label="Main">
            <a href="#about" className={linkClass('#about')}>About</a>
            <div
              className="nav__item"
              onMouseLeave={() => setMegaClosed(false)}
              onFocus={() => setMegaClosed(false)}
              onKeyDown={(e) => {
                if (e.key === 'Escape') {
                  setMegaClosed(true);
                  triggerRef.current?.focus();
                }
              }}
            >
              <a href="#services" ref={triggerRef} className={linkClass('#services') ? 'nav__trigger is-active' : 'nav__trigger'}>
                Services <Icon name="chev" />
              </a>
              <div
                className={megaClosed ? 'mega is-closed' : 'mega'}
                onClick={(e) => {
                  // Close the dropdown after a choice, until the pointer leaves it
                  if (!(e.target as Element).closest('a')) return;
                  setMegaClosed(true);
                  (document.activeElement as HTMLElement | null)?.blur();
                }}
              >
                <div className="mega__inner">
                  {SERVICE_LINKS.map((s) => (
                    <a key={s.href} className="mega__link" href={s.href} data-tone={s.tone}>
                      <span className="mega__icon"><Icon name={s.icon} /></span>
                      <span><strong>{s.title}</strong><small>{s.sub}</small></span>
                    </a>
                  ))}
                  <a className="mega__link mega__link--help" href="#feel" data-tone="neutral">
                    <span className="mega__icon"><Icon name="compass" /></span>
                    <span><strong>Not sure where to start?</strong><small>Take the 10-second check-in</small></span>
                  </a>
                </div>
              </div>
            </div>
            {MAIN_LINKS.map((l) => (
              <a key={l.href} href={l.href} className={linkClass(l.href)}>{l.label}</a>
            ))}
          </nav>

          <div className="nav__actions">
            <WaLink className="nav__wa" text={WA_TEXT.general} aria-label="Chat with us on WhatsApp">
              <Icon name="wa" />
            </WaLink>
            <a className="btn btn--primary btn--sm nav__cta" href="#book">
              Book<span className="hide-sm" style={{ marginLeft: '-.25em' }}>appointment</span>
            </a>
            <button
              ref={toggleRef}
              className="nav__toggle"
              id="navToggle"
              type="button"
              aria-expanded={menuOpen}
              aria-controls="mobileMenu"
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              onClick={() => setMenuOpen((o) => !o)}
            >
              <span /><span />
            </button>
          </div>
        </div>

        <div
          className="mobile-menu"
          id="mobileMenu"
          inert={!menuOpen}
          onClick={(e) => {
            if ((e.target as Element).closest('a')) setMenuOpen(false);
          }}
        >
          <nav className="container mobile-menu__links" aria-label="Mobile">
            <a href="#about">About us <Icon name="arrow" /></a>
            <a href="#services">Services <Icon name="arrow" /></a>
            <div className="mobile-menu__sub" aria-label="Our services">
              {SERVICE_LINKS.map((s) => (
                <a key={s.href} href={s.href} data-tone={s.tone}><Icon name={s.icon} />{s.title}</a>
              ))}
            </div>
            {MOBILE_LINKS_AFTER.map((l) => (
              <a key={l.href} href={l.href}>{l.label} <Icon name="arrow" /></a>
            ))}
          </nav>
          <div className="container mobile-menu__cta">
            <a className="btn btn--primary btn--lg btn--block" href="#book">Book an appointment</a>
            <WaLink className="btn btn--wa btn--lg btn--block" text={WA_TEXT.general}>
              <Icon name="wa" /> Chat on WhatsApp
            </WaLink>
            <p className="mobile-menu__note">“Healing begins when you feel heard.”</p>
          </div>
        </div>
      </header>
    </>
  );
}
