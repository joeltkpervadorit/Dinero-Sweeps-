'use client'

import Sprite from './Sprite'
import Icon from './Icon'
import { NAV_LINKS, ROUTES } from '../data/home'

// props: balance (string), avatar (icon index in icons.webp — replace with <img src={user.avatarUrl}>), active (link label)
export default function Navbar({ balance = '0.00', avatar = 24, active = 'Lobby', onBuy, onSearch, onBell }) {
  const links = NAV_LINKS.map(([l, href]) => <a key={l} href={href} aria-current={l === active ? 'page' : undefined}>{l}</a>)
  return (
    <header className="hn">
      <div className="hn-r">
        <a className="hn-logo" href={ROUTES.lobby} aria-label="Dinero Sweeps home"><img src="/lobby/brand/logo-neon.webp" alt="Dinero Sweeps" width="460" height="316" fetchPriority="high" /></a>
        <nav className="hn-lk" aria-label="Main">{links}</nav>
        <span className="hn-sp" />
        <button className="hn-ib" type="button" aria-label="Search" onClick={onSearch}><Icon name="search" /></button>
        <div className="hn-bal">
          <Sprite kind="i" i={16} /><b>{balance}</b>
          <button className="hn-buy" type="button" aria-label="Buy coins" onClick={onBuy}><Icon name="plus" /></button>
        </div>
        <button className="hn-ib" type="button" aria-label="Notifications" onClick={onBell}><Icon name="bell" /></button>
        <span className="hn-av"><Sprite kind="i" i={avatar} /></span>
      </div>
      <nav className="hn-t" aria-label="Categories">{links}</nav>
    </header>
  )
}
