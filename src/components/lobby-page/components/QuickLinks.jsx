'use client'

import { useEffect, useState } from 'react'
import Sprite from './Sprite'
import { QUICK_LINKS } from '../data/home'

const pad = (n) => String(n).padStart(2, '0')
const fmt = (s) => [s / 86400, (s % 86400) / 3600, (s % 3600) / 60, s % 60].map((n) => pad(Math.floor(n))).join(':')

// DEMO: counts down from `secs` after page load. Replace with the real event end time.
function Timer({ secs }) {
  const [left, setLeft] = useState(secs)
  useEffect(() => {
    const end = Date.now() + secs * 1000
    const t = setInterval(() => setLeft(Math.max(0, Math.round((end - Date.now()) / 1000))), 1000)
    return () => clearInterval(t)
  }, [secs])
  return <span className="qk-t" role="timer" aria-label="Time left">{fmt(left)}</span>
}

// Genie smoke that drifts behind the icons and ties them to the hero art above.
const Smoke = () => (
  <svg className="qk-sm" viewBox="0 0 400 100" preserveAspectRatio="none" aria-hidden="true">
    <defs>
      <linearGradient id="qk-g" x1="0" x2="1">
        <stop offset="0" stopColor="#7b3cff" stopOpacity="0" /><stop offset=".2" stopColor="#b04bff" /><stop offset=".5" stopColor="#fe49f3" />
        <stop offset=".8" stopColor="#ffb648" /><stop offset="1" stopColor="#ffcf5a" stopOpacity="0" />
      </linearGradient>
    </defs>
    <path className="qk-s1" d="M0 58C50 20 90 30 140 56S240 84 290 50S370 26 400 52" />
    <path className="qk-s2" d="M0 44C60 78 100 72 150 46S250 22 300 56S370 74 400 42" />
  </svg>
)

// Four shortcuts floating out of the hero: Flash sale · Join now (tournament countdown) · Refer a friend · Daily rewards.
export default function QuickLinks() {
  return (
    <nav className="qk" aria-label="Quick links">
      <Smoke />
      {QUICK_LINKS.map(({ label, href, icon, img, badge, secs, glow }, i) => (
        <a className="qk-a" href={href} key={label} style={{ '--g': glow, '--d': `${i * -0.9}s` }}>
          <span className="qk-st">
            <span className="qk-fl">
              {img ? <img className="qk-ic qk-im" src={img} alt="" width="280" height="280" /> : <Sprite kind="i" i={icon} className="qk-ic" />}
            </span>
            {badge ? <b className="qk-n" aria-label={`${badge} offers`}>{badge}</b> : null}
          </span>
          <span className="qk-b">{label}</span>
          {secs ? <Timer secs={secs} /> : null}
        </a>
      ))}
    </nav>
  )
}
