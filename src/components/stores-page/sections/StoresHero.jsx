import ArcadeIcon from '@/components/arcade/components/ArcadeIcon.jsx';
import { authRoutes } from '@/components/site/platforms.js';

const auth = authRoutes('/stores');

/* Store masthead: content-document label + title, the GC / SC explainer from the start page ("Use Gold Coins (GC) for
   fun · Use Sweepstakes Coins (SC) for prize play"), jump chips for the sections that have packages, and a treasure
   chest with floating coins. Compact on phones: the art tucks into the top-right corner. */
export default function StoresHero({ sections, onJump }) {
  return (
    <section className="st-hero" aria-labelledby="st-h1">
      <div className="st-hero-art" aria-hidden="true">
        <i className="st-halo" />
        <i className="st-rays" />
        <img className="st-chest" src="/assets/prop-treasure-chest.webp" alt="" width="240" height="240" />
        <img className="st-fl f1" src="/assets/store/coin-gc.webp" alt="" width="96" height="96" />
        <img className="st-fl f2" src="/assets/store/coin-sc.webp" alt="" width="96" height="96" />
        <img className="st-fl f3" src="/assets/prop-crown-coin.webp" alt="" width="64" height="64" />
        <img className="st-fl f4" src="/assets/prop-pink-gem.webp" alt="" width="64" height="64" />
      </div>

      <div className="st-hero-c">
        <span className="kick">Explore our Store</span>
        <h1 className="st-h1" id="st-h1">
          <span>More Coins.</span> <span><em>More Rewards.</em></span> <span>More Excitement.</span>
        </h1>
        <ul className="st-legend">
          <li><img src="/assets/store/coin-gc.webp" alt="" width="34" height="34" /><span><b>Gold Coins (GC)</b>Use for fun</span></li>
          <li><img src="/assets/store/coin-sc.webp" alt="" width="34" height="34" /><span><b>Sweepstakes Coins (SC)</b>Use for prize play</span></li>
        </ul>
        {sections.length ? (
          <nav className="st-jump" aria-label="Store sections">
            {sections.map((s) => (
              <button key={s.id} type="button" onClick={() => onJump(s.id)}>{s.label} <ArcadeIcon name="chevR" /></button>
            ))}
          </nav>
        ) : null}
        <p className="st-acct">Already have an account? <a href={auth.login}>Log in</a> to buy.</p>
      </div>
    </section>
  );
}
