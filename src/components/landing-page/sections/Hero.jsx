import { AUTH_COPY } from '@/components/site/auth/authContent.js';
import HeroCoins from '@/components/landing-page/components/HeroCoins.jsx';

/* Home hero: the genie holding the two reward cards, centred, with light, smoke and lightning on both sides.
   The cards are part of the picture, so two invisible links sit on top of them. If the reward amounts in
   authContent.js change, the picture has to be exported again. */
const [signUp, kyc] = AUTH_COPY.rewards;

/* Lightning for one side; the right side is the same drawing mirrored in CSS. */
const BOLT = 'M70 0 L96 62 L74 78 L128 158 L104 172 L176 262 L154 274 L236 372 M128 158 L176 184 L190 226 M104 172 L66 226 L78 262 L48 306';
function Lightning({ side }) {
  return (
    <svg className={`hm-bolt ${side}`} viewBox="0 0 300 400">
      <g><path className="g" d={BOLT} /><path className="c" d={BOLT} /></g>
    </svg>
  );
}

export default function Hero() {
  return (
    <div className="top">
      <section className="hx hm" aria-labelledby="hx-h">
        <div className="hx-bg" aria-hidden="true">
          <i className="hm-rays" />
          <i className="hm-wing l" /><i className="hm-wing r" />
          <i className="hm-smk l" /><i className="hm-smk r" />
          <i className="hm-flash l" /><i className="hm-flash r" />
          <Lightning side="l" /><Lightning side="r" />
          <i className="hm-fade" />
        </div>
        <HeroCoins />
        <div className="hx-c">
          <h1 id="hx-h" className="hm-t">
            <span className="hm-w">Welcome to</span>{' '}
            <span className="hm-n">
              <img src="/assets/logo-icon-neon.webp" alt="" width={140} height={290} />
              <span><b className="d">Dinero</b> <b className="s">Sweeps</b></span>
            </span>
          </h1>
          <div className="hm-art">
            <i className="hm-aura" aria-hidden="true" />
            <img
              src="/assets/hero-genie-rewards-1254.webp"
              srcSet="/assets/hero-genie-rewards-800.webp 800w, /assets/hero-genie-rewards-1254.webp 1254w"
              sizes="(min-width: 800px) 720px, 108vw"
              alt="" width={1254} height={1254} fetchPriority="high" draggable="false"
            />
            <i className="hm-eye l" aria-hidden="true" /><i className="hm-eye r" aria-hidden="true" />
            <a className="hm-card l" href="#signup" aria-label={`Sign Up: ${signUp.amount}`} />
            <a className="hm-card r" href="#signup" aria-label={`KYC Verification: ${kyc.amount}`} />
          </div>
          <div className="hm-s">
            <h2>A Rewarding Experience <em>Awaits!</em></h2>
            <p>Start your journey with exclusive welcome rewards</p>
          </div>
        </div>
      </section>
      <p className="hm-bar">No purchase required to participate in the sweepstakes. Void where prohibited by law. 18+ only.</p>
    </div>
  );
}
