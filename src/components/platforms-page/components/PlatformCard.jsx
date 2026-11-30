import { authRoutes } from '@/components/site/platforms.js';

const auth = authRoutes('/platforms');

/* Guest platform card (live PlatformGameCard, guest state): logo, name and the two guest actions.
   `variant="feature"` is the larger horizontal card used for the featured four.
   The logo keeps the landing `.gc-t` / `.ga` classes so it gets the 3D tilt and glare. */
export default function PlatformCard({ platform, variant = 'grid', index = 0 }) {
  const { name, logo, hot, featured } = platform;
  return (
    <article className={`pg-card${variant === 'feature' ? ' pg-feature' : ''}`} style={{ '--d': `${Math.min(index, 10) * 40}ms` }}>
      {variant === 'feature' ? <img className="pg-blur" src={logo} alt="" width="120" height="120" aria-hidden="true" /> : null}
      <a className="gc-t pg-logo" href={auth.signup} aria-label={`${name}: sign up free`}>
        <span className="ga"><img src={logo} alt="" width="240" height="240" loading={featured ? 'eager' : 'lazy'} decoding="async" /></span>
      </a>
      <div className="pg-info">
        {variant === 'feature' ? <span className="pg-k">{hot ? 'Hot platform' : `Featured · 0${featured}`}</span> : null}
        <h3 className="pg-name">
          {name}
          {hot ? <span className="ar-bdg ar-bdg-hot pg-hot">Hot</span> : null}
        </h3>
        <div className="pg-act">
          <a className="btn sm" href={auth.signup}>Sign up free</a>
          <a className="btn sm gh" href={auth.login}>Existing user login</a>
        </div>
      </div>
    </article>
  );
}
