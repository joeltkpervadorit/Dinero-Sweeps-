'use client'

import { useState } from 'react'
import Sprite from './Sprite'
import Icon from './Icon'
import { CARD_NAMES, STUDIOS, ROUTES } from '../data/home'

// One portrait game card. `art` replaces the sprite (used by the big featured cards).
export default function GameCard({ ci = 0, tag = '', big = false, art = null, name, studio }) {
  const [fav, setFav] = useState(false)
  const title = name ?? CARD_NAMES[ci]
  const by = studio ?? STUDIOS[ci % 6]
  return (
    <div className={`pc${big ? ' big' : ''}`}>
      <a className="pc-a" href={ROUTES.arcade} aria-label={`Play ${title}`}>
        {art || <Sprite kind="c" i={ci} />}
        <span className="pc-tx"><b>{title}</b><small>{by}</small></span>
      </a>
      {tag === 'hot' && <span className="pc-tag">Hot</span>}
      {tag === 'new' && <span className="pc-tag new">New</span>}
      <button className="pc-h" type="button" aria-label="Add to favourites" aria-pressed={fav} onClick={() => setFav((f) => !f)}><Icon name="heart" /></button>
    </div>
  )
}
