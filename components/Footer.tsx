import { Icon, LogoMark } from './Icon';
import { Reveal } from './Reveal';
import { CurrentYear } from './FloatingActions';
import { WaLink } from './WaLink';
import { CLINIC, WA_TEXT } from '@/lib/site';

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer__top">
          <Reveal as="p" className="footer__quote">Healing begins when you <em>feel heard.</em></Reveal>
          <Reveal className="footer__cta" delay=".1s">
            <a className="btn btn--light btn--lg" href="#book">Book an appointment <Icon name="arrow" className="icon--arrow" /></a>
            <WaLink className="btn btn--outline-light btn--lg" text={WA_TEXT.general}><Icon name="wa" /> WhatsApp</WaLink>
          </Reveal>
        </div>
        <div className="footer__grid">
          <div className="footer__brand">
            <a className="brand brand--light" href="#top" aria-label="Sema Better Life, back to top">
              <LogoMark className="brand__mark" />
              <span className="brand__text"><span className="brand__name">Sema</span><span className="brand__sub">Better Life</span></span>
            </a>
            <p>
              Mental health, counselling, child development, learning support, corporate wellness, parenting, education and
              personal development, all in one caring place.
            </p>
          </div>
          <div>
            <h4>Explore</h4>
            <ul>
              <li><a href="#about">About us</a></li>
              <li><a href="#specialists">Our specialists</a></li>
              <li><a href="#learning">Learning Support Hub</a></li>
              <li><a href="#academy">Better Life Academy</a></li>
              <li><a href="#faq">FAQ</a></li>
            </ul>
          </div>
          <div>
            <h4>Services</h4>
            <ul>
              <li><a href="#service-mental">Mental Health &amp; Counselling</a></li>
              <li><a href="#service-child">Child Development &amp; Learning</a></li>
              <li><a href="#service-corporate">Corporate Wellness</a></li>
              <li><a href="#service-parenting">Parenting &amp; Education</a></li>
              <li><a href="#service-academy">Better Life Academy</a></li>
            </ul>
          </div>
          <div>
            <h4>Get in touch</h4>
            <ul className="footer__contact">
              <li><a href={CLINIC.phoneHref}><Icon name="phone" />{CLINIC.phoneDisplay}</a></li>
              <li><a href={`mailto:${CLINIC.email}`}><Icon name="mail" /><span className="break">{CLINIC.email}</span></a></li>
              <li><WaLink text={WA_TEXT.general}><Icon name="wa" />WhatsApp us</WaLink></li>
            </ul>
          </div>
        </div>
        <div className="footer__bottom">
          <p>© <CurrentYear fallback={new Date().getFullYear()} /> Sema Better Life. All rights reserved.</p>
          <p>In an emergency call <a href="tel:112">112</a> · Tele-MANAS <a href="tel:14416">14416</a> (free, 24×7)</p>
        </div>
      </div>
    </footer>
  );
}
