'use client';

import { useEffect, useRef } from 'react';
import { scrollToId } from '@/components/site/PageShell.jsx';
import { CHAPTERS } from '@/components/about-page/data/about.js';
import { useScrollSpy } from '@/components/about-page/lib/motion.js';

const IDS = CHAPTERS.map((c) => c.id);

/* Sticky chapter bar (arcade `.ar-bar` / `.ar-pill` look). Highlights the chapter in view and keeps the active
   pill scrolled into view on narrow screens. Links are real #anchors, so they work without JS too. */
export default function ChapterNav() {
  const active = useScrollSpy(IDS);
  const list = useRef(null);

  useEffect(() => {
    const pill = list.current?.querySelector(`[href="#${active}"]`);
    if (!pill) return;
    const box = list.current;
    const left = pill.offsetLeft - (box.clientWidth - pill.clientWidth) / 2;
    box.scrollTo({ left, behavior: 'smooth' });
  }, [active]);

  const go = (e, id) => {
    e.preventDefault();
    scrollToId(id);
    history.replaceState(null, '', `#${id}`);
  };

  return (
    <nav className="ar-bar ab-bar" aria-label="About Us chapters">
      <div className="ar-bar-in">
        <div className="ar-pills ab-pills" ref={list}>
          {CHAPTERS.map((c, i) => (
            <a key={c.id} className="ar-pill ab-pill" href={`#${c.id}`} aria-current={active === c.id ? 'true' : undefined} onClick={(e) => go(e, c.id)}>
              <small>{String(i + 1).padStart(2, '0')}</small>{c.label}
            </a>
          ))}
        </div>
      </div>
    </nav>
  );
}
