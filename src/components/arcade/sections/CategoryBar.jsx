'use client';

import { useEffect, useRef, useState } from 'react';
import ArcadeIcon from '@/components/arcade/components/ArcadeIcon.jsx';
import { CATEGORIES } from '@/components/arcade/data/arcade.js';

/* Sticky category pills + search. The active pill scrolls itself into view on narrow screens. */
export default function CategoryBar({ active, onSelect, onPlatforms, query, onQuery }) {
  const [open, setOpen] = useState(Boolean(query));
  const input = useRef(null);
  const list = useRef(null);
  const current = CATEGORIES.find((c) => c.id === active) || CATEGORIES[0];
  const searchTitle = current.id === 'lobby' ? 'Games' : current.title;

  useEffect(() => {
    // Scroll only the pill strip (never the page) so the active pill is centred.
    const strip = list.current;
    const pill = strip?.querySelector('[aria-pressed="true"]');
    if (pill) strip.scrollTo({ left: pill.offsetLeft - (strip.clientWidth - pill.offsetWidth) / 2, behavior: 'smooth' });
  }, [active]);

  const toggle = () => {
    if (open) { onQuery(''); setOpen(false); return; }
    setOpen(true);
    requestAnimationFrame(() => input.current?.focus());
  };

  return (
    <div className="ar-bar" id="ar-games">
      <div className="ar-bar-in">
        <button type="button" className={`ar-sb${open ? ' on' : ''}`} onClick={toggle} aria-label={open ? 'Close search' : 'Search games'} aria-expanded={open} aria-controls="ar-q">
          <ArcadeIcon name={open ? 'close' : 'search'} />
        </button>
        {open ? (
          <label className="ar-q">
            <span className="sr">Search in {searchTitle}</span>
            <input
              id="ar-q" ref={input} type="search" value={query} autoComplete="off"
              placeholder={`Search in ${searchTitle}…`}
              onChange={(e) => onQuery(e.target.value)}
              onKeyDown={(e) => { if (e.key === 'Escape') toggle(); }}
            />
          </label>
        ) : null}
        <nav className="ar-pills" ref={list} aria-label="Game categories">
          {CATEGORIES.map((c) => (
            <button key={c.id} type="button" className="ar-pill" aria-pressed={c.id === active} onClick={() => onSelect(c.id)}>
              <ArcadeIcon name={c.icon} />{c.title}
            </button>
          ))}
          <button type="button" className="ar-pill" onClick={onPlatforms}><ArcadeIcon name="trophy" />Platforms</button>
        </nav>
      </div>
    </div>
  );
}
