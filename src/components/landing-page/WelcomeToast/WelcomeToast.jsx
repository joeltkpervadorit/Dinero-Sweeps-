import './WelcomeToast.css';
/* Welcome message at the bottom of the landing page, shown once to a first-time visitor after the lamp intro.
 * It stays until it is closed or one of its buttons is used; `ds_welcome_seen` in localStorage keeps it from returning. */
import { useEffect, useState } from 'react';
import { INTRO_MS } from '@/components/landing-page/sections/Intro.jsx';

const SEEN_KEY = 'ds_welcome_seen';
const DELAY_MS = INTRO_MS + 1600; // the intro has fully cleared by then

function seen() {
  try { return localStorage.getItem(SEEN_KEY) === '1'; } catch (e) { return false; }
}

export default function WelcomeToast() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (seen()) return undefined;
    const t = setTimeout(() => {
      setOpen(true);
      try { localStorage.setItem(SEEN_KEY, '1'); } catch (e) { /* private mode: shows again next visit */ }
    }, DELAY_MS);
    return () => clearTimeout(t);
  }, []);

  const close = () => setOpen(false);
  const tour = () => {
    close();
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    document.getElementById('how-to-play')?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });
  };

  // The live region is always mounted so screen readers announce the message when it appears.
  return (
    <div className="wt-region" role="status">
      {open && (
        <div className="wt">
          <img className="wt-logo" src="/lobby/brand/logo-neon.webp" alt="" width="48" height="48" />
          <div className="wt-tx">
            <p>New to Dinero Sweeps? <span aria-hidden="true">👋</span> It’s free to play, no purchase needed. Want a quick tour or a hand signing up?</p>
            <small>DINERO SWEEPS · Just now</small>
            <div className="wt-btns">
              {/* AuthModal (root layout) opens from #signup links */}
              <a className="wt-go" href="#signup" onClick={close}>Sign up</a>
              <button type="button" className="wt-tour" onClick={tour}>Quick tour</button>
            </div>
          </div>
          <button type="button" className="wt-x" onClick={close} aria-label="Close welcome message">
            <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"><path d="M6 6l12 12M18 6L6 18" /></svg>
          </button>
        </div>
      )}
    </div>
  );
}
