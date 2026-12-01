import ArcadeIcon from '@/components/arcade/components/ArcadeIcon.jsx';
import { EXCLUSIVE_PLATFORMS, PLATFORM_GAMES, authRoutes } from '@/components/site/platforms.js';

const auth = authRoutes('/platforms');
const COIN = '/assets/prop-crown-coin.webp';

/* Platforms hero, built like the landing hero (.hx-eb / .hx-t / .hx-s, landing buttons, floating coins, smoke glow):
   copy and actions on the left, the genie-and-treasure art on the right. On phones it stacks into one column with
   the art below the stats. The headline lines rise in on load (CSS only, so it works before any script runs). */
export default function PlatformsHero({ onBrowse }) {
  return (
    <section className="pg-hx" aria-labelledby="pg-h1">
      <div className="pg-hx-c">
        <span className="hx-eb">Platforms</span>
        <h1 className="hx-t pg-hx-t" id="pg-h1">
          <span className="ln"><i>Spend your</i></span>
          <span className="ln"><i><em>winnings.</em></i></span>
        </h1>
        <p className="hx-s">Unlock exciting rewards instantly. Register on partner platforms, add credits, and start playing in seconds.</p>
        <div className="pg-hx-cta">
          <a className="btn hx-su" href={auth.signup}>Sign up free <ArcadeIcon name="arrow" /></a>
          <a className="btn gh hx-li" href={auth.login}>Existing user login</a>
        </div>
        <dl className="pg-hx-stats">
          <div><dt>Platform Games</dt><dd>{PLATFORM_GAMES.length}</dd></div>
          <div><dt>Exclusive</dt><dd>{EXCLUSIVE_PLATFORMS.length}</dd></div>
        </dl>
        <button type="button" className="lnk pg-jump" onClick={onBrowse}>Browse platforms <ArcadeIcon name="arrow" /></button>
      </div>

      <div className="pg-hx-v" aria-hidden="true">
        <i className="pg-hx-glow" />
        <img
          className="pg-hx-img"
          src="/assets/platforms/hero-genie-treasure-1074.webp"
          srcSet="/assets/platforms/hero-genie-treasure-720.webp 720w, /assets/platforms/hero-genie-treasure-1074.webp 1074w"
          sizes="(min-width: 1000px) 540px, min(92vw, 400px)"
          width="1074" height="1464" alt="" fetchPriority="high" decoding="async"
        />
        <span className="pg-hx-smk"><i className="s1" /><i className="s2" /></span>
        <span className="cn pg-c1"><img src={COIN} alt="" /></span>
        <span className="cn pg-c2"><img src={COIN} alt="" /></span>
        <span className="cn pg-c3"><img src={COIN} alt="" /></span>
      </div>
    </section>
  );
}
