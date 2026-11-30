'use client';

import '@/components/platforms-page/styles/platforms.css';
import PageShell, { scrollToId, useReveal } from '@/components/site/PageShell.jsx';
import NoPurchase from '@/components/site/NoPurchase.jsx';
import ExclusivePlatforms from '@/components/site/ExclusivePlatforms.jsx';
import PlatformsHero from '@/components/platforms-page/sections/PlatformsHero.jsx';
import PlatformGames from '@/components/platforms-page/sections/PlatformGames.jsx';
import HowItWorks from '@/components/platforms-page/sections/HowItWorks.jsx';
import JoinBanner from '@/components/platforms-page/sections/JoinBanner.jsx';

/* /platforms — guest view of the Platform Games page. */
export default function PlatformsShell() {
  useReveal();
  return (
    <PageShell current="/platforms" className="pg">
      <div className="ar-wrap">
        <PlatformsHero onBrowse={() => scrollToId('pg-games')} />
      </div>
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
