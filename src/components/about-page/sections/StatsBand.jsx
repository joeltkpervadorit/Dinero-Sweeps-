'use client';

import { STATS, TICKER } from '@/components/about-page/data/about.js';
import { useCountUp } from '@/components/about-page/lib/motion.js';

function Stat({ stat, index }) {
  const [ref, text] = useCountUp(stat.count ?? null, { decimals: stat.decimals || 0 });
  return (
    <div className="ab-stat" ref={ref} style={{ '--d': `${index * 90}ms` }}>
      <dd>{stat.text ?? text}{stat.suffix ? <small>{stat.suffix}</small> : null}</dd>
      <dt>{stat.label}</dt>
    </div>
  );
}

/* Counting stats row under the hero. */
export default function StatsBand() {
  return (
    <dl className="ab-stats ar-rv" aria-label="Dinero Sweeps in numbers">
      {STATS.map((s, i) => <Stat key={s.label} stat={s} index={i} />)}
    </dl>
  );
}

/* Full-bleed pink marquee (reuses the landing `.tick` styles). Decorative: the same facts are on the page. */
export function AboutTicker() {
  const loop = [...TICKER, ...TICKER];
  return (
    <div className="tick ab-tick" aria-hidden="true">
      <div className="tick-in"><div className="tick-tr">{loop.map((m, i) => <span key={`${m}-${i}`}>{m}</span>)}</div></div>
    </div>
  );
}
