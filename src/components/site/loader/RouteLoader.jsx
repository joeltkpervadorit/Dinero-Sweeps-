'use client';

import { useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import Loader from '@/components/site/loader/Loader.jsx';

// Only these pages get the loading screen: landing, and the bottom bar's Platforms · Wallet · Games.
const PAGES = ['/', '/platforms', '/stores', '/arcade'];
const POPUPS = '.sm, .cp, .au, .sn-menu, [role="dialog"]'; // side menu, chat, auth modal, account menu: never show the loader from inside these
const MIN = 450;       // ms the loader stays up, so it reads as a short intro, not a flicker
const FADE = 250;      // ms fade-out
const GIVE_UP = 12000; // safety net if a navigation is cancelled

/* Short loading screen for the landing page (on first load) and for moving to Platforms, Wallet or Games.
   Clicks on other links, and anything inside a popup (Menu, Chat, Log in), never show it. */
export default function RouteLoader() {
  const path = usePathname() || '/';
  const [phase, setPhase] = useState(path === '/' ? 'on' : 'off'); // off | on | out
  const started = useRef(0);
  const firstPath = useRef(true);

  // landing page: brief intro on first load (rendered on the server, so it covers the page before it paints)
  useEffect(() => { started.current = Date.now(); }, []);

  useEffect(() => {
    const onClick = (e) => {
      if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = e.target.closest?.('a[href]');
      if (!a || a.closest(POPUPS) || a.hasAttribute('download') || (a.target && a.target !== '_self')) return;
      const url = new URL(a.href, window.location.href);
      if (url.origin !== window.location.origin || url.pathname === window.location.pathname || !PAGES.includes(url.pathname)) return;
      started.current = Date.now();
      setPhase('on');
    };
    const reset = () => setPhase('off'); // back/forward cache restores
    document.addEventListener('click', onClick, true); // capture: runs even when <Link> cancels the click
    window.addEventListener('pageshow', reset);
    return () => { document.removeEventListener('click', onClick, true); window.removeEventListener('pageshow', reset); };
  }, []);

  // hide once the new page is here (or right after the landing intro), never sooner than MIN
  useEffect(() => {
    const first = firstPath.current;
    firstPath.current = false;
    if (first && path !== '/') return undefined;
    const wait = Math.max(0, MIN - (Date.now() - started.current));
    const t = window.setTimeout(() => setPhase((p) => (p === 'on' ? 'out' : p)), wait);
    return () => window.clearTimeout(t);
  }, [path]);

  useEffect(() => {
    if (phase === 'off') return undefined;
    const t = window.setTimeout(() => setPhase(phase === 'out' ? 'off' : 'out'), phase === 'out' ? FADE : GIVE_UP);
    return () => window.clearTimeout(t);
  }, [phase]);

  return phase === 'off' ? null : <Loader overlay out={phase === 'out'} />;
}
