import ArcadeIcon from '@/components/arcade/components/ArcadeIcon.jsx';
import { authRoutes } from '@/components/site/platforms.js';

const auth = authRoutes('/platforms');

/* Guest platform card. The logo is a landing game card (`.gc-t` / `.ga`), so it gets the same 3D tilt and
   holographic glare on hover, or on touch while pressed.
   `variant="feature"`: large poster card for the featured four (kicker, name, Sign up free, login link).
   default: compact lobby card, like the landing game grid (logo, name, Sign up + icon login button). */
export default function PlatformCard({ platform, variant = 'grid', index = 0 }) {
  const { name, logo, hot, featured } = platform;
  const delay = { '--d': `${Math.min(index, 10) * 40}ms` };
  const art = (cls) => (
    <a className={`gc-t ${cls}`} href={auth.signup} aria-label={`${name}: sign up free`}>
      <span className="ga"><img src={logo} alt="" width="320" height="320" loading={featured ? 'eager' : 'lazy'} decoding="async" /></span>
      {hot ? <span className="ar-bdg ar-bdg-hot pg-hot">Hot</span> : null}
    </a>
  );

  if (variant === 'feature') {
    return (
      <article className={`pg-fc${hot ? ' is-hot' : ''}`} style={delay}>
        <img className="pg-blur" src={logo} alt="" width="120" height="120" aria-hidden="true" />
        {art('pg-fc-art')}
        <div className="pg-fc-tx">
          <span className="pg-k">{hot ? 'Hot platform' : `Featured · 0${featured}`}</span>
          <h3 className="pg-name">{name}</h3>
          <a className="btn sm pg-su" href={auth.signup}>Sign up free</a>
          <a className="pg-li" href={auth.login}>Existing user? <b>Log in</b></a>
        </div>
      </article>
    );
  }

  return (
    <article className="pg-gc" style={delay}>
      {art('pg-gc-art')}
      <h3 className="pg-name">{name}</h3>
      <div className="pg-act">
        <a className="btn sm pg-su" href={auth.signup}>Sign up</a>
        <a className="btn sm gh pg-lg" href={auth.login} aria-label={`${name}: existing user login`} title="Existing user login"><ArcadeIcon name="user" /></a>
      </div>
    </article>
  );
}
