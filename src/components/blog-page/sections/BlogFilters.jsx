'use client';

import { useEffect, useRef } from 'react';

/* Sticky, horizontally scrolling category pills (shared arcade .ar-bar / .ar-pill styles) with post counts.
   The active pill centres itself inside the strip — only the strip scrolls, never the page. */
export default function BlogFilters({ categories, active, onSelect }) {
  const list = useRef(null);

  useEffect(() => {
    const strip = list.current;
    const pill = strip?.querySelector('[aria-pressed="true"]');
    if (pill) strip.scrollTo({ left: pill.offsetLeft - (strip.clientWidth - pill.offsetWidth) / 2, behavior: 'smooth' });
  }, [active, categories]);

  return (
    <div className="ar-bar bl-bar">
      <div className="ar-bar-in">
        <nav className="ar-pills bl-pills" ref={list} aria-label="Blog categories">
          {categories.map((c) => (
            <button key={c.name} type="button" className="ar-pill bl-pill" aria-pressed={c.name === active} onClick={() => onSelect(c.name)}>
              {c.name}
              {c.count != null ? <span className="bl-n">{c.count}</span> : null}
            </button>
          ))}
        </nav>
      </div>
    </div>
  );
}
