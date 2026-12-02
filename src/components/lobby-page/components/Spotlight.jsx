'use client'

import Sprite from './Sprite'
import GameCard from './GameCard'
import { FX } from '../data/fx'

const Bolt = ({ b }) => (
  <svg viewBox={`0 0 ${b.w} ${b.h}`} preserveAspectRatio="none">
    <path className="g" d={b.glow} /><path d={b.main} /><path className="br" d={b.branch.trim()} />
  </svg>
)

// Provider panel: big character art on top, 2-row card shelf overlapping the bottom, effects behind the cards.
//   theme "fire"  → rising embers + falling sparks (volcano)
//   theme "storm" → sky lightning flashes + bolts under the cards (Zeus)
export default function Spotlight({ name, img, theme = 'fire', ih = 1201, chipIcon, cards }) {
  const storm = theme === 'storm'
  return (
    <section className="hs pgs">
      <div className={`sp fire${storm ? ' storm' : ''}`}>
        <div className="sp-art">
          <img className="sp-img" src={img} alt="" width="1100" height={ih} loading="lazy" />
          {storm && <span className="sp-fl" aria-hidden="true" />}
          {storm && <span className="sp-sky" aria-hidden="true">{FX.sky.map((b, i) => <Bolt key={i} b={b} />)}</span>}
          {!storm && <span className="sp-fall" aria-hidden="true">{FX.fall.map((s, i) => <i key={i} style={s} />)}</span>}
          <span className="sp-chip"><Sprite kind="i" i={chipIcon} /><span>Provider · <b>{name}</b></span></span>
        </div>
        <span className="sp-fx" aria-hidden="true">
          <span className="sp-sm"><i /><i /><i /></span>
          {storm && <span className="sp-bt">{FX.bolts.map((b, i) => <Bolt key={i} b={b} />)}</span>}
          <span className="sp-em">{FX.embers.map((s, i) => <i key={i} style={s} />)}</span>
        </span>
        <div className="pg" style={{ '--rows': 2 }}>{cards.map((c, i) => <GameCard key={i} {...c} />)}</div>
      </div>
    </section>
  )
}
