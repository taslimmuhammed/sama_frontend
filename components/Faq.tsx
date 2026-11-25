import type { ReactNode } from 'react';
import { Icon } from './Icon';
import { Reveal } from './Reveal';
import { WaLink } from './WaLink';
import { WA_TEXT } from '@/lib/site';

const FAQS: Array<{ q: string; a: ReactNode }> = [
  {
    q: 'Is everything I share confidential?',
    a: "Yes. Confidentiality is at the heart of what we do. What you share stays between you and your specialist, except in rare situations where someone's safety is at serious risk. Your specialist will explain this clearly in your first session.",
  },
  {
    q: 'Do you offer online sessions?',
    a: 'Yes. When you book you can choose an in-clinic visit, an online video session or a phone call. Online sessions are just as structured and private as in-person ones.',
  },
  {
    q: 'What happens in the first session?',
    a: "It's a relaxed conversation. Your specialist will get to know what brings you here, answer your questions, and together you'll decide on next steps. There's no pressure to share everything at once.",
  },
  {
    q: 'Can I book for my child or a family member?',
    a: 'Absolutely. Just choose who the session is for when you book. For children, we usually begin with a conversation with the parent or caregiver.',
  },
  {
    q: 'How do I know which service or specialist is right for me?',
    a: "You don't need to know. Choose “Not sure yet” when booking or simply message us, and we'll guide you to the right person.",
  },
  {
    q: 'Can schools or companies book programmes?',
    a: 'Yes. We run parenting, teacher-development and student programmes for schools, and wellbeing, stress-management and resilience programmes for organisations. Message us to plan one around your needs.',
  },
  {
    q: 'Is this an emergency service?',
    a: (
      <>
        No. If you or someone you know is in immediate danger, please call <a href="tel:112">112</a>, or contact Tele-MANAS on{' '}
        <a href="tel:14416">14416</a> (free, 24×7) straight away.
      </>
    ),
  },
];

export function Faq() {
  return (
    <section className="section faq" id="faq">
      <div className="container faq__grid">
        <Reveal className="faq__aside">
          <p className="eyebrow">Questions</p>
          <h2>Good to <em>know</em></h2>
          <p>Starting therapy or a new programme can bring up questions. Here are the ones we hear most often.</p>
          <WaLink className="btn btn--wa" text={WA_TEXT.question}>
            <Icon name="wa" /> Ask us anything
          </WaLink>
        </Reveal>
        <Reveal className="faq__list" delay=".1s">
          {FAQS.map((item, i) => (
            <details className="faq__item" open={i === 0} key={item.q}>
              <summary>
                {item.q}
                <span className="faq__icon" aria-hidden="true" />
              </summary>
              <div className="faq__answer"><p>{item.a}</p></div>
            </details>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
