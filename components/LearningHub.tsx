import { Icon } from './Icon';
import { BookLink } from './Links';
import { Reveal } from './Reveal';
import { WaLink } from './WaLink';
import { WA_TEXT } from '@/lib/site';

const displayFont = { fontFamily: 'var(--font-display)' };

export function LearningHub() {
  return (
    <section className="hub" id="learning">
      <div className="container">
        <Reveal className="hub__card">
          <div className="hub__copy">
            <p className="hub__badge"><b>NEW</b> Sama Better Life · Learning Support Hub</p>
            <h2>Every child learns <em>differently.</em></h2>
            <p className="hub__tagline">Supporting little minds for a better future.</p>
            <p className="hub__lead">
              Now offering specialised learning support and educational guidance for children, delivered with compassionate
              professional care.
            </p>
            <ul className="hub__features">
              <li><span className="ic"><Icon name="puzzle" /></span>Individualised learning plans</li>
              <li><span className="ic"><Icon name="book" /></span>Special education support</li>
              <li><span className="ic"><Icon name="target" /></span>Behavioural &amp; developmental support</li>
              <li><span className="ic"><Icon name="hand" /></span>Guidance for parents &amp; schools</li>
            </ul>
            <div className="hub__cta">
              <WaLink className="btn btn--primary btn--lg" text={WA_TEXT.learning}>
                <Icon name="wa" /> Enquire about the Hub
              </WaLink>
              <BookLink className="btn btn--ghost btn--lg" domain="child">Book an assessment</BookLink>
            </div>
          </div>
          <div className="hub__visual" aria-hidden="true">
            <svg viewBox="0 0 440 400">
              <defs>
                <linearGradient id="hubSun" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0" stopColor="#F7D58A" />
                  <stop offset="1" stopColor="#F2B544" />
                </linearGradient>
              </defs>
              <ellipse cx="225" cy="365" rx="195" ry="20" fill="#F0D49C" opacity=".6" />
              <g className="hub-spin">
                <circle cx="350" cy="80" r="38" fill="url(#hubSun)" />
                <g stroke="#F2B544" strokeWidth="5" strokeLinecap="round">
                  <path d="M402 80h12M386.8 116.8l8.5 8.5M350 132v12M313.2 116.8l-8.5 8.5M298 80h-12M313.2 43.2l-8.5-8.5M350 28V16M386.8 43.2l8.5-8.5" />
                </g>
              </g>
              <g fill="none" strokeWidth="16" strokeLinecap="round">
                <path d="M60 252a120 120 0 0 1 240 0" stroke="#8FC3B7" opacity=".7" />
                <path d="M84 252a96 96 0 0 1 192 0" stroke="#F2A98F" opacity=".8" />
                <path d="M108 252a72 72 0 0 1 144 0" stroke="#B9A6DD" opacity=".8" />
              </g>
              <path className="squiggle" d="M36 128q20-30 40 0t40 0 40 0" fill="none" stroke="#E8836A" strokeWidth="5" strokeLinecap="round" />
              <circle cx="72" cy="62" r="10" fill="#8FC3B7" />
              <path d="M250 52l13 23h-26z" fill="#B9A6DD" />
              <g className="bob" style={{ '--bd': '0s' }}>
                <g transform="rotate(10 180 200)">
                  <rect x="140" y="160" width="80" height="80" rx="16" fill="#F2BE5C" />
                  <path d="M180 214c-14-10-22-17-22-26a10 10 0 0 1 22-4 10 10 0 0 1 22 4c0 9-8 16-22 26z" fill="#fff" />
                </g>
              </g>
              <g className="bob" style={{ '--bd': '-1.5s' }}>
                <g transform="rotate(-8 115 300)">
                  <rect x="60" y="245" width="110" height="110" rx="22" fill="#E8836A" />
                  <text x="115" y="323" textAnchor="middle" style={displayFont} fontSize="64" fontWeight="600" fill="#fff">A</text>
                </g>
              </g>
              <g className="bob" style={{ '--bd': '-3s' }}>
                <g transform="rotate(7 240 305)">
                  <rect x="190" y="255" width="100" height="100" rx="20" fill="#2E8077" />
                  <text x="240" y="327" textAnchor="middle" style={displayFont} fontSize="60" fontWeight="600" fill="#fff">b</text>
                </g>
              </g>
              <g className="bob" style={{ '--bd': '-4.5s' }}>
                <g transform="rotate(-5 345 312)">
                  <rect x="302" y="268" width="88" height="88" rx="18" fill="#7559A6" />
                  <text x="346" y="332" textAnchor="middle" style={displayFont} fontSize="54" fontWeight="600" fill="#fff">3</text>
                </g>
              </g>
            </svg>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
