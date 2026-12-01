import ArcadeIcon from '@/components/arcade/components/ArcadeIcon.jsx';
import { ROUTES, WAITING } from '@/components/about-page/data/about.js';

/* Closing call to action: "What's Waiting For You?" in a marquee-bulb frame, three reward cards that all lead
   to sign-up, plus log in for returning players. */
export default function WaitingCta() {
  return (
    <section className="ab-wait ar-rv" aria-labelledby="ab-wait-h">
      <i className="bulbs" aria-hidden="true" />
      <i className="bulbs b2" aria-hidden="true" />
      <h2 className="ar-sw-t" id="ab-wait-h">What’s Waiting <em>For You?</em></h2>
      <div className="ab-wait-g">
        {WAITING.items.map((w, i) => (
          <a className="ab-wait-c ab-glow" key={w.title} href={ROUTES.signup} style={{ '--d': `${i * 110}ms` }}>
            <img src={w.img} alt="" width="240" height="228" loading="lazy" />
            <strong>{w.title}</strong>
            <span>{w.text}</span>
            <span className="btn sm">{w.cta} <ArcadeIcon name="arrow" /></span>
          </a>
        ))}
      </div>
      <p className="ab-wait-f">Already have an account? <a href={ROUTES.login}>Log in</a></p>
    </section>
  );
}
