'use client'

import './styles/base.css'
import './styles/footer.css'
import './styles/home.css'
import { useEffect, useMemo, useRef } from 'react'
import WorldLayers from './components/WorldLayers'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import QuickLinks from './components/QuickLinks'
import CategoryBar from './components/CategoryBar'
import { Ticker, RecentWinners, Top10, TopFish, HotPromotions, Packages, GameProviders } from './components/Sections'
import Spotlight from './components/Spotlight'
import Mosaic from './components/Mosaic'
import PagedSection from './components/PagedSection'
import FeaturedArt from './components/FeaturedArt'
import Picker from './components/Picker'
import Leaderboard from './components/Leaderboard'
import Tournaments from './components/Tournaments'
import Footer from './components/Footer'
import useReveal from './hooks/useReveal'
import scrollFx from './effects/scrollFx'
import { makeCardIds, ICON } from './data/home'

/* The lobby shown after Log in / Sign up (route: /lobby). `.ds .hmp` wrappers are required: all layout uses container
   queries on `.ds` (container-name: page). The lobby CSS is scoped under `.hmp` so it cannot leak into other pages. */
export default function LobbyShell() {
  const root = useRef(null)
  const main = useRef(null)
  const ids = useMemo(makeCardIds, [])
  useReveal(root)
  useEffect(() => scrollFx(main.current), [])
  return (
    <div className="ds hmp" ref={root}>
      <WorldLayers />
      <Navbar />
      <main className="hm" ref={main}>
        <Hero />
        <QuickLinks />
        <CategoryBar />
        <Ticker />
        <RecentWinners />
        <Top10 />
        <Spotlight name="Provider one" img="/lobby/spotlight/volcano.webp" theme="fire" ih={1201} chipIcon={22} cards={ids.spotOne} />
        <Mosaic icon={ICON.landed} title={<>Just <em>landed</em></>} featured={{ name: 'Piggy Treasure', studio: 'Lamp Labs', art: <FeaturedArt src="/lobby/featured/pig.webp" variant="zap" eyes={[[42.5, 27.8], [56.2, 27.6]]} /> }} cards={ids.landed} />
        <PagedSection icon={ICON.slots} title={<>Slots <em>games</em></>} rows={4} cards={ids.slots} />
        {/* <HotPromotions /> */}
        <Packages />
        <Mosaic flip icon={ICON.newGames} title={<>New <em>games</em></>} featured={{ name: 'Spooky Paws', studio: 'Mirage Play', art: <FeaturedArt src="/lobby/featured/spooky-cat.webp" variant="spooky" eyes={[[37.8, 23.5], [47.8, 20.9]]} /> }} cards={ids.newGames} />
        <Tournaments />
        <Spotlight name="Provider two" img="/lobby/spotlight/zeus.webp" theme="storm" ih={1289} chipIcon={15} cards={ids.spotTwo} />
        <PagedSection icon={ICON.live} title={<>Live <em>casino</em></>} rows={3} cards={ids.live} />
        <TopFish />
        <Mosaic icon={ICON.table} title={<>Table <em>games</em></>} featured={{ name: 'Tiger Splash', studio: 'Sultan Studio', art: <FeaturedArt src="/lobby/featured/tiger.webp" variant="splash" /> }} cards={ids.table} />
        <PagedSection icon={ICON.fishing} title={<>Fishing <em>games</em></>} rows={3} cards={ids.fishing} />
        <GameProviders />
        <div className="duo"><Picker /><Leaderboard /></div>
      </main>
      <Footer />
    </div>
  )
}
