'use client';

import { useCallback, useEffect, useRef, useState, type FormEvent, type KeyboardEvent } from 'react';
import { Icon, LogoMark, type IconName } from './Icon';
import { Reveal, useReveal } from './Reveal';
import { useSite, type BookingRequest } from './SiteProvider';
import { WaLink } from './WaLink';
import { DOCTORS, type Doctor } from '@/lib/doctors';
import { DOMAINS, isDomainKey } from '@/lib/domains';
import { CLINIC, WA_TEXT, cx, mailLink, waLink } from '@/lib/site';

/* ---------- Static options ---------- */
const SERVICES: Array<{ value: string; domain: string; tone: string; icon: IconName; title: string; sub: string }> = [
  { value: 'Mental Health & Counselling', domain: 'mental', tone: 'mental', icon: 'chat', title: 'Mental Health & Counselling', sub: 'Individual, couples & family therapy' },
  { value: 'Child Development & Learning Support', domain: 'child', tone: 'child', icon: 'sprout', title: 'Child Development & Learning', sub: 'Special education & developmental support' },
  { value: 'Parenting & Educational Programmes', domain: 'parenting', tone: 'parenting', icon: 'users', title: 'Parenting & Education', sub: 'Parenting, teens, career & teacher guidance' },
  { value: 'Corporate Wellness', domain: 'corporate', tone: 'corporate', icon: 'briefcase', title: 'Corporate Wellness', sub: 'Programmes for your organisation' },
  { value: 'Better Life Academy', domain: 'academy', tone: 'academy', icon: 'cap', title: 'Better Life Academy', sub: 'Courses & professional training' },
  { value: 'Not sure yet, please guide me', domain: '', tone: 'neutral', icon: 'compass', title: 'Not sure yet', sub: "We'll help you find the right support" },
];

const MODES: Array<{ value: string; icon: IconName; label: string }> = [
  { value: 'In-clinic', icon: 'pin', label: 'In-clinic' },
  { value: 'Online (video)', icon: 'video', label: 'Online' },
  { value: 'Phone call', icon: 'phone', label: 'Phone' },
];

const TIMES = [
  { value: 'Morning (before 12 PM)', title: 'Morning', sub: 'before 12 PM' },
  { value: 'Afternoon (12 – 4 PM)', title: 'Afternoon', sub: '12 – 4 PM' },
  { value: 'Evening (after 4 PM)', title: 'Evening', sub: 'after 4 PM' },
];

const ATTENDEES = ['Myself', 'My child', 'My teenager', 'My partner and me', 'My family', 'My organisation / team', 'Someone else'];

/* ---------- Helpers ---------- */
const isoDate = (d: Date) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;

const fmtDate = (v: string) => {
  if (!v) return '';
  const d = new Date(`${v}T00:00:00`);
  return isNaN(d.getTime())
    ? v
    : d.toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' });
};

const prefersReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const headerHeight = () => document.getElementById('header')?.offsetHeight ?? 0;

type Fields = {
  domain: string | null; // null = nothing chosen, '' = "Not sure yet"
  doctorId: string;
  mode: string;
  date: string;
  time: string;
  name: string;
  phone: string;
  attendee: string;
  firstVisit: boolean;
  note: string;
};

const EMPTY: Fields = {
  domain: null,
  doctorId: '',
  mode: 'In-clinic',
  date: '',
  time: '',
  name: '',
  phone: '',
  attendee: 'Myself',
  firstVisit: true,
  note: '',
};

type ErrorKey = 'service' | 'date' | 'time' | 'name' | 'phone';
type Errors = Partial<Record<ErrorKey, string | true>>;

