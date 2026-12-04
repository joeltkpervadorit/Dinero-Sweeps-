'use client'

import Sprite from './Sprite'
import SectionHeader from './SectionHeader'
import { TICKER, WINNERS, CARD_NAMES, TOP10, PROMOS, PROVIDERS, LEADERS, PACKAGES, TOP10_FISH, ICON, ROUTES } from '../data/home'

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
      <div className="hw" key={`${dup}${i}`} aria-hidden={dup ? 'true' : undefined} title={`${LEADERS[k][0]} won ${amt} SC on ${CARD_NAMES[(i * 3) % 24]}`}>
        <Sprite kind="c" i={(i * 3) % 24} />
        <b>{LEADERS[k][0]}</b><em>{amt} SC</em>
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

// Ranked shelf with big neon numbers. Default = Top 10 games (top10.webp art); TopFish passes fish games with portrait covers.
export function Top10({ title = <>Top 10 <em>games</em></>, icon = ICON.top10, items = TOP10, kind = 't', href = ROUTES.arcade, className = '' }) {
  return (
    <section className={`hs hs-rank ${className}`.trim()}>
      <SectionHeader icon={icon} seeAll allHref={href}>{title}</SectionHeader>
      <div className="hs-tr">
        {items.map(([name, cat, art], k) => (
          <a className={`hg rk${k === 9 ? ' r10' : ''}`} href={href} key={name}>
            <span className="hg-n" aria-hidden="true">{k + 1}</span>
            <span className="hg-c"><Sprite kind={kind} i={art ?? k} /><span className="hg-i"><b>{name}</b><small>{cat}</small></span></span>
          </a>
        ))}
      </div>
    </section>
  )
}

export function TopFish() {
  return <Top10 className="hs-fish" title={<>Top 10 <em>fish games</em></>} icon={ICON.fishing} items={TOP10_FISH} kind="c" href={ROUTES.fishing} />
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

const kfmt = (n) => (n >= 1000 ? `${n / 1000}K` : String(n))

// Coin packages shelf (reference: "Available Packages"). Cards link to the store until a buy flow exists.
export function Packages() {
  return (
    <section className="hs">
      <SectionHeader icon={16} seeAll allHref={ROUTES.stores}>Available <em>packages</em></SectionHeader>
      <div className="hs-tr">
        {PACKAGES.map(([gc, sc, usd, tag]) => (
          <a className="pkg" href={ROUTES.stores} key={usd} aria-label={`${gc.toLocaleString('en-US')} Gold Coins plus ${sc} free Sweeps Coins for $${usd}`}>
            {tag && <span className="pkg-tag">{tag}</span>}
            <span className="pkg-art" aria-hidden="true"><Sprite kind="i" i={18} /><span className="hn-coin sc">S</span></span>
            <span className="pkg-row" aria-hidden="true"><span className="hn-coin gc">G</span><b className="gc">{kfmt(gc)}</b></span>
            <span className="pkg-row" aria-hidden="true"><span className="hn-coin sc">S</span><b>{sc}</b><small>For<br />free</small></span>
            <span className="pkg-btn" aria-hidden="true">${usd.toFixed(2)}</span>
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
