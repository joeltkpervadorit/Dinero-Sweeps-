import ArcadeIcon from '@/components/arcade/components/ArcadeIcon.jsx';
import SectionHead from '@/components/arcade/components/SectionHead.jsx';
import { STEPS } from '@/components/about-page/data/about.js';

/* How To Play in 3 Easy Steps as a journey: a neon track draws across (or down, on mobile) as it scrolls in,
   with a numbered node per step. */
export default function PlayerJourney() {
  return (
    <section className="ab-steps ab-chap" id="ab-steps" aria-labelledby="ab-steps-h">
      <SectionHead id="ab-steps-h" icon="play" title={STEPS.title} />
      <ol className="ab-track ar-rv">
        <span className="ab-line" aria-hidden="true"><b /></span>
        {STEPS.items.map((s, i) => (
          <li className="ab-step" key={s.title} style={{ '--d': `${200 + i * 220}ms` }}>
            <span className="ab-node" aria-hidden="true">{i + 1}</span>
            <span className="ab-step-art"><img src={s.img} alt={s.alt} width="438" height="472" loading="lazy" /></span>
            <span className="ab-step-n" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
            <h3>{s.title}</h3>
            <ul>{s.points.map((p) => <li key={p}><ArcadeIcon name="check" />{p}</li>)}</ul>
            {s.cta ? <a className="btn sm" href={s.cta.href}>{s.cta.label} <ArcadeIcon name="arrow" /></a> : null}
          </li>
        ))}
      </ol>
    </section>
  );
}
