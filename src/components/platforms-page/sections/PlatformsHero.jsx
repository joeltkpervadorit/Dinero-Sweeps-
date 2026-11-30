import ArcadeIcon from '@/components/arcade/components/ArcadeIcon.jsx';
import { EXCLUSIVE_PLATFORMS, PLATFORM_GAMES, authRoutes } from '@/components/site/platforms.js';

const auth = authRoutes('/platforms');

/* Three columns of platform posters drifting up/down behind a tilted glass "portal". */
const COLUMNS = [0, 1, 2].map((c) => EXCLUSIVE_PLATFORMS.filter((_, i) => i % 3 === c));

/* Platforms hero: the live page's banner copy ("Spend your winnings — unlock exciting rewards instantly")
   and section subtitle, guest actions, counts, and an animated poster wall. */
export default function PlatformsHero({ onBrowse }) {
  return (
    <section className="pg-hero" aria-labelledby="pg-h1">
      <div className="pg-hero-c">
        <span className="kick">Platforms</span>
        <h1 className="ar-h1" id="pg-h1">Spend your <em>winnings.</em></h1>
        <p className="ar-hero-s">Unlock exciting rewards instantly. Register on partner platforms, add credits, and start playing in seconds.</p>
        <div className="ar-hero-cta">
          <a className="btn" href={auth.signup}>Sign up free <ArcadeIcon name="arrow" /></a>
          <a className="btn gh" href={auth.login}>Existing user login</a>
        </div>
        <dl className="pg-stats">
          <div><dt>Platform Games</dt><dd>{PLATFORM_GAMES.length}</dd></div>
          <div><dt>Exclusive</dt><dd>{EXCLUSIVE_PLATFORMS.length}</dd></div>
          <div><button type="button" className="pg-jump" onClick={onBrowse}>Browse platforms <ArcadeIcon name="arrow" /></button></div>
        </dl>
      </div>
      <div className="pg-wall" aria-hidden="true">
        <div className="pg-wall-in">
          {COLUMNS.map((col, c) => (
            <div className={`pg-col c${c}`} key={c}>
              {/* Each column is rendered twice so the loop is seamless. */}
              {[...col, ...col].map((p, i) => (
                <img key={`${p.id}-${i}`} src={p.image} alt="" width="200" height="200" loading={i < 3 ? 'eager' : 'lazy'} />
              ))}
            </div>
          ))}
        </div>
        <i className="pg-wall-fade" />
      </div>
    </section>
  );
}
