import ArcadeIcon from '@/components/arcade/components/ArcadeIcon.jsx';
import { REWARD } from '@/components/arcade/data/arcade.js';
import { authRoutes } from '@/components/site/platforms.js';

const auth = authRoutes('/platforms');

/* Sign-up reward band (signup page promo panel copy) with the guest actions and a way into the Arcade. */
export default function JoinBanner() {
  return (
    <section className="pg-join ar-rv" aria-labelledby="pg-join-h">
      <i className="bulbs" aria-hidden="true" />
      <img className="pg-join-art" src="/assets/mascot/genie-join-bonus.webp" alt="" width="240" height="270" loading="lazy" />
      <div className="pg-join-tx">
        <span className="kick">{REWARD.label}</span>
        <h2 className="ar-sw-t" id="pg-join-h">Play. Win. <em>Repeat.</em></h2>
        <p className="pg-join-amt"><b>{REWARD.amount}</b><small>{REWARD.note}</small></p>
        <div className="ar-hero-cta">
          <a className="btn" href={auth.signup}>Sign Up <ArcadeIcon name="arrow" /></a>
          <a className="btn gh" href={auth.login}>Log in</a>
          <a className="lnk" href="/arcade">Browse All Games <ArcadeIcon name="arrow" /></a>
        </div>
      </div>
    </section>
  );
}
