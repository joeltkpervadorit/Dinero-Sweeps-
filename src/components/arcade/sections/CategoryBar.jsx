'use client';

import { useEffect, useRef, useState } from 'react';
import { CATEGORIES } from '@/components/arcade/data/arcade.js';
import { Ico, STAR } from '@/components/arcade/lobby/shared.jsx';

const tab = 'inline-flex h-11 flex-none cursor-pointer items-center justify-center gap-2 rounded-[14px] border-0 bg-white/5 px-3.5 text-[13px] font-extrabold uppercase leading-none tracking-[.04em] text-[#d8dffb] ring-1 ring-inset ring-white/10 transition duration-200 hover:bg-white/10 hover:text-white active:scale-95';
const on = '!bg-gradient-to-b !from-[#fe49f3]/40 !to-[#7b3cff]/30 !text-white !ring-[1.5px] !ring-[#ff85f8]/80 shadow-[0_0_18px_rgba(254,73,243,.35)]';

/* Sticky category tabs + search. Same props as before: the shell owns category and query state. */
export default function CategoryBar({ active, onSelect, onPlatforms, query, onQuery }) {
  const [open, setOpen] = useState(Boolean(query));
  const input = useRef(null);
  const list = useRef(null);
  const current = CATEGORIES.find((c) => c.id === active) || CATEGORIES[0];
  const searchTitle = current.id === 'lobby' ? 'Games' : current.title;

  useEffect(() => {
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
    <nav aria-label="Browse the arcade" id="ar-games" className="sticky top-[var(--hdh)] z-30 mt-3.5 border-b border-white/10 bg-[#0d0820]/85 backdrop-blur-[14px]">
      <div ref={list} className="flex gap-2 overflow-x-auto px-4 py-2.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:justify-center md:px-6">
        <button type="button" onClick={toggle} aria-label={open ? 'Close search' : 'Search games'} aria-expanded={open} aria-controls="ar-q"
          className={`grid h-11 w-11 flex-none cursor-pointer place-items-center rounded-[14px] border-0 bg-white/5 p-0 text-white ring-1 ring-inset ring-white/10 transition duration-200 hover:bg-white/10 active:scale-95 ${open ? on : ''}`}>
          <Ico d={open ? 'M6 6l12 12M18 6L6 18' : 'M16 16l4.5 4.5M11 4.5a6.5 6.5 0 1 0 0 13 6.5 6.5 0 0 0 0-13z'} />
        </button>
        {open ? (
          <label className="flex h-11 min-w-[190px] flex-1 items-center rounded-[14px] bg-white/5 px-3.5 ring-1 ring-inset ring-white/10 md:max-w-xs">
            <span className="sr-only">Search in {searchTitle}</span>
            <input
              id="ar-q" ref={input} type="search" value={query} autoComplete="off"
              placeholder={`Search in ${searchTitle}…`}
              onChange={(e) => onQuery(e.target.value)}
              onKeyDown={(e) => { if (e.key === 'Escape') toggle(); }}
              className="m-0 w-full min-w-0 border-0 bg-transparent p-0 text-sm font-semibold text-white outline-none placeholder:text-[#8a96c0]"
            />
          </label>
        ) : null}
        {CATEGORIES.filter((c) => !c.hidden).map((c) => (
          <button key={c.id} type="button" aria-pressed={c.id === active} onClick={() => onSelect(c.id)} className={`${tab} ${c.id === active ? on : ''}`}>
            <Ico d={STAR} className="block h-[17px] w-[17px] text-[#ffcf5a]" />{c.title}
          </button>
        ))}
        <button type="button" onClick={onPlatforms} className={tab}>
          <Ico d={STAR} className="block h-[17px] w-[17px] text-[#ffcf5a]" />Platforms
        </button>
      </div>
    </nav>
  );
}
