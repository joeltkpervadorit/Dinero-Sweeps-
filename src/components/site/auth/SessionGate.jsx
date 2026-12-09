'use client';

import { useEffect } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { useSession } from '@/components/site/auth/session.js';
import { AFTER_AUTH_HREF } from '@/components/site/auth/authContent.js';
import Loader from '@/components/site/loader/Loader.jsx';

/* Logged out: only the landing page (/) is reachable; any other page goes back to / with the Log in modal open.
   Logged in: / goes on to the lobby, so the landing page is only ever seen by guests.
   Nothing is rendered until the session is known, so a guest never sees a flash of a members-only page. */
export default function SessionGate({ children }) {
  const path = usePathname() || '/';
  const router = useRouter();
  const loggedIn = useSession();
  const landing = path === '/';
  const allowed = loggedIn === null ? landing : loggedIn !== landing;

  useEffect(() => {
    if (loggedIn === null || allowed) return;
    // full load for guests so the modal opens from the #login hash
    if (loggedIn) router.replace(AFTER_AUTH_HREF); else window.location.replace('/#login');
  }, [loggedIn, allowed, router]);

  return allowed ? children : <Loader />;
}
