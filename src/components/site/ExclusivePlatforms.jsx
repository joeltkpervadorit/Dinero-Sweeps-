import Rail from '@/components/site/Rail.jsx';
import { EXCLUSIVE_PLATFORMS, authRoutes } from '@/components/site/platforms.js';

/* "Exclusive Platform" poster row. Posters reuse the landing `.gc-t` / `.ga` card (tilt + glare); guests go to sign up. */
export default function ExclusivePlatforms({ next, viewAll }) {
  const { signup } = authRoutes(next);
  return (
    <Rail
      id="exclusive" icon="trophy" label="Exclusive Platform" className="ar-ex"
      title={<><span className="ar-acc">Exclusive</span> Platform</>}
      meta={`${EXCLUSIVE_PLATFORMS.length} platforms`}
      actions={viewAll ? <a className="ar-va" href={viewAll}>View all</a> : null}
    >
      {EXCLUSIVE_PLATFORMS.map((p) => (
        <a key={p.id} className="gc-t ar-gc ar-pp" href={signup} aria-label={`${p.name}: sign up to play`}>
          <span className="ga"><img src={p.image} alt="" width="340" height="340" loading="lazy" decoding="async" /></span>
          <span className="gn">{p.name}</span>
        </a>
      ))}
    </Rail>
  );
}
