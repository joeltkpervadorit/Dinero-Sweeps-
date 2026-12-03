'use client'

import { useEffect, useRef, useState } from 'react'
import SectionHeader from './SectionHeader'
import { TOURNAMENTS, ICON, ROUTES } from '../data/home'

const pad = (n) => String(n).padStart(2, '0')
const fmt = (s) => `${pad(Math.floor(s / 86400))}D : ${pad(Math.floor((s % 86400) / 3600))}H : ${pad(Math.floor((s % 3600) / 60))}M : ${pad(s % 60)}S`

// One clock for every card. DEMO: each tournament counts down from its `secs` after page load — replace with real start/end times.
function useNow() {
  const [now, setNow] = useState(null) // set after mount so server and client HTML match
  useEffect(() => {
    setNow(Date.now())
    const t = setInterval(() => setNow(Date.now()), 1000)
    return () => clearInterval(t)
  }, [])
  return now
}

// Tournament shelf: portrait cards with a title ribbon, live / upcoming countdown and prize pool.
export default function Tournaments() {
  const ref = useRef(null)
  const start = useRef(null)
  const now = useNow()
  if (now && !start.current) start.current = now
  const [edge, setEdge] = useState({ atStart: true, atEnd: false })
  useEffect(() => {
    const g = ref.current
    const u = () => setEdge({ atStart: g.scrollLeft < 4, atEnd: g.scrollLeft + g.clientWidth >= g.scrollWidth - 4 })
    g.addEventListener('scroll', u, { passive: true })
    const t = setTimeout(u, 300)
    return () => { g.removeEventListener('scroll', u); clearTimeout(t) }
  }, [])
  const scroll = (dir) => {
    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    ref.current.scrollBy({ left: dir * ref.current.clientWidth, behavior: reduce ? 'auto' : 'smooth' })
  }
  const left = (secs) => (now ? Math.max(0, secs - Math.floor((now - start.current) / 1000)) : secs)

  return (
    <section className="hs">
      <SectionHeader icon={ICON.winners} arrows={{ ...edge, scroll }}>Tournaments</SectionHeader>
      <div className="hs-tr tn-tr" ref={ref}>
        {TOURNAMENTS.map(({ name, img, live, secs, prize }) => (
          <a className={`tn${live ? ' live' : ''}`} href={ROUTES.arcade} key={name}>
            <img src={img} alt="" loading="lazy" />
            <span className="tn-rb">{name}</span>
            {live && <span className="tn-live"><i />Live</span>}
            <span className="tn-ft">
              <span className="tn-cd" suppressHydrationWarning>{live ? 'Ends in' : 'Starts in'} <b>{fmt(left(secs))}</b></span>
              <span className="tn-pz">Prize pool <b>{prize}</b></span>
            </span>
          </a>
        ))}
      </div>
    </section>
  )
}
