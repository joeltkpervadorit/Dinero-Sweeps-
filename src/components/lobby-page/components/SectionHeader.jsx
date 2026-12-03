'use client'

import Sprite from './Sprite'
import Icon from './Icon'
import { ROUTES } from '../data/home'

// Section title row: glossy icon + title (children = JSX with an <em> accent word) + optional "See all" link or prev/next arrows.
export default function SectionHeader({ icon, children, seeAll = false, allHref = ROUTES.arcade, arrows = null }) {
  return (
    <header className="hs-h">
      <Sprite kind="i" i={icon} className="hs-ic" />
      <h2>{children}</h2>
      {seeAll && <a className="hs-all" href={allHref}>See all</a>}
      {arrows && (
        <span className="hs-ctl">
          <a href={ROUTES.arcade}>All</a>
          <button type="button" aria-label="Previous" disabled={arrows.atStart} onClick={() => arrows.scroll(-1)}><Icon name="prev" /></button>
          <button type="button" aria-label="Next" disabled={arrows.atEnd} onClick={() => arrows.scroll(1)}><Icon name="next" /></button>
        </span>
      )}
    </header>
  )
}
