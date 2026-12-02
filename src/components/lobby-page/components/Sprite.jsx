'use client'

// Draws one cell of a sprite sheet (CSS background-position). kind: 'c' game cover 6x4 · 't' top-10 5x2 · 'i' icon 8x6
const COLS = { c: 6, t: 5, i: 8 }
export default function Sprite({ kind, i, className = '' }) {
  const n = COLS[kind]
  return <span className={`ph sx sx-${kind} ${className}`.trim()} style={{ '--c': i % n, '--r': Math.floor(i / n) }} />
}
