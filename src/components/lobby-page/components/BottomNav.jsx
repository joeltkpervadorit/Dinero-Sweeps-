'use client'

import { BOTTOM_NAV } from '../data/home'
// The bar is ONE image (ui/bottom-nav.webp, labels baked in). Five invisible tap zones (.b1–.b5) sit on top.
// Swap <a> for your router <Link> and set the real routes in data/home.js → BOTTOM_NAV.
export default function BottomNav() {
  return (
    <nav className="bnv" aria-label="Quick menu">
      <img src="/lobby/ui/bottom-nav.webp" alt="" width="1200" height="284" />
      {BOTTOM_NAV.map(([label, href], i) => <a key={label} className={`b${i + 1}`} href={href} aria-label={label} />)}
    </nav>
  )
}