function bookingMessage(f: Fields) {
  const doc = DOCTORS.find((d) => d.id === f.doctorId);
  const service = SERVICES.find((s) => s.domain === f.domain)?.value ?? '';
  const data = {
    service,
    doctor: doc ? `${doc.name} (${doc.role})` : 'No preference',
    mode: f.mode,
    date: fmtDate(f.date),
    time: f.time,
    name: f.name.trim(),
    phone: f.phone.trim(),
    attendee: f.attendee,
  };
  const lines = [
    `Hello ${CLINIC.name}, I'd like to request an appointment.`,
    '',
    `• Service: ${data.service}`,
    `• Specialist: ${data.doctor}`,
    `• Session type: ${data.mode}`,
    `• Preferred date: ${data.date}`,
    `• Preferred time: ${data.time}`,
    '',
    `• Name: ${data.name}`,
    `• Phone: ${data.phone}`,
    `• Session for: ${data.attendee}`,
    `• First visit: ${f.firstVisit ? 'Yes' : 'No'}`,
  ];
  if (f.note.trim()) lines.push('', `Note: ${f.note.trim()}`);
  lines.push('', 'Please confirm an available slot. Thank you!');
  return { data, message: lines.join('\n') };
}

/* ---------- Component ---------- */
export function Booking() {
  const { registerBooking } = useSite();
  const [step, setStep] = useState(1);
  const [sent, setSent] = useState(false);
  const [f, setF] = useState<Fields>(EMPTY);
  const [errors, setErrors] = useState<Errors>({});
  const [shaking, setShaking] = useState(0);
  const [dateRange, setDateRange] = useState<{ min: string; max: string }>({ min: '', max: '' });
  const [sentAt, setSentAt] = useState('');

  const { ref: formRef, revealProps } = useReveal<HTMLFormElement>(cx('booking', sent && 'is-sent'));
  const stepRefs = useRef<Array<HTMLElement | null>>([]);
  const successRef = useRef<HTMLHeadingElement>(null);
  const pendingFocus = useRef(false);
  const domainRef = useRef<string | null>(null);
  domainRef.current = f.domain;

  // Date limits depend on "today", so set them in the browser
  useEffect(() => {
    const today = new Date();
    const max = new Date();
    max.setMonth(max.getMonth() + 3);
    setDateRange({ min: isoDate(today), max: isoDate(max) });
  }, []);

  const set = <K extends keyof Fields>(key: K, value: Fields[K], clear?: ErrorKey) => {
    setF((prev) => ({ ...prev, [key]: value }));
    if (clear) setErrors((e) => (e[clear] ? { ...e, [clear]: undefined } : e));
  };

  const focusTitle = (n: number) => {
    const title = stepRefs.current[n - 1]?.querySelector<HTMLElement>('.step__title');
    title?.focus({ preventScroll: true });
  };

  const showStep = useCallback((n: number, { scroll = true, focus = true } = {}) => {
    setStep(n);
    setSent(false);
    setErrors({});
    if (scroll && formRef.current) {
      const top = formRef.current.getBoundingClientRect().top;
      if (top < 60 || top > window.innerHeight * 0.5) {
        window.scrollTo({
          top: window.scrollY + top - (headerHeight() + 16),
          behavior: prefersReducedMotion() ? 'auto' : 'smooth',
        });
      }
    }
    pendingFocus.current = focus;
  }, [formRef]);

  // Move focus to the new step's title once it is visible
  useEffect(() => {
    if (!pendingFocus.current) return;
    pendingFocus.current = false;
    focusTitle(step);
  }, [step]);

  /* Receive "book this service / specialist" requests from elsewhere on the page */
  useEffect(
    () =>
      registerBooking(({ domain, doctorId }: BookingRequest) => {
        let dom = domain;
        if (doctorId) {
          const doc = DOCTORS.find((d) => d.id === doctorId);
          if (!doc) return;
          const cur = domainRef.current ?? '';
          dom = isDomainKey(cur) && doc.domains.includes(cur) ? cur : doc.domains[0];
        }
        const hasDomain = typeof dom === 'string';
        setF((prev) => ({
          ...prev,
          domain: hasDomain ? (dom as string) : prev.domain,
          doctorId: doctorId ?? prev.doctorId,
        }));
        const target = hasDomain ? 2 : 1;
        showStep(target, { scroll: false, focus: false });
        const book = document.getElementById('book');
        if (book) {
          window.scrollTo({
            top: book.getBoundingClientRect().top + window.scrollY - headerHeight(),
            behavior: prefersReducedMotion() ? 'auto' : 'smooth',
          });
        }
        setTimeout(() => focusTitle(target), prefersReducedMotion() ? 0 : 700);
      }),
    [registerBooking, showStep],
  );

  const shake = (n: number) => {
    setShaking(0);
    requestAnimationFrame(() => setShaking(n));
  };

  function validate(n: number) {
    const errs: Errors = {};
    let firstInvalid: string | null = null;
    const flag = (key: ErrorKey, selector: string, msg: string | true = true) => {
      errs[key] = msg;
      firstInvalid ??= selector;
    };

    if (n === 1 && f.domain === null) flag('service', 'input[name="service"]');
    if (n === 2) {
      if (!f.date) flag('date', '#bkDate', 'Please choose a preferred date.');
      else if (dateRange.min && f.date < dateRange.min) flag('date', '#bkDate', 'Please choose today or a later date.');
      else if (dateRange.max && f.date > dateRange.max) flag('date', '#bkDate', 'Please choose a date within the next 3 months.');
      if (!f.time) flag('time', 'input[name="time"]');
    }
    if (n === 3) {
      if (f.name.trim().length < 2) flag('name', '#bkName');
      const digits = f.phone.replace(/\D/g, '');
      if (digits.length < 10 || digits.length > 13) flag('phone', '#bkPhone');
    }

    setErrors(errs);
    if (firstInvalid) {
      shake(n);
      formRef.current?.querySelector<HTMLElement>(firstInvalid)?.focus();
      return false;
    }
    return true;
  }

  const next = () => {
    if (!validate(step)) return;
    if (step === 3) {
      setSentAt(new Date().toLocaleTimeString('en-IN', { hour: 'numeric', minute: '2-digit' }));
      showStep(4);
    } else showStep(step + 1);
  };

  const onSent = () => {
    setTimeout(() => {
      setSent(true);
      requestAnimationFrame(() => successRef.current?.focus({ preventScroll: true }));
    }, 350);
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (step < 4) next();
  };

  const onKeyDown = (e: KeyboardEvent<HTMLFormElement>) => {
    const t = e.target as HTMLElement;
    if (e.key === 'Enter' && t.matches('input:not([type="radio"]):not([type="checkbox"])') && step < 4) {
      e.preventDefault();
      next();
    }
  };

  /* Specialist dropdown: recommended for the chosen service first */
  const recDomain = f.domain && isDomainKey(f.domain) ? f.domain : null;
  const rec = recDomain ? DOCTORS.filter((d) => d.domains.includes(recDomain)) : [];
  const others = DOCTORS.filter((d) => !rec.includes(d));
  const docOption = (d: Doctor) => (
    <option key={d.id} value={d.id}>{d.name} · {d.role}</option>
  );

  const review = step === 4 ? bookingMessage(f) : null;
  const err = (k: ErrorKey) => (errors[k] ? 'is-invalid' : undefined);
  const stepClass = (n: number, extra?: string) =>
    cx('step', extra, step === n && 'is-active', n === 1 && errors.service && 'is-invalid', shaking === n && 'shake');
  const stepRef = (n: number) => (el: HTMLElement | null) => {
    stepRefs.current[n - 1] = el;
  };

  return (
    <section className="section book" id="book">
      <div className="container book__grid">
        <Reveal className="book__aside">
          <p className="eyebrow">Book an appointment</p>
          <h2>Take the first step. <em>We&apos;ll walk with you.</em></h2>
          <p>
            Tell us a little about what you need. Your request opens in WhatsApp, ready to send, and our team will confirm a
            time that works for you.
          </p>
          <ul className="expect">
            <li><span className="ic"><Icon name="clock" /></span><div><strong>Takes about a minute</strong><span>Three short steps. No account needed.</span></div></li>
            <li><span className="ic"><Icon name="lock" /></span><div><strong>Private by design</strong><span>Nothing you type is stored on this website.</span></div></li>
            <li><span className="ic"><Icon name="calendar" /></span><div><strong>Confirmed personally</strong><span>We&apos;ll reply to confirm your slot and specialist.</span></div></li>
          </ul>
          <div className="direct">
            <p>Prefer to talk directly?</p>
            <a href={CLINIC.phoneHref}><span className="direct__ic"><Icon name="phone" /></span>{CLINIC.phoneDisplay}</a>
            <WaLink text={WA_TEXT.general}><span className="direct__ic direct__ic--wa"><Icon name="wa" /></span>Message us on WhatsApp</WaLink>
          </div>
          <p className="crisis">
            <Icon name="alert" />
            <span>
              This isn&apos;t an emergency service. If you or someone else is in danger, call <a href="tel:112">112</a>. For free
              24×7 mental health support, call Tele-MANAS on <a href="tel:14416">14416</a>.
            </span>
          </p>
        </Reveal>

        <form
          ref={formRef}
          {...revealProps}
          id="bookingForm"
          noValidate
          style={{ '--d': '.1s' }}
          onSubmit={onSubmit}
          onKeyDown={onKeyDown}
          onAnimationEnd={(e) => e.animationName === 'shake' && setShaking(0)}
        >
          <div className="booking__progress">
            <ol className="booking__steps">
              {['Service', 'Schedule', 'Your details'].map((label, i) => (
                <li key={label} className={cx(i + 1 === Math.min(step, 3) && 'is-active', i + 1 < step && 'is-done') || undefined}>
                  <span>{i + 1}</span>{label}
                </li>
              ))}
            </ol>
            <div className="booking__bar"><span style={{ width: `${step >= 4 ? 100 : (step / 3) * 100}%` }} /></div>
          </div>

          {/* Step 1 */}
          <fieldset className={stepClass(1)} data-step="1" ref={stepRef(1)}>
            <legend className="step__title" tabIndex={-1}>What would you like support with?</legend>
            <p className="step__hint">Choose the closest match. You can always change it later.</p>
            <div className="choice-grid">
              {SERVICES.map((s) => (
                <label className="choice" data-tone={s.tone} key={s.value}>
                  <input
                    type="radio"
                    name="service"
                    value={s.value}
                    checked={f.domain === s.domain}
                    onChange={() => set('domain', s.domain, 'service')}
                  />
                  <span className="choice__card">
                    <span className="choice__icon"><Icon name={s.icon} /></span>
                    <span className="choice__text"><strong>{s.title}</strong><small>{s.sub}</small></span>
                    <span className="choice__check"><Icon name="check" /></span>
                  </span>
                </label>
              ))}
            </div>
            <span className="error">Please choose an option to continue.</span>
          </fieldset>

          {/* Step 2 */}
          <fieldset className={stepClass(2)} data-step="2" ref={stepRef(2)}>
            <legend className="step__title" tabIndex={-1}>When, and with whom?</legend>
            <p className="step__hint">Pick your preferences. We&apos;ll confirm the exact time with you.</p>
            <div className="field">
              <label className="field__label" htmlFor="bkDoctor">Preferred specialist</label>
              <select id="bkDoctor" name="doctor" value={f.doctorId} onChange={(e) => set('doctorId', e.target.value)}>
                <option value="">No preference, please match me</option>
                {recDomain && rec.length > 0 ? (
                  <>
                    <optgroup label={`Recommended for ${DOMAINS[recDomain].short}`}>{rec.map(docOption)}</optgroup>
                    <optgroup label="Other specialists">{others.map(docOption)}</optgroup>
                  </>
                ) : (
                  <optgroup label="Our specialists">{DOCTORS.map(docOption)}</optgroup>
                )}
              </select>
            </div>
            <div className="field" role="group" aria-labelledby="modeLabel">
              <span className="field__label" id="modeLabel">Session type</span>
              <div className="segmented">
                {MODES.map((m) => (
                  <label key={m.value}>
                    <input type="radio" name="mode" value={m.value} checked={f.mode === m.value} onChange={() => set('mode', m.value)} />
                    <span><Icon name={m.icon} />{m.label}</span>
                  </label>
                ))}
              </div>
            </div>
            <div className={cx('field', err('date'))}>
              <label className="field__label" htmlFor="bkDate">Preferred date</label>
              <input
                type="date"
                id="bkDate"
                name="date"
                min={dateRange.min || undefined}
                max={dateRange.max || undefined}
                value={f.date}
                onChange={(e) => set('date', e.target.value, 'date')}
              />
              <span className="error">{typeof errors.date === 'string' ? errors.date : 'Please choose a date.'}</span>
            </div>
            <div className={cx('field', err('time'))} id="timeField" role="group" aria-labelledby="timeLabel">
              <span className="field__label" id="timeLabel">Preferred time</span>
              <div className="pills">
                {TIMES.map((t) => (
                  <label className="pill" key={t.value}>
                    <input type="radio" name="time" value={t.value} checked={f.time === t.value} onChange={() => set('time', t.value, 'time')} />
                    <span><strong>{t.title}</strong><small>{t.sub}</small></span>
                  </label>
                ))}
              </div>
              <span className="error">Please choose a time of day.</span>
            </div>
          </fieldset>

          {/* Step 3 */}
          <fieldset className={stepClass(3)} data-step="3" ref={stepRef(3)}>
            <legend className="step__title" tabIndex={-1}>A little about you</legend>
            <p className="step__hint">So we know who to contact. Share only what you&apos;re comfortable with.</p>
            <div className="field-row">
              <div className={cx('field', err('name'))}>
                <label className="field__label" htmlFor="bkName">Full name</label>
                <input id="bkName" name="name" autoComplete="name" value={f.name} onChange={(e) => set('name', e.target.value, 'name')} />
                <span className="error">Please enter your name.</span>
              </div>
              <div className={cx('field', err('phone'))}>
                <label className="field__label" htmlFor="bkPhone">Phone / WhatsApp</label>
                <input
                  id="bkPhone"
                  name="phone"
                  type="tel"
                  inputMode="tel"
                  autoComplete="tel"
                  placeholder="e.g. 98765 43210"
                  value={f.phone}
                  onChange={(e) => set('phone', e.target.value, 'phone')}
                />
                <span className="error">Please enter a valid phone number.</span>
              </div>
            </div>
            <div className="field">
              <label className="field__label" htmlFor="bkFor">This session is for</label>
              <select id="bkFor" name="attendee" value={f.attendee} onChange={(e) => set('attendee', e.target.value)}>
                {ATTENDEES.map((a) => <option key={a}>{a}</option>)}
              </select>
            </div>
            <label className="switch">
              <input type="checkbox" name="firstVisit" checked={f.firstVisit} onChange={(e) => set('firstVisit', e.target.checked)} />
              <span className="switch__track" aria-hidden="true" />
              <span>This is my first visit to Sema Better Life</span>
            </label>
            <div className="field">
              <label className="field__label" htmlFor="bkNote">Anything you&apos;d like us to know? <small>(optional)</small></label>
              <textarea
                id="bkNote"
                name="note"
                rows={3}
                maxLength={500}
                placeholder="For example, what's been on your mind, a preferred language, or any accessibility needs."
                value={f.note}
                onChange={(e) => set('note', e.target.value)}
              />
            </div>
          </fieldset>

          {/* Step 4: review */}
          <div className={stepClass(4, 'step--review')} data-step="4" ref={stepRef(4)}>
            <div className="review">
              <h3 className="step__title" tabIndex={-1}>Review &amp; send</h3>
              <p className="step__hint">Here&apos;s your request. Tap send and it opens in WhatsApp; just press send there.</p>
              <div className="summary">
                <dl className="summary__list" id="summaryList">
                  {review &&
                    ([
                      ['Service', review.data.service],
                      ['Specialist', review.data.doctor],
                      ['Session', review.data.mode],
                      ['Date', review.data.date],
                      ['Time', review.data.time],
                      ['Name', review.data.name],
                      ['Phone', review.data.phone],
                      ['For', review.data.attendee],
                    ] as const).map(([k, v]) => (
                      <div key={k}><dt>{k}</dt><dd>{v}</dd></div>
                    ))}
                </dl>
                <div className="wa-preview">
                  <div className="wa-preview__head">
                    <span className="wa-preview__avatar"><LogoMark /></span>
                    <span><strong>{CLINIC.name}</strong><small>{CLINIC.phoneDisplay}</small></span>
                  </div>
                  <div className="wa-bubble">
                    <span id="waPreviewText">{review?.message}</span>
                    <span className="wa-bubble__meta" id="waPreviewTime">{sentAt}</span>
                  </div>
                </div>
              </div>
              <div className="summary__actions">
                <a
                  className="btn btn--wa-solid btn--lg"
                  id="sendWa"
                  href={review ? waLink(review.message) : waLink(WA_TEXT.general)}
                  target="_blank"
                  rel="noopener"
                  onClick={onSent}
                >
                  <Icon name="wa" /> Send on WhatsApp
                </a>
                <a
                  className="btn btn--ghost btn--lg"
                  id="sendMail"
                  href={review ? mailLink(`Appointment request: ${review.data.name}`, review.message) : `mailto:${CLINIC.email}`}
                  onClick={onSent}
                >
                  <Icon name="mail" /> Send by email
                </a>
                <button type="button" className="btn btn--text" id="editBooking" onClick={() => showStep(3)}>
                  Edit details
                </button>
              </div>
            </div>
            <div className="booking__success" role="status">
              <div className="success-check" aria-hidden="true">
                <svg viewBox="0 0 52 52"><circle cx="26" cy="26" r="23" /><path d="M15 27l7 7 15-16" /></svg>
              </div>
              <h3 ref={successRef} tabIndex={-1}>
                Thank you, <span id="successName">{f.name.trim().split(/\s+/)[0] || 'friend'}</span>.
              </h3>
              <p>
                Your request is ready in WhatsApp (or your email app). Just press send and our team will get back to you to
                confirm your appointment.
              </p>
              <p className="booking__quote">“Healing begins when you feel heard.”</p>
              <div className="booking__success-actions">
                <a className="btn btn--ghost" id="resendWa" href={review ? waLink(review.message) : waLink(WA_TEXT.general)} target="_blank" rel="noopener">
                  <Icon name="wa" /> Open WhatsApp again
                </a>
                <button
                  type="button"
                  className="btn btn--primary"
                  id="bookAgain"
                  onClick={() => {
                    setF(EMPTY);
                    showStep(1);
                  }}
                >
                  Book another
                </button>
              </div>
            </div>
          </div>

          <div className="booking__nav" hidden={step === 4}>
            <button type="button" className="btn btn--ghost" hidden={step === 1} onClick={() => showStep(Math.max(1, step - 1))}>
              <Icon name="arrow" className="icon--flip" /> Back
            </button>
            <button type="button" className="btn btn--primary" onClick={next}>
              <span>{step === 3 ? 'Review request' : 'Continue'}</span> <Icon name="arrow" className="icon--arrow" />
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
