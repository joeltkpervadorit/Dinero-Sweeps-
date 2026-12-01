import ArcadeIcon from '@/components/arcade/components/ArcadeIcon.jsx';
import { authRoutes } from '@/components/site/platforms.js';

const auth = authRoutes('/platforms');

/* The platform flow (the live platform card's own actions: Register → Add credits → Play now / Withdraw),
   laid out with the landing "How to Play" timeline: numbered line, big outlined step number, genie art and
   check-listed details. The line drawing and step entrances come from platforms-page/lib/motion.js. */
const STEPS = [
  { image: 'genie-register.webp', alt: 'Genie holding a sign-up scroll', title: 'Register',
    details: ['Pick a partner platform', 'Register your account', 'Credentials appear on the card when ready'] },
  { image: 'genie-add-credits.webp', alt: 'Genie dropping gold coins into a treasure chest', title: 'Add credits',
    details: ['Top up your platform balance', 'Straight from your Dinero Sweeps account'] },
  { image: 'genie-play-now.webp', alt: 'Genie cheering with a game controller', title: 'Play now',
    details: ['Launch the platform in seconds', 'Withdraw from the same card'] },
];

export default function HowItWorks() {
  return (
    <section className="how pg-how" aria-labelledby="pg-how-h">
      <div className="sh">
        <span className="kick">How it works</span>
        <h2 className="h2" id="pg-how-h">
          <span className="ln"><i>Register. Top up.</i></span>
          <span className="ln"><i><em>Play now.</em></i></span>
        </h2>
      </div>
      <div className="stp">
        <span className="stl" aria-hidden="true"><b /></span>
        {STEPS.map((step, index) => (
          <article className="st" key={step.title}>
            <span className="stn">{index + 1}</span>
            <span className="st-big" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
            <div className="st-im"><span className="art"><img src={`/assets/mascot/${step.image}`} alt={step.alt} width="200" height="250" loading="lazy" decoding="async" /></span></div>
            <h3 className="h3">{step.title}</h3>
            <ul className="stu">
              {step.details.map((detail) => <li key={detail}><ArcadeIcon name="check" /> {detail}</li>)}
            </ul>
            {index === 0 ? <a className="btn" href={auth.signup}>Sign up free</a> : null}
          </article>
        ))}
      </div>
    </section>
  );
}
