'use client';

import '@/components/lobby-page/styles/base.css';
import '@/components/lobby-page/styles/home.css';
import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import BottomNav from '@/components/lobby-page/components/BottomNav.jsx';
import { useSession } from '@/components/site/auth/session.js';

/* Bottom bar (Menu · Platforms · Wallet · Games · Chat), shown only to logged-in players and never on the public
   landing page (/). Mounted once in the root layout so it survives route changes. */
export default function AuthedNav() {
  const path = usePathname() || '/';
  const show = useSession() === true && path !== '/';

  // keep page content clear of the fixed bar
  useEffect(() => {
    if (!show) return;
    const prev = document.body.style.paddingBottom;
    document.body.style.paddingBottom = 'calc(60px + env(safe-area-inset-bottom))';
    return () => { document.body.style.paddingBottom = prev; };
  }, [show]);

  if (!show) return null;
  return <div className="ds hmp authed-nav"><BottomNav /></div>;
}
