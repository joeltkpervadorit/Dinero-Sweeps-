'use client';

import { useMemo, useState } from 'react';
import ArcadeIcon from '@/components/arcade/components/ArcadeIcon.jsx';
import SectionHead from '@/components/arcade/components/SectionHead.jsx';
import PlatformCard from '@/components/platforms-page/components/PlatformCard.jsx';
import { FEATURED_PLATFORMS, PLATFORM_GAMES } from '@/components/site/platforms.js';

/* "Platform Games": the featured four as large cards, then every other platform in a grid.
   Searching flattens both into one filtered grid; no match shows the live empty-state copy. */
export default function PlatformGames() {
  const [query, setQuery] = useState('');
  const q = query.trim().toLowerCase();
  const matches = useMemo(() => PLATFORM_GAMES.filter((p) => p.name.toLowerCase().includes(q)), [q]);
  const rest = PLATFORM_GAMES.filter((p) => !p.featured);

  return (
    <section className="pg-games" id="pg-games" aria-labelledby="pg-games-h">
      <SectionHead
        id="pg-games-h" icon="trophy" title="Platform Games"
        meta={q ? `${matches.length} ${matches.length === 1 ? 'result' : 'results'} for “${query.trim()}”` : `${PLATFORM_GAMES.length} platforms`}
      />
      <label className="pg-search">
        <ArcadeIcon name="search" />
        <span className="sr">Search in Platform Games</span>
        <input type="search" value={query} placeholder="Search in Platform Games…" autoComplete="off"
          onChange={(e) => setQuery(e.target.value)} onKeyDown={(e) => { if (e.key === 'Escape') setQuery(''); }} />
        {query ? <button type="button" className="pg-clr" onClick={() => setQuery('')} aria-label="Clear search"><ArcadeIcon name="close" /></button> : null}
      </label>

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
