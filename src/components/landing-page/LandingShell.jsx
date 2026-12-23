'use client';

import '@/components/landing-page/styles/landing-page.css';
import '@/components/landing-page/styles/landing-page-mobile.css';
import '@/components/landing-page/styles/landing-page-extras.css';
import '@/components/landing-page/styles/hero.css';
import IconSprite from '@/components/landing-page/components/IconSprite.jsx';
import SiteHeader from '@/components/landing-page/sections/SiteHeader.jsx';
import Atmosphere from '@/components/landing-page/sections/Atmosphere.jsx';
import Hero from '@/components/landing-page/sections/Hero.jsx';
import Ticker from '@/components/landing-page/sections/Ticker.jsx';
import WishOne from '@/components/landing-page/sections/WishOne.jsx';
import NoPurchase from '@/components/landing-page/sections/NoPurchase.jsx';
import SlotGames from '@/components/landing-page/sections/SlotGames.jsx';
import FishingGames from '@/components/landing-page/sections/FishingGames.jsx';
import ExclusivePlatforms from '@/components/landing-page/sections/ExclusivePlatforms.jsx';
import GameLobby from '@/components/landing-page/sections/GameLobby.jsx';
import WishTwo from '@/components/landing-page/sections/WishTwo.jsx';
import WhyPlay from '@/components/landing-page/sections/WhyPlay.jsx';
import HowToPlay from '@/components/landing-page/sections/HowToPlay.jsx';
import Doors from '@/components/landing-page/sections/Doors.jsx';
import Testimonials from '@/components/landing-page/sections/Testimonials.jsx';
import Leaderboard from '@/components/landing-page/sections/Leaderboard.jsx';
import WishThree from '@/components/landing-page/sections/WishThree.jsx';
import TrustFeatures from '@/components/landing-page/sections/TrustFeatures.jsx';
import Faq from '@/components/landing-page/sections/Faq.jsx';
import FollowUs from '@/components/landing-page/sections/FollowUs.jsx';
import SiteFooter from '@/components/landing-page/sections/SiteFooter.jsx';
import Mascot from '@/components/landing-page/mascot/Mascot.jsx';
import GenieSmoke from '@/components/landing-page/GenieSmoke/GenieSmoke.jsx';
import PageSound from '@/components/landing-page/PageSound/PageSound.jsx';
import WelcomeToast from '@/components/landing-page/WelcomeToast/WelcomeToast.jsx';
import Intro from '@/components/landing-page/sections/Intro.jsx';
import LandingEffects from '@/components/landing-page/LandingEffects.jsx';

export default function LandingShell() {
  return (
    <>
      <div className="ds">
        <IconSprite />
        <SiteHeader />
        <main>
          <Atmosphere />
          <Hero />
          <ExclusivePlatforms />
          <FishingGames />
          <SlotGames />
          <Ticker />
          <WishOne />
          <GameLobby />
          <div className="c2">
            <WishTwo />
            <WhyPlay />
            <NoPurchase />
            <HowToPlay />
            <TrustFeatures />
            <Doors />
            <Testimonials />
            <Faq />
            <Leaderboard />
          </div>
          <div className="c3">
            <WishThree />
            <FollowUs />

          </div>
        </main>
        <SiteFooter />
      </div>
      <Mascot />
      <GenieSmoke />
      <PageSound />
      <WelcomeToast />
      <Intro />
      <LandingEffects />
    </>
  );
}
