import SectionHead from '@/components/arcade/components/SectionHead.jsx';
import { WHY_CHOOSE } from '@/components/about-page/data/about.js';

/* Your Safety & 24/7 Support: a glowing shield "vault" in the centre with the four reasons players choose
   Dinero Sweeps around it (2×2 on tablet, orbiting the shield on desktop), a live 24/7 help strip and trust seals. */
function Card({ f, i }) {
  return (
    <article className={`ab-safe-card ab-glow ar-rv s${i}`} style={{ '--d': `${i * 90}ms` }}>
      <img src={f.img} alt="" width="120" height="120" loading="lazy" />
      <div><h3>{f.title}</h3><p>{f.text}</p></div>
    </article>
  );
}

export default function SafetySupport() {
  const [a, b, c, d] = WHY_CHOOSE.features;
  return (
    <section className="ab-safe ab-chap" id="ab-safe" aria-labelledby="ab-safe-h">
      <SectionHead id="ab-safe-h" icon="shield" title={WHY_CHOOSE.title} />
      <div className="ab-vault">
        <Card f={a} i={0} /><Card f={b} i={1} />
        <div className="ab-core" aria-hidden="true">
          <span className="ab-core-ring" /><span className="ab-core-ring r2" />
          <img src="/assets/icon-trusted.webp" alt="" width="200" height="200" loading="lazy" />
        </div>
        <Card f={c} i={2} /><Card f={d} i={3} />
      </div>
      <div className="ab-help ar-rv">
        <span className="ab-live" aria-hidden="true"><i /></span>
        <img src="/assets/ui-headset-white.webp" alt="" width="40" height="40" />
        <p><strong>{WHY_CHOOSE.help.title}</strong> {WHY_CHOOSE.help.text}</p>
        <ul className="ab-seals" aria-label="Security">
          {WHY_CHOOSE.badges.map((s) => <li key={s.label}><img src={s.img} alt="" width="34" height="34" />{s.label}</li>)}
        </ul>
      </div>
    </section>
  );
}
