'use client';

import { useRef } from 'react';
import { ROUTES } from '@/components/arcade/data/arcade.js';
import useAutoRoll from '@/components/arcade/hooks/useAutoRoll.js';
import useInView from '@/components/arcade/hooks/useInView.js';

export const display = "font-['Bricolage_Grotesque',sans-serif]";
export const serif = "font-['Instrument_Serif',serif]";
/* All lobby art is PNG, served from /public/images/arcade. */
export const art = (id) => `/images/arcade/${id}.png`;
export const GENIE = {
  welcome: art('genie-welcome'),
  point: art('genie-point'),
  celebrate: art('genie-celebrate'),
  think: art('genie-think'),
};
export const COIN = { gc: art('coin-gc'), sc: art('coin-sc') };

export const Ico = ({ d, className = 'block h-[18px] w-[18px]', fill }) => (
  <svg viewBox="0 0 24 24" className={className} fill={fill ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={d} /></svg>
);
export const STAR = 'M12 3.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8-5.2-2.7-5.2 2.7 1-5.8-4.3-4.1 5.9-.9z';
export const CROWN = 'M3.5 8l4.5 4 4-7 4 7 4.5-4-2 11h-13z';
export const SPARKLE = 'M12 3c.6 4.4 2.6 6.4 7 7-4.4.6-6.4 2.6-7 7-.6-4.4-2.6-6.4-7-7 4.4-.6 6.4-2.6 7-7z';
export const FLAME = 'M12 21c-4 0-6.5-2.8-6.5-6.3 0-3.6 3-5.6 3.6-9.2 2.8 1.6 4.4 4.1 4.4 6.4 1-.7 1.6-1.8 1.8-3 2 1.6 3.2 3.7 3.2 5.9C18.5 18.2 16 21 12 21z';
export const TROPHY = 'M7 4h10v4a5 5 0 0 1-10 0zM7 6H4v1.5A3.5 3.5 0 0 0 7.5 11M17 6h3v1.5a3.5 3.5 0 0 1-3.5 3.5M12 13v4M8.5 20h7M9.5 17h5';

/* Section header + horizontally scrolling track. The arrows scroll the track; cards rise in once the row
   scrolls into view (.ar-rise); `auto` rolls the row on its own (useAutoRoll). */
export function Row({ id, icon, title, sub, arrows = true, seeAll = false, auto = false, className = 'pt-5', trackClass = '', children }) {
  const ref = useRef(null);
  const seen = useInView(ref, { threshold: 0.15 });
  useAutoRoll(ref, { enabled: auto });
  const go = (dir) => ref.current?.scrollBy({ left: dir * ref.current.clientWidth * 0.8, behavior: 'smooth' });
  return (
    <section id={id} className={`min-w-0 scroll-mt-[calc(var(--hdh)+70px)] ${className}`}>
      <header className="flex min-h-9 items-center gap-2.5 px-4 md:px-6">
        {icon ? (
          <span className="grid h-[34px] w-[34px] flex-none place-items-center overflow-hidden rounded-[11px] bg-gradient-to-br from-[#ffcf5a]/25 to-[#ffcf5a]/5 text-[#ffcf5a] ring-1 ring-inset ring-[#ffcf5a]/40">{icon}</span>
        ) : null}
        <h2 className={`m-0 whitespace-nowrap text-[19px] font-extrabold leading-[1.1] tracking-[-0.02em] text-white ${display}`}>{title}</h2>
        {sub ? <span className="truncate text-xs font-semibold text-[#8a96c0]">{sub}</span> : null}
        {seeAll ? <a href={ROUTES.signup} className="ml-auto font-['Russo_One',sans-serif] text-xs uppercase tracking-[.1em] text-[#ff3355] no-underline transition hover:text-[#ff6a82]">See all</a> : null}
        {arrows ? (
          <span className={`flex gap-1.5 ${seeAll ? '' : 'ml-auto'}`}>
            {['M15 5l-7 7 7 7', 'M9 5l7 7-7 7'].map((d, i) => (
              <button key={d} type="button" onClick={() => go(i ? 1 : -1)} aria-label={i ? 'Scroll right' : 'Scroll left'}
                className="grid h-[34px] w-[34px] cursor-pointer place-items-center rounded-[10px] border-0 bg-white/[.06] p-0 text-white ring-1 ring-inset ring-white/10 transition duration-200 hover:bg-[#fe49f3]/25 active:scale-95">
                <Ico d={d} className="block h-[15px] w-[15px]" />
              </button>
            ))}
          </span>
        ) : null}
      </header>
      <div ref={ref} data-seen={seen} className={`ar-rise flex snap-x snap-mandatory gap-2 overflow-x-auto px-4 pb-1.5 pt-3 [-webkit-overflow-scrolling:touch] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:px-6 ${trackClass}`}>
        {children}
      </div>
    </section>
  );
}

export function GameCard({ game, meta, badge, badgeClass = '', rank }) {
  return (
    <a href={ROUTES.signup} aria-label={`Play ${game.name}`} className={`group relative block w-[calc((100vw-48px)/3)] flex-none snap-start text-white no-underline md:w-[180px] lg:w-[208px] ${rank ? 'pl-4 md:pl-7' : ''}`}>
      {rank ? (
        <span aria-hidden="true" className={`pointer-events-none absolute bottom-10 left-0 z-0 text-[54px] font-extrabold leading-[.8] tracking-[-0.06em] text-[#0d0820] [-webkit-text-stroke:2px_#ffcf5a] [text-shadow:0_0_24px_rgba(255,207,90,.3)] md:bottom-12 md:text-[120px] ${display}`}>{rank}</span>
      ) : null}
      <span className="relative z-[1] block aspect-[352/294] overflow-hidden rounded-[14px] bg-[#1b0f3a] shadow-[0_10px_22px_rgba(0,0,0,.35)] ring-1 ring-white/10 transition duration-[400ms] group-hover:-translate-y-[3px] group-hover:shadow-[0_14px_28px_rgba(254,73,243,.3)] group-hover:ring-2 group-hover:ring-[#ff85f8] group-active:scale-[.97] motion-reduce:transition-none">
        <img src={game.image} alt="" width="352" height="294" loading="lazy" decoding="async" className="block h-full w-full max-w-full object-cover transition duration-[400ms] group-hover:scale-[1.06] motion-reduce:transition-none" />
        {badge ? <span className={`absolute left-2 top-2 inline-flex items-center gap-1 rounded-full py-1 pl-1.5 pr-2 text-[10px] font-extrabold uppercase leading-none tracking-[.06em] text-white ${badgeClass}`}>{badge}</span> : null}
        <span className="absolute bottom-1.5 right-1.5 grid h-6 w-6 place-items-center rounded-full bg-[#5b2fb8]/90 text-white ring-1 ring-white/20 md:h-7 md:w-7">
          <svg viewBox="0 0 24 24" className="block h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="3" y="8" width="18" height="10" rx="5" /><path d="M8 11v4M6 13h4" /><circle cx="15.5" cy="12" r=".6" fill="currentColor" /><circle cx="17.5" cy="14" r=".6" fill="currentColor" /></svg>
        </span>
      </span>
      <span className="relative z-[1] block pt-2">
        <span className="block truncate text-xs font-bold leading-[1.2] md:text-sm">{game.name}</span>
        <span className="mt-[3px] block text-[10px] font-semibold leading-none tracking-[.02em] text-[#8a96c0] md:text-[11px]">{meta}</span>
      </span>
    </a>
  );
}
