'use client';

import Link from 'next/link';
import ArcadeIcon from '@/components/arcade/components/ArcadeIcon.jsx';
import { HERO, ROUTES } from '@/components/about-page/data/about.js';
import { useParallax } from '@/components/about-page/lib/motion.js';

/* Floating props around the genie portal. --d = depth for the pointer parallax, --t = float timing offset. */
const PROPS = [
  { src: '/assets/prop-crown-coin.webp', cls: 'p1', d: 1.4, t: '0s' },
  { src: '/assets/prop-pink-gem.webp', cls: 'p2', d: -1.1, t: '-2s' },
  { src: '/assets/prop-crown-coin.webp', cls: 'p3', d: 0.8, t: '-4s' },
  { src: '/assets/prop-trophy.webp', cls: 'p4', d: -1.6, t: '-1s' },
];

/* About hero: breadcrumb back to Home (the Bitsky "Back" link), brand statement, reward pill, guest actions,
   trust row, and the genie inside a glowing portal with orbit rings and parallax props. */
export default function AboutHero() {
  const stage = useParallax();
  const [a, b, c] = HERO.title;
  return (
    <section className="ab-hero" aria-labelledby="ab-h1" ref={stage}>
      <i className="bulbs" aria-hidden="true" />
      <div className="ab-hero-c">
        <nav className="ab-crumb" aria-label="Breadcrumb">
          <Link href={ROUTES.home}><ArcadeIcon name="chevL" />Home</Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">{HERO.kicker}</span>
        </nav>
        <span className="kick">{HERO.kicker}</span>
        <h1 className="ar-h1 ab-h1" id="ab-h1">{a} <em>{b}</em> {c}</h1>
        <p className="ar-hero-s">{HERO.lead}</p>
        <p className="ar-rw">
          <img src="/assets/prop-crown-coin.webp" alt="" width="36" height="36" />
          <span><small>{HERO.reward.label}</small><b>{HERO.reward.amount}</b></span>
        </p>
        <div className="ar-hero-cta">
          <a className="btn" href={ROUTES.signup}>Sign Up <ArcadeIcon name="arrow" /></a>
          <Link className="btn gh" href={ROUTES.arcade}>Browse All Games</Link>
        </div>
        <ul className="ar-trust" aria-label="Trust">
          {HERO.trust.map((t) => <li key={t}><ArcadeIcon name="shield" />{t}</li>)}
        </ul>
      </div>

      <div className="ab-stage" aria-hidden="true">
        <span className="ab-ring r1" /><span className="ab-ring r2" /><span className="ab-ring r3" />
        <span className="ab-portal"><img src="/assets/hero-genie-760.webp" alt="" width="760" height="950" fetchPriority="high" /></span>
        {PROPS.map((p) => (
          <img key={p.cls} className={`ab-prop ${p.cls}`} src={p.src} alt="" width="320" height="320" style={{ '--d': p.d, '--t': p.t }} />
        ))}
        <span className="ab-spark s1" /><span className="ab-spark s2" /><span className="ab-spark s3" /><span className="ab-spark s4" />
      </div>
    </section>
  );
}
