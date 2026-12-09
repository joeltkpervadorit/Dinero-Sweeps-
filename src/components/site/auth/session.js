'use client';

import { useSyncExternalStore } from 'react';

/* Logged-in flag for the front end. There is no auth backend yet: a successful Log in / Register (AuthModal) calls
   signIn(), Log out calls signOut(), and the flag lives in localStorage so it survives reloads and syncs across tabs.
   Swap the body of these functions for the real session (cookie / token check) once the API exists. */

const KEY = 'ds-session';
const EVENT = 'ds-session-change';

function read() {
  try { return window.localStorage.getItem(KEY) === '1'; } catch { return false; }
}
function write(on) {
  try { on ? window.localStorage.setItem(KEY, '1') : window.localStorage.removeItem(KEY); } catch { /* storage blocked */ }
  window.dispatchEvent(new Event(EVENT));
}
function subscribe(cb) {
  const onStorage = (e) => { if (e.key === KEY) cb(); };
  window.addEventListener(EVENT, cb);
  window.addEventListener('storage', onStorage);
  return () => { window.removeEventListener(EVENT, cb); window.removeEventListener('storage', onStorage); };
}

export const signIn = () => write(true);
export const signOut = () => write(false);

/* true / false in the browser, null while rendering on the server (not known yet). */
export function useSession() {
  return useSyncExternalStore(subscribe, read, () => null);
}
