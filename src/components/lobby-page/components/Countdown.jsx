'use client'

import { useEffect, useState } from 'react'

const pad = (n) => String(n).padStart(2, '0')
const Box = ({ v, label }) => (
  <span><strong key={v} className="tk">{v}</strong><small>{label}</small></span>
)

// endsAt = timestamp (ms). DEMO: if omitted it counts down from `demoSeconds` after page load. Replace with the real event end time.
export default function Countdown({ endsAt, demoSeconds = 50364 }) {
  // Time-dependent state is set after mount so the server HTML and the first client render match.
  const [clock, setClock] = useState(null)
  useEffect(() => {
    const end = endsAt ?? Date.now() + demoSeconds * 1000
    const tick = () => setClock({ end, now: Date.now() })
    tick()
    const t = setInterval(tick, 1000)
    return () => clearInterval(t)
  }, [endsAt, demoSeconds])
  const r = clock ? Math.max(0, Math.floor((clock.end - clock.now) / 1000)) : 0
  return (
    <div className="hy-cd" role="timer" aria-label="Time left">
      <Box v={pad(Math.floor(r / 86400))} label="Days" /><b>:</b>
      <Box v={pad(Math.floor((r % 86400) / 3600))} label="Hrs" /><b>:</b>
      <Box v={pad(Math.floor((r % 3600) / 60))} label="Min" /><b>:</b>
      <Box v={pad(r % 60)} label="Sec" />
    </div>
  )
}
