import Script from 'next/script';

import GlobalBg from './components/GlobalBg';
import IntroVideo from './components/IntroVideo';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import FeaturesStrip from './components/FeaturesStrip';
import CCCBanner from './components/CCCBanner';
import WelcomeSection from './components/WelcomeSection';
import FeaturedProperties from './components/FeaturedProperties';
import Marquee from './components/Marquee';
import CircuCD from './components/CircuCD';
import ServicesOverview from './components/ServicesOverview';
import Experiences from './components/Experiences';
import AboutSplit from './components/AboutSplit';
import FloatingGrid from './components/FloatingGrid';
import Testimonials from './components/Testimonials';
import JournalPreview from './components/JournalPreview';
import ParticleSphere from './components/ParticleSphere';
import GlobalPresence from './components/GlobalPresence';
import Newsletter from './components/Newsletter';
import Footer from './components/Footer';
import BackToTop from './components/BackToTop';

export default function HomePage() {
  return (
    <>
      <GlobalBg />
      <IntroVideo />
      <Navbar />
      <Hero />
      <FeaturesStrip />
      <CCCBanner />
      <WelcomeSection />

      <div className="mid-bg-wrap">
        <FeaturedProperties />
        <Marquee />
        <CircuCD />
        <ServicesOverview />
        <Experiences />
        <AboutSplit />
        <FloatingGrid />
        <Testimonials />
        <JournalPreview />
        <ParticleSphere />
        <GlobalPresence />
        <Newsletter />
      </div>

      <Footer />
      <BackToTop />

      <Script
        src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.2/gsap.min.js"
        strategy="afterInteractive"
      />
      <Script src="/transitions.js" strategy="afterInteractive" />
      <Script src="/social-links.js" strategy="afterInteractive" />
      <Script src="/robot-chat.js" strategy="afterInteractive" />
      <Script src="/parallax.js" strategy="afterInteractive" />
      <Script src="/homepage-init.js" strategy="afterInteractive" />
    </>
  );
}
