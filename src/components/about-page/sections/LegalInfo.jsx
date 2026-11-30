import SectionHead from '@/components/arcade/components/SectionHead.jsx';
import NoPurchase from '@/components/site/NoPurchase.jsx';
import { LEGAL } from '@/components/about-page/data/about.js';

/* Legal Information (Bitsky's closing chapter): the sweepstakes, eligibility and rules text as a quiet
   three-column "document", the company/contact rows marked pending (as in the shared footer), and the
   shared no-purchase notice. */
export default function LegalInfo() {
  return (
    <section className="ab-legal ab-chap" id="ab-legal" aria-labelledby="ab-legal-h">
      <SectionHead id="ab-legal-h" icon="cards" title={LEGAL.title} />
      <div className="ab-doc ar-rv">
        {LEGAL.items.map((it, i) => (
          <article key={it.id}>
            <span className="ab-doc-n" aria-hidden="true">§{i + 1}</span>
            <h3>{it.title}</h3>
            <p>{it.text}</p>
          </article>
        ))}
      </div>
      <dl className="ab-pend ar-rv">
        {LEGAL.pending.map((p) => <div key={p.label}><dt>{p.label}</dt><dd>{p.value}</dd></div>)}
      </dl>
      <NoPurchase />
    </section>
  );
}
