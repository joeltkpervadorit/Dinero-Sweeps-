'use client'

import Sprite from './Sprite'
import SectionHeader from './SectionHeader'
import { TICKER, WINNERS, CARD_NAMES, TOP10, PROMOS, PROVIDERS, ICON, ROUTES } from '../data/home'

export function Ticker() {
  return (
    <div className="tick" aria-hidden="true">
      <div className="tick-in">
        {[0, 1].map((n) => <div className="tick-tr" key={n}>{TICKER.map((w) => <span key={w}>{w}</span>)}</div>)}
      </div>
    </div>
  )
}

// Recent winners marquee. The list is rendered twice so the CSS loop is seamless.
export function RecentWinners() {
  const set = (dup) => WINNERS.map((amt, k) => {
    const i = k + 1
    return (
      <div className="hw" key={`${dup}${i}`} aria-hidden={dup ? 'true' : undefined}>
        <Sprite kind="i" i={24 + ((i * 5) % 24)} />
        <div><b>Player****{i}</b><small>{CARD_NAMES[(i * 3) % 24]}</small><em>{amt} SC</em></div>
      </div>
    )
  })
  return (
    <section className="hs">
      <SectionHeader icon={ICON.winners}>Recent <em>winners</em></SectionHeader>
      <div className="hw-tk"><div className="hw-in">{set('')}{set('d')}</div></div>
    </section>
  )
}

export function Top10() {
  return (
    <section className="hs">
      <SectionHeader icon={ICON.top10} seeAll>Top 10 <em>games</em></SectionHeader>
      <div className="hs-tr">
        {TOP10.map(([name, cat], k) => (
          <a className="hg rk" href={ROUTES.arcade} key={name}>
            <span className="hg-n" aria-hidden="true">{k + 1}</span>
            <Sprite kind="t" i={k} /><b>{name}</b><small>{cat}</small>
          </a>
        ))}
      </div>
    </section>
  )
}

export function HotPromotions() {
  return (
    <section className="hs">
      <SectionHeader icon={ICON.promos} seeAll>Hot <em>promotions</em></SectionHeader>
      <div className="hp">
        {PROMOS.map((p) => (
          <a className="hp-c" href={p.href} key={p.title}>
            <span className="ph" style={{ background: `url(${p.img}) center/cover no-repeat` }} />
            <div className="hp-tx"><b>{p.title}</b><p>{p.line}</p><span className="btn sm">{p.cta}</span></div>
          </a>
        ))}
      </div>
    </section>
  )
}

export function GameProviders() {
  return (
    <section className="hs">
      <SectionHeader icon={ICON.providers}>Game <em>providers</em></SectionHeader>
      <div className="hs-tr">
        {PROVIDERS.map(([n, ic]) => <a className="hv pv" href={ROUTES.platforms} key={n}><Sprite kind="i" i={ic} /><b>{n}</b></a>)}
      </div>
    </section>
  )
}
