'use client'

import { useEffect, useState } from 'react'
import Sprite from './Sprite'
import Icon from './Icon'
import { SIDE_MENU, ROUTES } from '../data/home'
import { signOut } from '@/components/site/auth/session.js'

// Slide-in menu opened from the bottom bar's "Menu" item. Content/structure comes from data/home.js → SIDE_MENU.
// props: open, onClose, balances ({gc, sc}), tier / nextTier / xp / nextXp (VIP progress)
const short = (n) => (n >= 10000 ? new Intl.NumberFormat('en-US', { notation: 'compact', maximumFractionDigits: 1 }).format(n) : n.toLocaleString('en-US'))

// Rows whose href is a placeholder open a panel instead of navigating.
const ACTIONS = { '#support': 'support', '#download': 'download' }

const Chevron = ({ open }) => (
  <svg className={`sm-chev${open ? ' up' : ''}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6" /></svg>
)

export default function SideMenu({ open, onClose, onSupport, onDownload, balances = { gc: 10000, sc: 1 }, tier = 'Iron', nextTier = 'Bronze', xp = 0, nextXp = 50000 }) {
  const [games, setGames] = useState(true)
  const [bonus, setBonus] = useState(false)
  const pct = Math.max(0, Math.min(100, (xp / nextXp) * 100))

  useEffect(() => {
    if (!open) return
    const key = (e) => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', key)
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => { document.removeEventListener('keydown', key); document.body.style.overflow = prev }
  }, [open, onClose])

  const row = ([label, href, icon, badge]) => (
    <a key={label} className="sm-r" href={href} onClick={ACTIONS[href] ? (e) => { e.preventDefault(); onClose(); ({ support: onSupport, download: onDownload })[ACTIONS[href]]?.() } : onClose}><span className="sm-ri"><Sprite kind="i" i={icon} /></span><b>{label}</b>{badge && <em>{badge}</em>}</a>
  )
  const { main, bonuses, tournament, games: gameList, more, download } = SIDE_MENU

  return (
    <div className={`sm${open ? ' open' : ''}`} aria-hidden={!open}>
      <div className="sm-bd" onClick={onClose} />
      <aside className="sm-p" role="dialog" aria-modal="true" aria-label="Menu" inert={!open}>
        <button className="sm-x" type="button" aria-label="Close menu" onClick={onClose}><Icon name="close" /></button>

        <section className="sm-bal">
          <span className="sm-tag">Your Balance</span>
          <div className="sm-bal-in">
            <img className="sm-safe" src="/lobby/promos/daily-treasure.webp" alt="" width="120" height="120" />
            <div className="sm-coins">
              <div><span className="sm-c"><Sprite kind="i" i={16} /></span><b>{short(balances.gc)}</b></div>
              <div><span className="sm-c"><Sprite kind="i" i={17} /></span><b className="sc">{short(balances.sc)}</b></div>
            </div>
          </div>
          <div className="sm-acts">
            <a className="sm-b out" href={ROUTES.redeem} onClick={onClose}>Redeem</a>
            <a className="sm-b gold" href={ROUTES.stores} onClick={onClose}>Get Coins</a>
          </div>
        </section>

        <section className="sm-vip">
          <span className="sm-vb"><Sprite kind="i" i={21} /></span>
          <a className="sm-vt" href={ROUTES.vip} onClick={onClose}>
            <p><b>VIP Level</b><em>{tier}</em></p>
            <i role="progressbar" aria-label={`${tier} progress`} aria-valuemin="0" aria-valuemax={nextXp} aria-valuenow={xp}><u style={{ width: `${pct}%` }} /></i>
            <p className="sm-vn"><span>Next Level</span><span><em>{nextTier}</em> {short(nextXp)}</span></p>
          </a>
        </section>

        <p className="sm-tp">See our <a href="#reviews"><b>334 reviews</b></a> on <span><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#00b67a" d="M12 1.5l3 7.6 8.2.6-6.3 5.3 2 8-6.9-4.4-6.9 4.4 2-8L.8 9.7l8.2-.6z" /></svg>Trustpilot</span></p>

        <nav className="sm-g" aria-label="Menu">{main.map(row)}</nav>

        <div className="sm-g">
          <button className="sm-r sm-t" type="button" aria-expanded={bonus} onClick={() => setBonus(v => !v)}>
            <span className="sm-ri"><Sprite kind="i" i={bonuses[2]} /></span><b>{bonuses[0]}</b><em>{bonuses[1]}</em><Chevron open={bonus} />
          </button>
          {bonus && <div className="sm-sub">{bonuses[3].map(row)}</div>}
        </div>

        <div className="sm-g">{row(tournament)}</div>

        <div className="sm-g">
          <button className="sm-r sm-t" type="button" aria-expanded={games} onClick={() => setGames(v => !v)}>
            <span className="sm-ri"><Sprite kind="i" i={10} /></span><b>All Games</b><Chevron open={games} />
          </button>
          {games && <div className="sm-sub">{gameList.map(row)}</div>}
        </div>

        <nav className="sm-g" aria-label="More">{more.map(row)}</nav>
        <div className="sm-g">{row(download)}</div>
        <div className="sm-g">
          <button className="sm-r sm-out" type="button" onClick={() => { signOut(); window.location.assign(ROUTES.landing) }}>
            <span className="sm-ri"><Icon name="close" /></span><b>Log out</b>
          </button>
        </div>
      </aside>
    </div>
  )
}
