import { Icon } from './Icon';
import { Reveal } from './Reveal';
import { WaLink } from './WaLink';
import { WA_TEXT, mailLink, waCourseText } from '@/lib/site';

const STEPS = [
  { title: 'Reach out', text: "Book online, message us on WhatsApp or call. Share only what you're comfortable with.", delay: '.0s' },
  { title: 'First conversation', text: 'We understand what you need and match you with the right specialist.', delay: '.12s' },
  { title: 'Your personal plan', text: 'Together we set goals and choose an approach that fits you or your child.', delay: '.24s' },
  { title: 'Grow at your pace', text: 'Regular sessions and progress check-ins, with support whenever you need it.', delay: '.36s' },
];

export function HowItWorks() {
  return (
    <section className="section how" id="how">
      <div className="container">
        <Reveal className="section-head section-head--center">
          <p className="eyebrow">How it works</p>
          <h2>Starting is simpler <em>than you think</em></h2>
        </Reveal>
        <Reveal as="ol" className="steps">
          {STEPS.map((s, i) => (
            <li className="step-card" style={{ '--d': s.delay }} key={s.title}>
              <span className="step-card__num">{i + 1}</span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </li>
          ))}
        </Reveal>
      </div>
    </section>
  );
}

const COURSES = [
  { name: 'Psychology & Mental Health Awareness', title: 'Psychology & mental health awareness', sub: 'Understand the mind and reduce stigma' },
  { name: 'Parenting & Child Development', title: 'Parenting & child development', sub: 'Raise confident, resilient children' },
  { name: 'Counselling Skills Training', title: 'Counselling skills training', sub: 'Learn to listen, support and guide' },
  { name: 'Professional Development', title: 'Professional development', sub: 'For educators and helping professionals' },
  { name: 'Personal Development & Wellbeing', title: 'Personal development & wellbeing', sub: 'Tools for a calmer, fuller life' },
];

const CORPORATE = [
  { title: 'Workplace mental health programmes', text: 'Awareness, open conversations and clear support pathways' },
  { title: 'Employee wellbeing', text: 'Confidential counselling access for your people' },
  { title: 'Stress management', text: 'Workshops with tools people actually use' },
  { title: 'Resilience & wellness training', text: 'For leaders, managers and teams' },
];

export function Beyond() {
  return (
    <section className="section beyond" id="academy">
      <div className="container">
        <Reveal className="section-head section-head--center">
          <p className="eyebrow">Beyond the therapy room</p>
          <h2>Learn, lead and <em>grow together</em></h2>
          <p>
            Wellbeing isn&apos;t only something we treat. It&apos;s something we can learn, and build into our families,
            classrooms and workplaces.
          </p>
        </Reveal>
        <div className="beyond__grid">
          <Reveal as="article" className="beyond-card beyond-card--academy">
            <div className="beyond-card__head">
              <span className="beyond-card__icon"><Icon name="cap" /></span>
              <p className="beyond-card__kicker">Better Life Academy</p>
            </div>
            <h3>Courses that make psychology practical</h3>
            <p>
              Expert-led learning for students, parents, educators and professionals, from first awareness to hands-on
              counselling skills.
            </p>
            <ul className="course-list">
              {COURSES.map((c) => (
                <li className="course" key={c.name}>
                  <WaLink text={waCourseText(c.name)}>
                    <span><strong>{c.title}</strong><small>{c.sub}</small></span>
                    <span className="go"><Icon name="arrow" /></span>
                  </WaLink>
                </li>
              ))}
            </ul>
            <WaLink className="btn btn--plum" text={WA_TEXT.academy}>
              <Icon name="wa" /> Ask about upcoming batches
            </WaLink>
          </Reveal>

          <Reveal as="article" className="beyond-card beyond-card--corporate" id="corporate" delay=".12s">
            <div className="beyond-card__head">
              <span className="beyond-card__icon"><Icon name="briefcase" /></span>
              <p className="beyond-card__kicker">Corporate Wellness</p>
            </div>
            <h3>Healthier minds, stronger teams</h3>
            <p>Practical, confidential programmes that help your people manage pressure, prevent burnout and thrive at work.</p>
            <ul className="corp-list">
              {CORPORATE.map((c) => (
                <li key={c.title}>
                  <Icon name="check" />
                  <span><strong>{c.title}</strong>{c.text}</span>
                </li>
              ))}
            </ul>
            <div className="corp-cta">
              <WaLink className="btn btn--light" text={WA_TEXT.corporate}>
                Request a proposal <Icon name="arrow" className="icon--arrow" />
              </WaLink>
              <a className="btn btn--outline-light" href={mailLink('Corporate Wellness enquiry')}>
                <Icon name="mail" /> Email us
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
