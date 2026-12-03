'use client'

import { useState } from 'react'
import { usePathname } from 'next/navigation'
import { BOTTOM_NAV } from '../data/home'

// CSS bottom bar. Icons live in /lobby/ui/nav/{name}-p.webp (purple, idle) and -g.webp (gold, active).
// Tapping an item turns it gold and plays a pop burst. Routes come from data/home.js → BOTTOM_NAV.
const ICONS = ['menu', 'casino', 'arcade', 'store', 'redeem']

export default function BottomNav() {
  const path = usePathname()
  const routeIdx = BOTTOM_NAV.findIndex(([, href]) => href.split('?')[0] === path)
  const [picked, setPicked] = useState(null)
  const [pop, setPop] = useState(0)
  const active = picked ?? (routeIdx < 0 ? 0 : routeIdx)

  return (
    <nav className="bnv" aria-label="Quick menu">
      {BOTTOM_NAV.map(([label, href], i) => {
        const on = i === active
        return (
          <a
            key={label}
            href={href}
            className={`bn-i${i === 2 ? ' bn-c' : ''}${on ? ' on' : ''}`}
            aria-current={on ? 'page' : undefined}
            onPointerDown={() => { setPicked(i); setPop(p => p + 1) }}
          >
            <span className="bn-ic" key={on ? `on${pop}` : 'off'}>
              <img className="bn-p" src={`/lobby/ui/nav/${ICONS[i]}-p.webp`} alt="" width="160" height="160" />
              <img className="bn-g" src={`/lobby/ui/nav/${ICONS[i]}-g.webp`} alt="" width="160" height="160" />
              {on && <i className="bn-burst" aria-hidden="true" />}
            </span>
            <b>{label}</b>
          </a>
        )
      })}
      {[0, 1, 2, 3, 4, 5].map(n => <i key={n} className={`bn-sp s${n}`} aria-hidden="true" />)}
    </nav>
  )
}
