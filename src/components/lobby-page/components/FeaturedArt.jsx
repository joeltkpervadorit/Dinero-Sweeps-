'use client'

// Big featured-card artwork with a per-character effect:
//   zap     → electric crackle + star flash from the eyes   (pig)
//   spooky  → red eye glow + orbiting purple rings          (cat)
//   splash  → falling pink petals                           (tiger)
// eyes = [[left%, top%], ...] positions of the glowing eyes on the 1159x1358 source art.
const Zap = ({ k }) => (
  <svg className="zp" viewBox="-50 -50 100 100">
    {[0, 1, 2, 3, 4].map((j) => (
      <path key={j} style={{ '--z': `${(((k * 4 + j) * 0.23) % 1.6).toFixed(2)}s` }} transform={`rotate(${j * 72 + k * 30})`} d="M10 0 L18 -4 L24 3 L33 -2 L40 4" />
    ))}
  </svg>
)

const Orbit = () => (
  <>
    <span className="orb o1"><i /></span><span className="orb o2"><i /></span><span className="orb o3"><i /></span>
    <span className="mot">{Array.from({ length: 8 }, (_, k) => <i key={k} style={{ '--a': `${k * 45}deg`, '--d': `${5 + (k % 3)}s` }} />)}</span>
  </>
)

// Tiger card: only falling cherry-blossom petals (water splash + bottom shimmer removed on request).
// Deterministic spread so server and client render the same markup.
const PETALS = Array.from({ length: 16 }, (_, k) => ({
  left: `${(k * 37 + 3) % 96}%`,
  '--x': `${-(14 + ((k * 7) % 18))}cqw`,
  '--d': `${5 + (k % 4) * 1.1}s`,
  '--t': `${(-k * 0.45).toFixed(2)}s`,
}))
const Petals = () => PETALS.map((p, k) => <i key={k} className={`pet${k % 3 === 0 ? ' sm' : ''}`} style={p} />)

export default function FeaturedArt({ src, variant, eyes = [] }) {
  const zap = variant === 'zap'
  return (
    <span className={`fa ${variant}`}>
      <span className="fa-in">
        <img src={src} alt="" width="900" height="1055" loading="lazy" />
        {variant === 'spooky' && <Orbit />}
        {variant === 'splash' && <Petals />}
        {eyes.map(([x, y], k) => <i key={k} className="ey" style={{ left: `${x}%`, top: `${y}%`, '--t': `${(k * 0.35).toFixed(2)}s` }}>{zap && <Zap k={k} />}</i>)}
      </span>
    </span>
  )
}
