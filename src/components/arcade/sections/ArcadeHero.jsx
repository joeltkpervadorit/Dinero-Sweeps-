import ArcadeIcon from '@/components/arcade/components/ArcadeIcon.jsx';
import { REWARD, ROUTES } from '@/components/arcade/data/arcade.js';

const FAN = [
  '/assets/cash-machine-slot.webp',
  '/assets/golden-queen.webp',
  '/assets/fish-hunter.webp',
  '/assets/blue-dragon-777.webp',
  '/assets/roulette-royale.webp',
];

/* Marquee-framed arcade hero: copy and CTAs on the left, a fanned stack of game art on the right
   that spreads out on hover. */
export default function ArcadeHero({ onBrowse }) {
  return (
    <section className="ar-hero" aria-labelledby="ar-h1">
      <div className="ar-hero-fr">
        <i className="bulbs" aria-hidden="true" /><i className="bulbs b2" aria-hidden="true" />
        <i className="ar-bv" aria-hidden="true" /><i className="ar-bv r" aria-hidden="true" />
        <div className="ar-hero-c">
          <span className="kick">Dinero Sweeps Arcade</span>
          <h1 className="ar-h1" id="ar-h1">The game <em>lobby.</em></h1>
          <p className="ar-hero-s">Explore slots, table games, and fish tables, with fresh releases dropping every week.</p>
          <div className="ar-rw" role="note">
            <img src="/assets/prop-gift-box.webp" alt="" width="40" height="40" />
            <span><small>{REWARD.label}</small><b>{REWARD.amount}</b></span>
          </div>
          <div className="ar-hero-cta">
            <button type="button" className="btn" onClick={onBrowse}>Browse All Games <ArcadeIcon name="arrow" /></button>
            <a className="btn gh" href={ROUTES.signup}>Sign Up</a>
          </div>
          <ul className="ar-trust">
            <li><ArcadeIcon name="shield" />SSL Secured</li>
            <li><ArcadeIcon name="check" />Certified Fair Play</li>
            <li><ArcadeIcon name="check" />No Purchase Necessary</li>
          </ul>
        </div>
        <div className="ar-fan" aria-hidden="true">
          <span className="ar-fan-glow" />
          {FAN.map((src, i) => (
            <span className={`ar-fan-c${i === 2 ? ' mid' : ''}`} style={{ '--i': i - 2, '--a': Math.abs(i - 2) }} key={src}>
              <img src={src} alt="" width="352" height="294" />
            </span>
          ))}
          <img className="ar-coin c1" src="/assets/prop-crown-coin.webp" alt="" width="56" height="56" />
          <img className="ar-coin c2" src="/assets/prop-crown-coin.webp" alt="" width="40" height="40" />
          <img className="ar-coin c3" src="/assets/prop-pink-gem.webp" alt="" width="44" height="44" />
        </div>
      </div>
    </section>
  );
}
