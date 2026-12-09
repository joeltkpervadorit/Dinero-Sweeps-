'use client'

import { useState } from 'react'
import Sprite from './Sprite'
import Icon from './Icon'
import AccountMenu from '@/components/site/AccountMenu.jsx'
import { NAV_LINKS, ROUTES } from '../data/home'

const full = (n, sc) => n.toLocaleString('en-US', { maximumFractionDigits: sc ? 2 : 0 })
// 10K / 1.2M style like the reference; small numbers stay exact
const short = (n, sc) => (n >= 10000 ? new Intl.NumberFormat('en-US', { notation: 'compact', maximumFractionDigits: 1 }).format(n) : full(n, sc))

const COINS = [['gc', 'G', 'Gold Coins'], ['sc', 'S', 'Sweeps Coins']]

// props: balances ({gc, sc} numbers), avatar (icon index in icons.webp — replace with <img src={user.avatarUrl}>),
// tier/xp/nextXp (VIP progress), active (link label), unread (bell dot)
export default function Navbar({
  balances = { gc: 10000, sc: 5 }, avatar = 24, tier = 'Iron', xp = 0, nextXp = 500, active = 'Lobby', unread = false,
  onBuy, onSearch, onBell, onMode,
}) {
  const [mode, setMode] = useState('sc')
  const isSc = mode === 'sc'
  const pick = (next) => { setMode(next); onMode?.(next) }
  const links = NAV_LINKS.map(([l, href]) => <a key={l} href={href} aria-current={l === active ? 'page' : undefined}>{l}</a>)
  const pct = Math.max(0, Math.min(100, (xp / nextXp) * 100))
  const amount = isSc ? balances.sc : balances.gc
  const label = `${full(amount, isSc)} ${isSc ? 'Sweeps' : 'Gold'} Coins`
  return (
    <header className="hn">
      <div className="hn-r">
        <div className="hn-start"><a className="hn-logo" href={ROUTES.lobby} aria-label="Dinero Sweeps home"><img src="/lobby/brand/logo-neon.webp" alt="Dinero Sweeps" width="460" height="316" fetchPriority="high" /></a></div>
        <nav className="hn-lk" aria-label="Main">{links}</nav>
        <span className="hn-sp" />
        <div className="hn-tier" title={`${tier} · ${xp.toLocaleString('en-US')} / ${nextXp.toLocaleString('en-US')} XP`}>
          <span className="hn-tav"><Sprite kind="i" i={avatar} /></span>
          <span className="hn-tx">
            <b>{tier}</b>
            <i role="progressbar" aria-label={`${tier} tier progress`} aria-valuemin="0" aria-valuemax={nextXp} aria-valuenow={xp}><u style={{ width: `${pct}%` }} /></i>
          </span>
        </div>
        <div className="hn-wal" data-mode={mode}>
          <div className="hn-seg" role="radiogroup" aria-label="Coin type">
            <span className="hn-seg-hl" aria-hidden="true" />
            {COINS.map(([k, sym, name]) => (
              <button key={k} type="button" role="radio" aria-checked={mode === k} aria-label={name} title={name} onClick={() => pick(k)}>
                <span className={`hn-coin ${k}`} aria-hidden="true">{sym}</span><span className="hn-seg-t" aria-hidden="true">{k.toUpperCase()}</span>
              </button>
            ))}
          </div>
          <b key={mode} className="hn-amt" aria-live="polite" aria-label={label} title={label}>{short(amount, isSc)}</b>
          <button className="hn-buy" type="button" aria-label="Buy Gold Coins" onClick={onBuy}><Icon name="plus" /></button>
        </div>
        <div className="hn-end">
          <button className="hn-ib hn-se" type="button" aria-label="Search" onClick={onSearch}><Icon name="search" /></button>
          <button className="hn-ib hn-bell" type="button" aria-label={unread ? 'Notifications, new' : 'Notifications'} onClick={onBell}><Icon name="bell" />{unread && <span className="hn-dot" />}</button>
          <AccountMenu><span className="hn-av"><Sprite kind="i" i={avatar} /></span></AccountMenu>
        </div>
      </div>
    </header>
  )
}
