'use client';

import { useCallback, useEffect, useMemo, useState } from 'react';
import PageShell, { scrollToId, useReveal } from '@/components/site/PageShell.jsx';
import NoPurchase from '@/components/site/NoPurchase.jsx';
import ArcadeHero from '@/components/arcade/sections/ArcadeHero.jsx';
import CategoryBar from '@/components/arcade/sections/CategoryBar.jsx';
import ArcadeLobby from '@/components/arcade/lobby/ArcadeLobby.jsx';
import CategoryGrid from '@/components/arcade/sections/CategoryGrid.jsx';
import { CATEGORIES, ROUTES, gamesFor } from '@/components/arcade/data/arcade.js';

const PAGE_SIZE = 12;
const isCategory = (id) => CATEGORIES.some((c) => c.id === id);

/* Keeps ?category= in the address bar so a filtered view can be shared or reloaded. */
function writeCategory(id) {
  const url = new URL(window.location.href);
  if (id === 'lobby') url.searchParams.delete('category'); else url.searchParams.set('category', id);
  window.history.replaceState(null, '', url);
}

export default function ArcadeShell() {
  const [category, setCategory] = useState('lobby');
  const [query, setQuery] = useState('');
  const [shown, setShown] = useState(PAGE_SIZE);

  // Read the starting category from the URL after hydration (the server always renders the lobby).
  useEffect(() => {
    const id = new URLSearchParams(window.location.search).get('category');
    if (id && isCategory(id)) setCategory(id);
  }, []);

  const q = query.trim().toLowerCase();
  const filtering = category !== 'lobby' || q !== '';
  const current = CATEGORIES.find((c) => c.id === category) || CATEGORIES[0];
  const results = useMemo(
    () => gamesFor(category).filter((g) => !q || g.name.toLowerCase().includes(q)),
    [category, q],
  );

  useReveal(filtering);

  const select = useCallback((id) => {
    setCategory(id);
    setShown(PAGE_SIZE);
    writeCategory(id);
    requestAnimationFrame(() => scrollToId('ar-top'));
  }, []);

  const showPlatforms = useCallback(() => {
    setCategory('lobby');
    setQuery('');
    writeCategory('lobby');
    requestAnimationFrame(() => requestAnimationFrame(() => scrollToId('ar-platforms')));
  }, []);

  // Results replace the lobby, so bring the grid's top back into view if the user searched from further down.
  const onQuery = useCallback((value) => {
    setQuery(value);
    setShown(PAGE_SIZE);
    requestAnimationFrame(() => {
      const anchor = document.getElementById('ar-top');
      if (anchor && anchor.getBoundingClientRect().top < 0) scrollToId('ar-top');
    });
  }, []);

  return (
    <PageShell current={ROUTES.arcade}>
      <ArcadeHero />
      <span className="ar-anchor" id="ar-top" aria-hidden="true" />
      <CategoryBar active={category} onSelect={select} onPlatforms={showPlatforms} query={query} onQuery={onQuery} />
      {filtering ? (
        <div className="ar-wrap ar-body">
          <CategoryGrid
            title={category === 'lobby' ? 'Games' : current.title}
            icon={category === 'lobby' ? 'search' : current.icon}
            games={results}
            query={query.trim()}
            shown={shown}
            onMore={() => setShown((n) => n + PAGE_SIZE)}
            onReset={() => { setQuery(''); select('lobby'); }}
          />
        </div>
      ) : (
        <ArcadeLobby />
      )}
      <div className="ar-wrap">
        <NoPurchase />
      </div>
    </PageShell>
  );
}
