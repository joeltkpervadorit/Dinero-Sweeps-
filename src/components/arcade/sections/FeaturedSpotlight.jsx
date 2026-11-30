'use client';

import { useEffect, useState } from 'react';
import ArcadeIcon from '@/components/arcade/components/ArcadeIcon.jsx';
import SectionHead from '@/components/arcade/components/SectionHead.jsx';
import { CATEGORY_LABEL, FEATURED_IDS, GAMES, ROUTES } from '@/components/arcade/data/arcade.js';

const ROTATE_MS = 6000;
const featured = FEATURED_IDS.map((id) => GAMES.find((g) => g.id === id)).filter(Boolean);
const rank = (i) => String(i + 1).padStart(2, '0');

/* "Featured Games" spotlight: a large stage for the selected game and a ranked list beside it.
   Rotates on its own, pauses while hovered or focused, and stays still for reduced-motion users. */
export default function FeaturedSpotlight() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [still, setStill] = useState(true);

  useEffect(() => {
    setStill(window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  }, []);

  useEffect(() => {
    if (paused || still) return undefined;
    const t = setTimeout(() => setIndex((i) => (i + 1) % featured.length), ROTATE_MS);
    return () => clearTimeout(t);
  }, [index, paused, still]);

  const game = featured[index];
  return (
    <section className="ar-fs ar-rv" aria-labelledby="ar-fs-h"
      onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)} onBlur={() => setPaused(false)}>
      <SectionHead id="ar-fs-h" icon="trophy" title="Featured Games" />
      <div className={`ar-fs-box${paused || still ? ' paused' : ''}`}>
        <div className="ar-fs-stage" key={game.id}>
          <img className="ar-fs-bg" src={game.image} alt="" width="352" height="294" />
          <span className="ar-fs-art">
            <img src={game.image} alt="" width="352" height="294" />
            {game.badge ? <span className={`ar-bdg ar-bdg-${game.badge.toLowerCase()}`}>{game.badge}</span> : null}
          </span>
          <div className="ar-fs-tx">
            <span className="ar-fs-n" aria-hidden="true">#{rank(index)}</span>
            <span className="ar-fs-k">Featured Games · {CATEGORY_LABEL[game.category]}</span>
            <h3 className="ar-fs-t">{game.name}</h3>
            <a className="btn ar-fs-go" href={ROUTES.signup}><ArcadeIcon name="play" />Play Now</a>
          </div>
        </div>
        <ol className="ar-fs-list">
          {featured.map((g, i) => (
            <li key={g.id}>
              <button type="button" className="ar-fs-it" aria-current={i === index ? 'true' : undefined} onClick={() => setIndex(i)}>
                <span className="ar-fs-r">{rank(i)}</span>
                <img src={g.image} alt="" width="44" height="44" loading="lazy" />
                <span className="ar-fs-nm">{g.name}</span>
                {i === index && !paused && !still ? <i className="ar-fs-p" key={`${index}-${paused}`} style={{ animationDuration: `${ROTATE_MS}ms` }} aria-hidden="true" /> : null}
              </button>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
