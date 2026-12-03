'use client'

import { useEffect, useRef, useState } from 'react'
import SectionHeader from './SectionHeader'
import GameCard from './GameCard'

// Horizontally paged grid (swipe on mobile, arrows on desktop). rows = grid rows (CSS var --rows).
export default function PagedSection({ icon, title, rows, cards }) {
  const ref = useRef(null)
  const [edge, setEdge] = useState({ atStart: true, atEnd: false })
  useEffect(() => {
    const g = ref.current
    const u = () => setEdge({ atStart: g.scrollLeft < 4, atEnd: g.scrollLeft + g.clientWidth >= g.scrollWidth - 4 })
    g.addEventListener('scroll', u, { passive: true })
    const t = setTimeout(u, 300)
    return () => { g.removeEventListener('scroll', u); clearTimeout(t) }
  }, [])
  const reduce = typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
  const scroll = (dir) => ref.current.scrollBy({ left: dir * ref.current.clientWidth, behavior: reduce ? 'auto' : 'smooth' })
  return (
    <section className="hs pgs">
      <SectionHeader icon={icon} arrows={{ ...edge, scroll }}>{title}</SectionHeader>
      <div className="pg" ref={ref} style={{ '--rows': rows }}>
        {cards.map((c, i) => <GameCard key={i} {...c} />)}
      </div>
    </section>
  )
}
