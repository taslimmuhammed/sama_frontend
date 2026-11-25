'use client';

import { useState, type FormEvent } from 'react';
import { Icon } from './Icon';
import { Reveal, useReveal } from './Reveal';
import { useSite } from './SiteProvider';
import { WaLink } from './WaLink';
import { CLINIC, WA_TEXT, cx, mailLink, waLink } from '@/lib/site';

const TOPICS = [
  'Appointment',
  'Mental Health & Counselling',
  'Child Development & Learning Support',
  'Learning Support Hub',
  'Parenting & Educational Programmes',
  'Corporate Wellness',
  'Better Life Academy',
];

function ContactForm() {
  const { toast } = useSite();
  const [errors, setErrors] = useState<{ name?: boolean; msg?: boolean }>({});
  const { ref, revealProps } = useReveal<HTMLFormElement>('contact-form');

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const get = (n: string) => (form.elements.namedItem(n) as HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement).value;
    const name = get('cname').trim();
    const msg = get('cmsg').trim();
    const next = { name: name.length < 2, msg: msg.length < 3 };
    setErrors(next);
    if (next.name || next.msg) {
      form.querySelector<HTMLElement>(next.name ? '#cName' : '#cMsg')?.focus();
      return;
    }

    const contact = get('ccontact').trim();
    const topic = get('ctopic');
    const text = [
      `Hello ${CLINIC.name},`,
      '',
      msg,
      '',
      `Name: ${name}`,
      contact ? `Contact: ${contact}` : null,
      topic ? `Topic: ${topic}` : null,
    ]
      .filter((l) => l !== null)
      .join('\n');

    const submitter = (e.nativeEvent as SubmitEvent).submitter as HTMLButtonElement | null;
    if (submitter?.value === 'mail') {
      window.location.href = mailLink(`Website enquiry${topic ? `: ${topic}` : ''}`, text);
      toast('Opening your email app…');
    } else {
      window.open(waLink(text), '_blank', 'noopener');
      toast('Opening WhatsApp…');
    }
  };

  return (
    <form ref={ref} {...revealProps} id="contactForm" noValidate style={{ '--d': '.1s' }} onSubmit={onSubmit}>
      <h3>Send us a message</h3>
      <p className="contact-form__hint">Your message opens in WhatsApp or your email app, ready to send.</p>
      <div className="field-row">
        <div className={cx('field', errors.name && 'is-invalid')}>
          <label className="field__label" htmlFor="cName">Your name</label>
          <input id="cName" name="cname" autoComplete="name" onInput={() => setErrors((e) => ({ ...e, name: false }))} />
          <span className="error">Please tell us your name.</span>
        </div>
        <div className="field">
          <label className="field__label" htmlFor="cContact">Phone or email <small>(optional)</small></label>
          <input id="cContact" name="ccontact" autoComplete="email" />
        </div>
      </div>
      <div className="field">
        <label className="field__label" htmlFor="cTopic">Topic</label>
        <select id="cTopic" name="ctopic" defaultValue="">
          <option value="">General enquiry</option>
          {TOPICS.map((t) => <option key={t}>{t}</option>)}
        </select>
      </div>
      <div className={cx('field', errors.msg && 'is-invalid')}>
        <label className="field__label" htmlFor="cMsg">Message</label>
        <textarea id="cMsg" name="cmsg" rows={4} placeholder="How can we help?" onInput={() => setErrors((e) => ({ ...e, msg: false }))} />
        <span className="error">Please write a short message.</span>
      </div>
      <div className="contact-form__actions">
        <button className="btn btn--wa-solid" type="submit" value="wa"><Icon name="wa" /> Send on WhatsApp</button>
        <button className="btn btn--ghost" type="submit" value="mail"><Icon name="mail" /> Send by email</button>
      </div>
    </form>
  );
}

export function Contact() {
  return (
    <section className="section contact" id="contact">
      <div className="container">
        <Reveal className="section-head">
          <p className="eyebrow">Contact</p>
          <h2>We&apos;d love to <em>hear from you</em></h2>
          <p>A question, an appointment, or a programme for your school or workplace: reach out in whatever way feels easiest.</p>
        </Reveal>
        <div className="contact__grid">
          <Reveal className="contact__cards">
            <WaLink className="contact-card" text={WA_TEXT.general}>
              <span className="contact-card__icon contact-card__icon--wa"><Icon name="wa" /></span>
              <span><small>WhatsApp</small><strong>Chat with us</strong><span>The quickest way to reach us</span></span>
              <Icon name="arrow" className="contact-card__go" />
            </WaLink>
            <a className="contact-card" href={CLINIC.phoneHref}>
              <span className="contact-card__icon"><Icon name="phone" /></span>
              <span><small>Call</small><strong>{CLINIC.phoneDisplay}</strong><span>Speak with our team</span></span>
              <Icon name="arrow" className="contact-card__go" />
            </a>
            <a className="contact-card" href={`mailto:${CLINIC.email}`}>
              <span className="contact-card__icon contact-card__icon--mail"><Icon name="mail" /></span>
              <span><small>Email</small><strong className="contact-card__email">{CLINIC.email}</strong><span>For enquiries and documents</span></span>
              <Icon name="arrow" className="contact-card__go" />
            </a>
            <div className="contact-note">
              <Icon name="sprout" />
              <p><strong>Learning Support Hub</strong> enquiries are welcome on the same number and email.</p>
            </div>
          </Reveal>
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
