import SectionHead from '@/components/arcade/components/SectionHead.jsx';
import { REVIEWS } from '@/components/about-page/data/about.js';

const initials = (name) => name.split(/\s+/).map((p) => p[0]).join('').replace(/[^A-Z]/gi, '');

function Review({ r, hidden }) {
  return (
    <figure className="ab-review" aria-hidden={hidden || undefined}>
      <span className="ab-stars" aria-hidden="true">★★★★★</span>
      <blockquote>“{r.text}”</blockquote>
      <figcaption><span className="ab-av" aria-hidden="true">{initials(r.name)}</span>{r.name}</figcaption>
    </figure>
  );
}

/* Hear it From Our Players: social proof figures and a slow, pausable marquee of the four player reviews.
   The second copy of the loop is hidden from assistive tech; reduced motion shows a static grid. */
export default function PlayerVoices() {
  return (
    <section className="ab-voices ab-chap" id="ab-voices" aria-labelledby="ab-voices-h">
      <SectionHead id="ab-voices-h" icon="trophy" title={REVIEWS.title}>
        <dl className="ab-proof">
          {REVIEWS.proof.map((p) => <div key={p.label}><dd>{p.value}</dd><dt>{p.label}</dt></div>)}
        </dl>
      </SectionHead>
      <div className="ab-marq ar-rv">
        <div className="ab-marq-in">
          {REVIEWS.items.map((r) => <Review key={r.name} r={r} />)}
          {REVIEWS.items.map((r) => <Review key={`${r.name}-2`} r={r} hidden />)}
        </div>
      </div>
    </section>
  );
}
