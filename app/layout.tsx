import type { Metadata, Viewport } from 'next';
import { Caveat, Fraunces, Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';

const fraunces = Fraunces({
  subsets: ['latin'],
  style: ['normal', 'italic'],
  axes: ['opsz'],
  variable: '--font-fraunces',
  display: 'swap',
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-jakarta',
  display: 'swap',
});

const caveat = Caveat({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-caveat',
  display: 'swap',
});

/* Runs before paint: marks JS as available (scroll-reveal content starts hidden)
   and plays the logo intro once per browser session, unless motion is reduced. */
const bootScript = `(function () {
  var d = document.documentElement;
  d.classList.add('js');
  try {
    var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!reduce && !sessionStorage.getItem('sbl-intro')) {
      d.classList.add('show-intro');
      sessionStorage.setItem('sbl-intro', '1');
    }
  } catch (e) {}
})();`;

export const metadata: Metadata = {
  title: 'Sama Better Life | Psychology, Counselling & Learning Support',
  description:
    'Sama Better Life is a psychology and counselling clinic for mental health, child development and learning support, parenting and educational programmes, corporate wellness and the Better Life Academy. Book online or on WhatsApp.',
  icons: { icon: { url: '/assets/favicon.svg', type: 'image/svg+xml' } },
  openGraph: {
    type: 'website',
    title: 'Sama Better Life | Healing begins when you feel heard',
    description:
      'Mental health, counselling, child development, learning support, parenting, corporate wellness and the Better Life Academy, all in one caring place.',
  },
};

export const viewport: Viewport = {
  themeColor: '#134440',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${jakarta.variable} ${caveat.variable}`}
      data-scroll-behavior="smooth"
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: bootScript }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
