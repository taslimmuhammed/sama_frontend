import { Icon, type IconName } from './Icon';
import { Reveal } from './Reveal';
import { Stats } from './Stats';

const PILLARS: Array<{ icon: IconName; title: string; text: string; delay: string }> = [
  { icon: 'ear', title: 'Listen first', text: 'Every journey begins with being truly heard, without judgement, labels or hurry.', delay: '.05s' },
  { icon: 'compass', title: 'Understand deeply', text: 'We look at the whole picture: emotions, relationships, learning, work and stage of life.', delay: '.15s' },
  { icon: 'sprout', title: 'Grow for life', text: 'Practical, personalised plans that build skills you keep long after your sessions end.', delay: '.25s' },
];

export function About() {
  return (
    <section className="section about" id="about">
      <div className="container">
        <div className="about__grid">
          <Reveal className="about__intro">
            <p className="eyebrow">About Sama Better Life</p>
            <h2>One caring place for the <em>whole of you</em></h2>
            <p className="about__statement">
              A comprehensive platform for mental health, counselling, child development, learning support, corporate wellness,
              parenting, education and personal development.
            </p>
            <div className="sama-card">
              <span className="sama-card__word">sama</span>
              <p>
                At <strong>Sama</strong>, every person, family and team gets time, real attention and a plan that fits them,
                because a better life starts with feeling heard.
              </p>
            </div>
          </Reveal>
          <div className="pillars">
            {PILLARS.map((p) => (
              <Reveal as="article" className="pillar" delay={p.delay} key={p.title}>
                <span className="pillar__icon"><Icon name={p.icon} /></span>
                <div><h3>{p.title}</h3><p>{p.text}</p></div>
              </Reveal>
            ))}
          </div>
        </div>
        <Stats />
      </div>
    </section>
  );
}
