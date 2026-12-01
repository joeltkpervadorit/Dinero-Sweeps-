'use client';

import '@/components/landing-page/styles/landing-page.css';
import '@/components/landing-page/styles/landing-page-mobile.css';
import '@/components/landing-page/styles/landing-page-extras.css';
import '@/components/arcade/styles/arcade.css';
import '@/components/arcade/styles/arcade-motion.css';
import { useEffect } from 'react';
import IconSprite from '@/components/landing-page/components/IconSprite.jsx';
import SiteFooter from '@/components/landing-page/sections/SiteFooter.jsx';
import { initCardTilt } from '@/components/landing-page/lib/cardTilt.js';
import SiteNavHeader from '@/components/site/SiteNavHeader.jsx';

/* Frame for the inner pages (Arcade, Platforms, …): the landing `.ds` design-system container, icon sprite,
   shared header, background glow, the landing footer (its #links pointed back at "/"), and the card tilt. */
export default function PageShell({ current, className = '', children }) {
  useEffect(() => initCardTilt(), []);
  return (
    <div className={`ds ar ${className}`.trim()}>
      <IconSprite />
      <SiteNavHeader current={current} />
      <main className="ar-main">
        <i className="ar-glow" aria-hidden="true" />
        {children}
      </main>
      <SiteFooter linkBase="/" />
    </div>
  );
}

/* Scroll-in reveal for `.ar-rv` blocks. Content stays visible without JS or with reduced motion;
   pass a value that changes when new blocks are rendered so they are observed too. */
export function useReveal(dep) {
  useEffect(() => {
    const root = document.querySelector('.ar');
    if (!root || window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return undefined;
    root.classList.add('ar-js');
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -8% 0px' });
    root.querySelectorAll('.ar-rv:not(.in)').forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [dep]);
}

export function scrollToId(id) {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.getElementById(id)?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
}
