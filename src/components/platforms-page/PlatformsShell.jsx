'use client';

import { useEffect } from 'react';
import PageShell, { scrollToId, useReveal } from '@/components/site/PageShell.jsx';
import '@/components/platforms-page/styles/platforms.css';
import NoPurchase from '@/components/site/NoPurchase.jsx';
import ExclusivePlatforms from '@/components/site/ExclusivePlatforms.jsx';
import PlatformsHero from '@/components/platforms-page/sections/PlatformsHero.jsx';
import PlatformGames from '@/components/platforms-page/sections/PlatformGames.jsx';
import HowItWorks from '@/components/platforms-page/sections/HowItWorks.jsx';
import JoinBanner from '@/components/platforms-page/sections/JoinBanner.jsx';
import { initPlatformsMotion } from '@/components/platforms-page/lib/motion.js';

/* /platforms — guest view of the Platform Games page, styled after the landing page. */
export default function PlatformsShell() {
  useReveal();
  useEffect(() => initPlatformsMotion(), []);
  return (
    <PageShell current="/platforms" className="pg">
      <PlatformsHero onBrowse={() => scrollToId('pg-games')} />
      <div className="ar-wrap ar-body">
        <PlatformGames />
        <HowItWorks />
        <ExclusivePlatforms next="/platforms" />
        <JoinBanner />
        <NoPurchase />
      </div>
    </PageShell>
  );
}
