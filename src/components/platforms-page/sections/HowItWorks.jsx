import ArcadeIcon from '@/components/arcade/components/ArcadeIcon.jsx';
import SectionHead from '@/components/arcade/components/SectionHead.jsx';

/* The platform flow, using the live platform card's own actions: Register → Add credits → Play now / Withdraw. */
const STEPS = [
  { n: '01', icon: 'user', title: 'Register', text: 'Pick a partner platform and register your account.',
    note: 'Your signup request is being processed. Credentials will appear here when ready.' },
  { n: '02', icon: 'coin', title: 'Add credits', text: 'Top up your platform balance from your Dinero Sweeps account.' },
  { n: '03', icon: 'play', title: 'Play now', text: 'Launch the platform and start playing in seconds. Withdraw from the same card.' },
];

export default function HowItWorks() {
  return (
    <section className="pg-how ar-rv" aria-labelledby="pg-how-h">
      <SectionHead id="pg-how-h" icon="grid" title="How it works" />
      <ol className="pg-steps">
        {STEPS.map((s) => (
          <li className="pg-step" key={s.n}>
            <span className="pg-step-n" aria-hidden="true">{s.n}</span>
            <span className="pg-step-i"><ArcadeIcon name={s.icon} /></span>
            <h3>{s.title}</h3>
            <p>{s.text}</p>
            {s.note ? <p className="pg-note"><b>Pending</b>{s.note}</p> : null}
          </li>
        ))}
      </ol>
    </section>
  );
}
