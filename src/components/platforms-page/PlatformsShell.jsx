'use client';

import '@/components/platforms-page/styles/platforms-list.css';
import PageShell from '@/components/site/PageShell.jsx';
import { PLATFORM_GAMES, authRoutes } from '@/components/site/platforms.js';

const auth = authRoutes('/platforms');

// Recent redemptions strip. Placeholder data until a redemptions feed exists.
const REDEEMED = [
  ['Pla****', '966.98', 'vegas-roll'], ['Jos****', '412.50', 'mr-all-in-one'], ['Mar****', '1,250.00', 'golden-dragon'],
  ['Ali****', '305.25', 'juwa'], ['Dan****', '780.10', 'firekirin'], ['Sam****', '150.00', 'milkyway'],
];
const REDEEM_ICON = (id) => `/assets/platforms/exclusive/${id}.webp`;

/* /platforms — Platforms page: hero banner, recent redemptions, then one big banner card per partner platform. */
export default function PlatformsShell() {
  return (
    <PageShell current="/platforms" className="pl">
      <div className="ar-wrap pl-wrap">
        <section className="pl-hero" aria-labelledby="pl-h1">
          <div className="pl-hero-c">
            <h1 id="pl-h1">Elevate your play with our most-loved games</h1>
            <p>From fan favorites to trending picks, your next great session starts right here.</p>
          </div>
          <img className="pl-hero-img" src="/assets/platforms/hero-banner.webp" alt="" width="1200" height="675" fetchPriority="high" />
          <span className="pl-smoke" aria-hidden="true"><i /><i /><i /></span>
          <p className="pl-legal">No Purchase Required To Participate In The Sweepstakes. Void Where Prohibited.</p>
        </section>

        <ul className="pl-tk" aria-label="Recent redemptions">
          {REDEEMED.map(([who, amt, icon]) => (
            <li key={who}>
              <img src={REDEEM_ICON(icon)} alt="" width="56" height="56" />
              <span><small>{who}</small><b>Redeemed {amt}</b></span>
            </li>
          ))}
        </ul>

        <section aria-labelledby="pl-h2">
          <h2 className="pl-h" id="pl-h2">Platforms</h2>
          <p className="pl-sub">Play partner platforms with your sweep coins.</p>

          <div className="pl-list">
            {PLATFORM_GAMES.map((p) => (
              <article className="pl-card" key={p.id}>
                <div className="pl-art"><img src={p.logo} alt={p.name} width="320" height="320" loading="lazy" /></div>
                <a className="pl-cta" href={auth.signup}>Sign Up to Play</a>
              </article>
            ))}
          </div>
        </section>
      </div>
    </PageShell>
  );
}
