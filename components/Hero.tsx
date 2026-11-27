import { Fragment } from 'react';
import { Icon, LogoMark } from './Icon';
import { WaLink } from './WaLink';
import { WA_TEXT } from '@/lib/site';

const TITLE_WORDS = ['Healing', 'begins', 'when', 'you'];

export function Hero() {
  return (
    <section className="hero" id="top">
      <div className="hero__bg" aria-hidden="true" />
      <div className="container hero__grid">
        <div className="hero__copy">
          <p className="hero__eyebrow" data-hero="" style={{ '--d': '.05s' }}>
            <span className="pulse-dot" /> Psychology · Counselling · Learning Support
          </p>
          <h1 className="hero__title">
            {TITLE_WORDS.map((w, i) => (
              <Fragment key={w}>
                <span className="w" style={{ '--i': i }}>{w}</span>{' '}
              </Fragment>
            ))}
            <em className="hl w" style={{ '--i': 4 }}>
              feel heard.
              <svg className="hl__line" viewBox="0 0 300 20" preserveAspectRatio="none" aria-hidden="true">
                <path pathLength={1} d="M4 14C60 5 120 4 170 9s90 10 126-3" />
              </svg>
            </em>
          </h1>
          <p className="hero__lead" data-hero="" style={{ '--d': '.55s' }}>
            Sama Better Life is one caring place for mental health, counselling, child development, parenting, education and
            personal growth, with professionals who listen first.
          </p>
          <div className="hero__cta" data-hero="" style={{ '--d': '.7s' }}>
            <a href="#book" className="btn btn--primary btn--lg">
              Book a consultation <Icon name="arrow" className="icon--arrow" />
            </a>
            <WaLink className="btn btn--wa btn--lg" text={WA_TEXT.general}>
              <Icon name="wa" /> Chat on WhatsApp
            </WaLink>
          </div>
          <ul className="hero__trust" data-hero="" style={{ '--d': '.85s' }}>
            <li><Icon name="shield" /> Fully confidential</li>
            <li><Icon name="video" /> In-clinic &amp; online</li>
            <li><Icon name="users" /> Children · Teens · Adults · Families</li>
          </ul>
        </div>

        <div className="hero__visual" aria-hidden="true">
          <div className="ripples"><span /><span /><span /></div>
          <div className="blob" />
          <span className="spark spark--1" />
          <span className="spark spark--2" />
          <LogoMark className="hero__mark" />

          <div className="float-card fc-1">
            <span className="fc-icon"><Icon name="shield" /></span>
            <span><strong>Safe &amp; confidential</strong><small>A judgement-free space</small></span>
          </div>
          <div className="float-card fc-2">
            <span className="fc-avatar"><LogoMark /></span>
            <span>
              <strong>I&apos;m here to listen.</strong>
              <span className="typing"><i /><i /><i /></span>
            </span>
          </div>
          <div className="float-card fc-3">
            <span className="mini-breath" />
            <span><strong>Take a slow breath</strong><small>You&apos;ve already taken the first step</small></span>
          </div>
        </div>
      </div>
      <a className="scroll-cue" href="#services" aria-label="Scroll to explore"><span /></a>
    </section>
  );
}

const MARQUEE_ITEMS = [
  'Anxiety', 'Low mood', 'Stress & burnout', 'Relationships', 'Parenting', 'Learning differences',
  'Behaviour support', 'Exam pressure', 'Career choices', 'Self-esteem', 'Grief & change',
];

export function Marquee() {
  const group = MARQUEE_ITEMS.map((t) => (
    <Fragment key={t}>
      <span>{t}</span>
      <i>✦</i>
    </Fragment>
  ));
  return (
    <div className="marquee-wrap">
      <div className="marquee" aria-label="Some of the things we help with">
        <div className="marquee__track">
          <div className="marquee__group">{group}</div>
          <div className="marquee__group" aria-hidden="true">{group}</div>
        </div>
      </div>
    </div>
  );
}
