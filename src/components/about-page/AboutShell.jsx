'use client';

import '@/components/platforms-page/styles/platforms.css';
import '@/components/about-page/styles/about.css';
import PageShell, { useReveal } from '@/components/site/PageShell.jsx';
import { useSpotlight } from '@/components/about-page/lib/motion.js';
import AboutHero from '@/components/about-page/sections/AboutHero.jsx';
import StatsBand, { AboutTicker } from '@/components/about-page/sections/StatsBand.jsx';
import ChapterNav from '@/components/about-page/sections/ChapterNav.jsx';
import OurPromise from '@/components/about-page/sections/OurPromise.jsx';
import FairPlay from '@/components/about-page/sections/FairPlay.jsx';
import Entertainment from '@/components/about-page/sections/Entertainment.jsx';
import SafetySupport from '@/components/about-page/sections/SafetySupport.jsx';
import PlayerJourney from '@/components/about-page/sections/PlayerJourney.jsx';
import PlayerVoices from '@/components/about-page/sections/PlayerVoices.jsx';
import LegalInfo from '@/components/about-page/sections/LegalInfo.jsx';
import WaitingCta from '@/components/about-page/sections/WaitingCta.jsx';

/* /about-us — the Dinero Sweeps story, following the Bitsky About Us chapters (intro, fair play & coins,
   entertainment, safety & support, legal) inside the shared inner-page shell. platforms.css is loaded for the
   shared `.pg-k` label style. */
export default function AboutShell() {
  useReveal();
  useSpotlight();
  return (
    <PageShell current="/about-us" className="ab">
      <div className="ar-wrap">
        <AboutHero />
        <StatsBand />
      </div>
      <AboutTicker />
      <ChapterNav />
      <div className="ar-wrap ar-body">
        <OurPromise />
        <FairPlay />
        <Entertainment />
        <SafetySupport />
        <PlayerJourney />
        <PlayerVoices />
        <LegalInfo />
        <WaitingCta />
      </div>
    </PageShell>
  );
}
