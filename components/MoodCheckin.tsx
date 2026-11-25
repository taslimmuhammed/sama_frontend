'use client';

import { useState } from 'react';
import { Icon, type IconName } from './Icon';
import { BookLink } from './Links';
import { Reveal, useReveal } from './Reveal';
import { WaLink } from './WaLink';
import { DOMAINS, type DomainKey } from '@/lib/domains';
import { CLINIC } from '@/lib/site';

type Mood = {
  key: string;
  label: string;
  icon: IconName;
  color: string;
  soft: string;
  service: DomainKey;
  title: string;
  text: string;
  wa: string;
};

const MOODS: Mood[] = [
  {
    key: 'anxious', label: 'Anxious or on edge', icon: 'zap', color: '#2E8077', soft: '#E3F0EB', service: 'mental',
    title: 'Anxiety can feel loud. It can also get quieter.',
    text: "Racing thoughts, worry that won't switch off, a restless body. You don't have to manage it alone. Our counsellors teach practical, evidence-based tools to calm the mind and help you feel in control again.",
    wa: `Hello ${CLINIC.name}, I've been feeling anxious lately and would like to talk to someone.`,
  },
  {
    key: 'low', label: 'Low or unmotivated', icon: 'cloud', color: '#44679C', soft: '#E5ECF6', service: 'mental',
    title: "Feeling low isn't a weakness.",
    text: 'When energy, motivation or joy fade, talking with a professional can help you understand why, and slowly find your way back. Small steps count.',
    wa: `Hello ${CLINIC.name}, I've been feeling low for a while and I think I'd like to speak with a counsellor.`,
  },
  {
    key: 'work', label: 'Stressed at work', icon: 'battery', color: '#B56E1C', soft: '#FCF0D6', service: 'mental',
    title: 'Work stress deserves real attention.',
    text: 'Pressure, long hours and burnout affect your sleep, health and relationships. We offer stress-management counselling for individuals, and wellbeing programmes for whole teams.',
    wa: `Hello ${CLINIC.name}, work stress has been affecting me and I'd like some support.`,
  },
  {
    key: 'relationship', label: 'Struggling in a relationship', icon: 'heart', color: '#D0624A', soft: '#FBE7E0', service: 'mental',
    title: 'Relationships are worth the work.',
    text: 'Constant arguments, growing distance or a big life change: couples and family counselling offers a neutral space to listen, be heard and reconnect.',
    wa: `Hello ${CLINIC.name}, I'd like to know more about couples or family counselling.`,
  },
  {
    key: 'child', label: 'Concerned about my child', icon: 'sprout', color: '#B56E1C', soft: '#FCF0D6', service: 'child',
    title: "You know your child best. We're here to help.",
    text: "If you've noticed differences in learning, behaviour, speech or development, early support makes a real difference. Our child development team and Learning Support Hub can guide you.",
    wa: `Hello ${CLINIC.name}, I have some concerns about my child's development or learning and would like guidance.`,
  },
  {
    key: 'teen', label: 'Parenting a teenager', icon: 'users', color: '#D0624A', soft: '#FBE7E0', service: 'parenting',
    title: 'Parenting a teenager is a journey.',
    text: 'Moods, screens, exams, independence. Adolescence brings new challenges for the whole family. Our parenting and adolescent programmes help you stay connected.',
    wa: `Hello ${CLINIC.name}, I'd like some guidance on parenting my teenager.`,
  },
  {
    key: 'grow', label: 'Ready to learn & grow', icon: 'bulb', color: '#7559A6', soft: '#EEE8F7', service: 'academy',
    title: 'Curiosity is a great place to start.',
    text: 'Whether you want to understand yourself better, build counselling skills or grow professionally, the Better Life Academy has a learning path for you.',
    wa: `Hello ${CLINIC.name}, I'm interested in learning with the Better Life Academy. What courses are coming up?`,
  },
  {
    key: 'unsure', label: 'Not sure, I just need to talk', icon: 'ear', color: '#4B625E', soft: '#EEF1EF', service: 'mental',
    title: "You don't need the right words yet.",
    text: "Sometimes it's just a feeling that something isn't right, and that's reason enough to reach out. A first conversation helps us understand and guide you, with no pressure.",
    wa: `Hello ${CLINIC.name}, I'm not sure what kind of support I need, but I'd like to talk to someone.`,
  },
];

export function MoodCheckin() {
  const [selected, setSelected] = useState<Mood | null>(null);
  const { ref: responseRef, revealProps } = useReveal<HTMLDivElement>('feel__response');

  const choose = (m: Mood) => {
    setSelected(m);
    const el = responseRef.current;
    if (el && window.innerWidth < 980 && el.getBoundingClientRect().top > window.innerHeight * 0.7) {
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'center' });
    }
  };

  const domain = selected ? DOMAINS[selected.service] : null;

  return (
    <section className="section feel" id="feel">
      <div className="container">
        <Reveal className="section-head">
          <p className="eyebrow">A gentle first step</p>
          <h2>How are you feeling <em>today?</em></h2>
          <p>There&apos;s no wrong answer. Pick whatever feels closest and we&apos;ll point you to the kind of support that can help.</p>
        </Reveal>
        <div className="feel__grid">
          <Reveal className="feel__options">
            {MOODS.map((m) => (
              <button
                key={m.key}
                type="button"
                className="mood"
                aria-pressed={selected?.key === m.key}
                style={{ '--mood': m.color, '--mood-soft': m.soft }}
                onClick={() => choose(m)}
              >
                <span className="mood__icon"><Icon name={m.icon} /></span>
                {m.label}
              </button>
            ))}
          </Reveal>
          <div
            ref={responseRef}
            {...revealProps}
            id="feelResponse"
            aria-live="polite"
            data-tone={selected?.service}
            style={{ '--d': '.1s' }}
          >
            {selected && domain ? (
              <div className="feel-card" key={selected.key}>
                <p className="feel-card__kicker"><Icon name="sparkle" /> A gentle suggestion</p>
                <h3>{selected.title}</h3>
                <p>{selected.text}</p>
                <div className="feel-card__suggest">
                  <span className="ic"><Icon name={domain.icon} /></span>
                  <span><small>Suggested support</small><strong>{domain.label}</strong></span>
                  <a className="feel-card__more" href={`#service-${selected.service}`}>See service <Icon name="arrow" /></a>
                </div>
                <div className="feel-card__actions">
                  <BookLink className="btn btn--primary" domain={selected.service}>
                    Book a session <Icon name="arrow" className="icon--arrow" />
                  </BookLink>
                  <WaLink className="btn btn--wa" text={selected.wa}>
                    <Icon name="wa" /> Message us
                  </WaLink>
                </div>
              </div>
            ) : (
              <div className="feel__placeholder">
                <div className="orb" />
                <p className="feel__placeholder-title">Choose a feeling to begin</p>
                <p>Whatever you&apos;re carrying, you don&apos;t have to carry it alone.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
