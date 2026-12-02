'use client'

import { useEffect, useRef, useState } from 'react'
import GameCard from './GameCard'
import Sprite from './Sprite'
import { CARD_NAMES } from '../data/home'

// "Can't decide what to play?" — Genie lamp + crystal ball. Click → spins 1.7s → shows a random game card.
// TODO: replace the random pick with a real recommendation call.
export default function Picker({ onPick }) {
  const [state, setState] = useState('idle') // idle | spin | won
  const [n, setN] = useState(0)
  const timer = useRef()
  useEffect(() => () => clearTimeout(timer.current), [])
  const reduce = typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
  const pick = () => {
    if (state === 'spin') return
    const k = Math.floor(Math.random() * 24)
    setState('spin')
    timer.current = setTimeout(() => { setN(k); setState('won'); onPick?.(k) }, reduce ? 50 : 1700)
  }
  const out = state === 'spin' ? 'The Genie is looking into the ball…' : state === 'won' ? `Your game: ${CARD_NAMES[n]}` : ' '
  return (
    <section className="hs">
      <div className={`pk${state === 'spin' ? ' spin' : ''}${state === 'won' ? ' won' : ''}`} aria-live="polite">
        <div className="pk-bg" aria-hidden="true">{Array.from({ length: 16 }, (_, k) => <Sprite key={k} kind="c" i={(k * 5) % 24} />)}</div>
        <h2>Can’t decide what to <em>play?</em></h2>
        <p>Let the Genie’s crystal ball choose a game just for you.</p>
        <div className="pk-st">
          <span className="pk-rg" aria-hidden="true"><i /><i /><i /></span>
          <span className="pk-orb" aria-hidden="true" />
          <span className="pk-mist" aria-hidden="true"><i /><i /></span>
          <img className="pk-lamp" src="/lobby/ui/lamp.webp" alt="" width="640" height="337" loading="lazy" />
          <span className="pk-sm" aria-hidden="true">{Array.from({ length: 10 }, (_, k) => <i key={k} />)}</span>
          <div className="pk-res"><GameCard ci={n} /></div>
        </div>
        <div className="pk-out">{out}</div>
        <button className="btn pk-b" type="button" disabled={state === 'spin'} onClick={pick}>{state === 'won' ? 'Pick again' : 'Pick for me'}</button>
      </div>
    </section>
  )
}
