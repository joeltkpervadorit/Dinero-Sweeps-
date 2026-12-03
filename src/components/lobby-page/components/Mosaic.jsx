'use client'

import SectionHeader from './SectionHeader'
import GameCard from './GameCard'

// One big featured card + 10 small cards. flip puts the big card on the right.
export default function Mosaic({ icon, title, flip = false, featured, cards }) {
  return (
    <section className="hs">
      <SectionHeader icon={icon}>{title}</SectionHeader>
      <div className={`mz${flip ? ' flip' : ''}`}>
        <GameCard big tag="new" art={featured.art} name={featured.name} studio={featured.studio} />
        {cards.map((c, i) => <GameCard key={i} {...c} />)}
      </div>
    </section>
  )
}
