import ArcadeIcon from '@/components/arcade/components/ArcadeIcon.jsx';
import SectionHead from '@/components/arcade/components/SectionHead.jsx';
import { COINS, REDEEM } from '@/components/about-page/data/about.js';

/* Fair Play & Real Opportunities (Bitsky's "Gold Coins / Sweep Coins" chapter): the two Dinero coins as large
   spinning CSS coins, then the redemption path, then the no-purchase line. */
export default function FairPlay() {
  return (
    <section className="ab-fair ab-chap" id="ab-fair" aria-labelledby="ab-fair-h">
      <SectionHead id="ab-fair-h" icon="coin" title="Fair Play & Real Opportunities" />
      <div className="ab-coins">
        {COINS.map((c, i) => (
          <article className={`ab-coin-card ab-glow ar-rv ${c.id}`} key={c.id} style={{ '--d': `${i * 120}ms` }}>
            <span className="ab-coin" aria-hidden="true"><b>{c.code}</b></span>
            <div className="ab-coin-tx">
              <span className="pg-k">{c.code}</span>
              <h3>{c.name}</h3>
              <p>{c.use}</p>
              <p className="ab-coin-su"><ArcadeIcon name="check" /><span><small>On sign-up</small>{c.signup}</span></p>
            </div>
          </article>
        ))}
        <article className="ab-redeem ab-glow ar-rv" style={{ '--d': '240ms' }}>
          <img src="/assets/icon-fast-redemptions.webp" alt="" width="140" height="140" loading="lazy" />
          <div>
            <h3>{REDEEM.title}</h3>
            <ul>{REDEEM.points.map((p) => <li key={p}><ArcadeIcon name="check" />{p}</li>)}</ul>
          </div>
        </article>
      </div>
      <p className="ab-np-line ar-rv"><strong>NO PURCHASE NECESSARY</strong> to participate in Sweepstakes.</p>
    </section>
  );
}
