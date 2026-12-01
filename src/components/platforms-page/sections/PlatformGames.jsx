'use client';

import { useMemo, useState } from 'react';
import ArcadeIcon from '@/components/arcade/components/ArcadeIcon.jsx';
import PlatformCard from '@/components/platforms-page/components/PlatformCard.jsx';
import { FEATURED_PLATFORMS, PLATFORM_GAMES } from '@/components/site/platforms.js';

/* "Platform Games": landing-style section head (kicker + two-line h2), search, the featured four as large
   poster cards, then every other platform as a compact lobby card. Searching flattens both into one grid;
   no match shows the live empty-state copy. */
export default function PlatformGames() {
  const [query, setQuery] = useState('');
  const q = query.trim().toLowerCase();
  const matches = useMemo(() => PLATFORM_GAMES.filter((p) => p.name.toLowerCase().includes(q)), [q]);
  const rest = PLATFORM_GAMES.filter((p) => !p.featured);
  const meta = q
    ? `${matches.length} ${matches.length === 1 ? 'result' : 'results'} for “${query.trim()}”`
    : `${PLATFORM_GAMES.length} platforms`;

  return (
    <section className="pg-games" id="pg-games" aria-labelledby="pg-games-h">
      <div className="sh">
        <span className="kick">Platform games</span>
        <h2 className="h2" id="pg-games-h">
          <span className="ln"><i>Pick a platform.</i></span>
          <span className="ln"><i><em>Play in seconds.</em></i></span>
        </h2>
      </div>

      <div className="pg-tools">
        <label className="pg-search">
          <ArcadeIcon name="search" />
          <span className="sr">Search in Platform Games</span>
          <input type="search" value={query} placeholder="Search in Platform Games…" autoComplete="off"
            onChange={(e) => setQuery(e.target.value)} onKeyDown={(e) => { if (e.key === 'Escape') setQuery(''); }} />
          {query ? <button type="button" className="pg-clr" onClick={() => setQuery('')} aria-label="Clear search"><ArcadeIcon name="close" /></button> : null}
        </label>
        <p className="pg-meta" aria-live="polite">{meta}</p>
      </div>

      {q ? (
        matches.length ? (
          <div className="pg-grid">{matches.map((p, i) => <PlatformCard key={p.id} platform={p} index={i} />)}</div>
        ) : (
          <div className="ar-empty" role="status">
            <img src="/assets/prop-magic-lamp.webp" alt="" width="96" height="96" />
            <h3>No platform games available.</h3>
            <p>Try another search.</p>
            <button type="button" className="btn sm gh" onClick={() => setQuery('')}>Show all platforms</button>
          </div>
        )
      ) : (
        <>
          <div className="pg-feat">{FEATURED_PLATFORMS.map((p, i) => <PlatformCard key={p.id} platform={p} variant="feature" index={i} />)}</div>
          <div className="pg-grid">{rest.map((p, i) => <PlatformCard key={p.id} platform={p} index={i} />)}</div>
        </>
      )}
    </section>
  );
}
