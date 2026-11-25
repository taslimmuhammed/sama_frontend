import { About } from '@/components/About';
import { Beyond, HowItWorks } from '@/components/Beyond';
import { Booking } from '@/components/Booking';
import { Breathe } from '@/components/Breathe';
import { Contact } from '@/components/Contact';
import { Faq } from '@/components/Faq';
import { FloatingActions } from '@/components/FloatingActions';
import { Footer } from '@/components/Footer';
import { Header } from '@/components/Header';
import { Hero, Marquee } from '@/components/Hero';
import { Intro } from '@/components/Intro';
import { LearningHub } from '@/components/LearningHub';
import { MoodCheckin } from '@/components/MoodCheckin';
import { Services } from '@/components/Services';
import { SiteProvider } from '@/components/SiteProvider';
import { Specialists } from '@/components/Specialists';
import { SvgSprite } from '@/components/SvgSprite';
import { CLINIC } from '@/lib/site';

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'MedicalClinic',
  name: CLINIC.name,
  slogan: 'Healing begins when you feel heard.',
  description:
    'A comprehensive platform dedicated to mental health, counselling, child development, learning support, corporate wellness, parenting, education and personal development.',
  telephone: '+91-97466-39774',
  email: CLINIC.email,
};

export default function Home() {
  return (
    <SiteProvider>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <a className="skip-link" href="#main">Skip to content</a>
      <SvgSprite />
      <Intro />
      <Header />

      <main id="main">
        <Hero />
        <Marquee />
        <Services />
        <MoodCheckin />
        <About />
        <LearningHub />
        <Specialists />
        <HowItWorks />
        <Beyond />
        <Breathe />
        <Booking />
        <Faq />
        <Contact />
      </main>

      <Footer />
      <FloatingActions />
    </SiteProvider>
  );
}
