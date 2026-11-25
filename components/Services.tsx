import { Icon } from './Icon';
import { BookLink } from './Links';
import { Reveal } from './Reveal';
import { WaLink } from './WaLink';
import { WA_TEXT, waServiceText } from '@/lib/site';

function CheckList({ items }: { items: string[] }) {
  return (
    <ul className="svc-card__list">
      {items.map((t) => (
        <li key={t}><Icon name="check" />{t}</li>
      ))}
    </ul>
  );
}

export function Services() {
  return (
    <section className="section services" id="services" aria-labelledby="servicesTitle">
      <div className="container">
        <div className="services__head">
          <Reveal className="section-head">
            <p className="eyebrow">Our five service domains</p>
            <h2 id="servicesTitle">How we can <em>help you</em></h2>
            <p>
              Whatever brought you here, there&apos;s a place for you. Browse our services below, or{' '}
              <a href="#feel">tell us how you&apos;re feeling</a> and we&apos;ll point you in the right direction.
            </p>
          </Reveal>
          <BookLink className="services__notsure" domain="" reveal delay=".1s">
            <span className="services__notsure-icon"><Icon name="compass" /></span>
            <span><strong>Not sure which one you need?</strong><small>Book a first conversation and we&apos;ll guide you.</small></span>
            <Icon name="arrow" className="icon--arrow" />
          </BookLink>
        </div>

        <div className="svc-grid">
          <Reveal as="article" className="svc-card svc-card--feature" id="service-mental" data-tone="mental">
            <div className="svc-card__main">
              <span className="svc-card__num" aria-hidden="true">01</span>
              <span className="svc-card__icon"><Icon name="chat" /></span>
              <h3>Mental Health &amp; Counselling</h3>
              <p className="svc-card__lead">
                A confidential, judgement-free space to talk things through, make sense of what you&apos;re feeling and find your
                footing again, using evidence-based approaches tailored to you.
              </p>
              <p className="svc-card__for"><span>For</span> Children · Teens · Adults · Couples · Families</p>
            </div>
            <div className="svc-card__side">
              <CheckList
                items={[
                  'Psychological counselling & psychotherapy',
                  'Emotional & mental health support',
                  'Child, adolescent & adult counselling',
                  'Couples & family counselling',
                ]}
              />
              <div className="svc-card__cta">
                <BookLink className="btn btn--primary" domain="mental" aria-label="Book Mental Health and Counselling">
                  Book a session <Icon name="arrow" className="icon--arrow" />
                </BookLink>
                <WaLink className="btn btn--wa" text={waServiceText('mental')}>
                  <Icon name="wa" /> Ask on WhatsApp
                </WaLink>
              </div>
            </div>
          </Reveal>

          <Reveal as="article" className="svc-card" id="service-child" data-tone="child" delay=".08s">
            <span className="svc-card__num" aria-hidden="true">02</span>
            <span className="svc-card__icon"><Icon name="sprout" /></span>
            <h3>Child Development &amp; Learning Support</h3>
            <p className="svc-card__lead">
              Every child grows at their own pace. We spot strengths and challenges early, then build caring, structured support.
            </p>
            <CheckList items={['Special education', 'Developmental interventions', 'Behavioural support', 'Individualised learning support']} />
            <div className="svc-card__cta">
              <BookLink className="btn btn--primary btn--sm" domain="child" aria-label="Book Child Development and Learning Support">
                Book a session
              </BookLink>
              <a href="#learning" className="svc-card__link">Learning Hub <Icon name="arrow" className="icon--arrow" /></a>
            </div>
          </Reveal>

          <Reveal as="article" className="svc-card" id="service-corporate" data-tone="corporate">
            <span className="svc-card__num" aria-hidden="true">03</span>
            <span className="svc-card__icon"><Icon name="briefcase" /></span>
            <h3>Corporate Wellness</h3>
            <p className="svc-card__lead">
              Healthy minds build resilient organisations. Programmes that help your people feel supported and do their best work.
            </p>
            <CheckList items={['Workplace mental health programmes', 'Employee wellbeing', 'Stress management', 'Resilience & wellness training']} />
            <div className="svc-card__cta">
              <WaLink className="btn btn--primary btn--sm" text={WA_TEXT.corporate}>Request a proposal</WaLink>
              <a href="#corporate" className="svc-card__link">Details <Icon name="arrow" className="icon--arrow" /></a>
            </div>
          </Reveal>

          <Reveal as="article" className="svc-card" id="service-parenting" data-tone="parenting" delay=".08s">
            <span className="svc-card__num" aria-hidden="true">04</span>
            <span className="svc-card__icon"><Icon name="users" /></span>
            <h3>Parenting &amp; Educational Programmes</h3>
            <p className="svc-card__lead">
              Guidance for parents, teachers and students through big transitions, from early childhood to career choices.
            </p>
            <CheckList items={['Parenting guidance', 'Adolescent support programmes', 'Educational & career guidance', 'Teacher guidance & development']} />
            <div className="svc-card__cta">
              <BookLink className="btn btn--primary btn--sm" domain="parenting" aria-label="Book Parenting and Educational Programmes">
                Book a session
              </BookLink>
              <WaLink className="svc-card__link" text={waServiceText('parenting')}>
                Ask us <Icon name="arrow" className="icon--arrow" />
              </WaLink>
            </div>
          </Reveal>

          <Reveal as="article" className="svc-card" id="service-academy" data-tone="academy" delay=".16s">
            <span className="svc-card__num" aria-hidden="true">05</span>
            <span className="svc-card__icon"><Icon name="cap" /></span>
            <h3>Better Life Academy</h3>
            <p className="svc-card__lead">Practical, expert-led learning for anyone who wants to understand the mind, or help others.</p>
            <CheckList
              items={[
                'Psychology & mental health awareness',
                'Parenting & child development',
                'Counselling skills training',
                'Professional & personal development',
              ]}
            />
            <div className="svc-card__cta">
              <a href="#academy" className="btn btn--primary btn--sm">View courses</a>
              <WaLink className="svc-card__link" text={WA_TEXT.academy}>
                Ask us <Icon name="arrow" className="icon--arrow" />
              </WaLink>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
