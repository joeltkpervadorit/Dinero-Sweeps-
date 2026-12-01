import ArcadeIcon from '@/components/arcade/components/ArcadeIcon.jsx';
import { CATEGORY_LABEL, ROUTES } from '@/components/arcade/data/arcade.js';

/* One game tile. Keeps the landing `.gc-t` / `.ga` classes so it gets the same 3D tilt and holographic glare
   (lib/cardTilt.js), and adds a badge, a play overlay and a category line. Guests are sent to sign up. */
export default function GameCard({ game, priority = false }) {
  const { name, category, badge, image } = game;
  return (
    <a className="gc-t ar-gc" href={ROUTES.signup} aria-label={`Play ${name}`}>
      <span className="ga">
        <img src={image} alt="" width="352" height="294" loading={priority ? 'eager' : 'lazy'} decoding="async" />
        {badge ? <span className={`ar-bdg ar-bdg-${badge.toLowerCase()}`}>{badge}</span> : null}
        <span className="ar-gc-ov" aria-hidden="true"><span className="ar-gc-play"><ArcadeIcon name="play" /></span></span>
      </span>
      <span className="ar-gc-tx">
        <span className="gn">{name}</span>
        <span className="ar-gc-c">{CATEGORY_LABEL[category]}</span>
      </span>
    </a>
  );
}
