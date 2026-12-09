'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import ArcadeIcon from '@/components/arcade/components/ArcadeIcon.jsx';
import { signOut } from '@/components/site/auth/session.js';
import '@/components/site/site-nav-header.css';

const NAV = [
  ['Lobby', '/lobby'],
  ['Arcade', '/arcade'],
  ['Platforms', '/platforms'],
  ['Stores', '/stores'],
  ['Blog', '/blog'],
  ['About', '/about-us'],
];

// No wallet API yet: demo balances, same defaults as the lobby navbar.
const BALANCES = { gc: 10000, sc: 5 };
const short = (n) => (n >= 10000 ? new Intl.NumberFormat('en-US', { notation: 'compact', maximumFractionDigits: 1 }).format(n) : n.toLocaleString('en-US'));

/* Sticky glass header shared by the inner pages (members only): the landing header styles (.hd / .logo / .hda) with
   page links in the middle (desktop) and the player's area on the right: coin balances, Get Coins and the account
   menu with Log out. `current` is the active path. */
export default function SiteNavHeader({ current }) {
  const [menu, setMenu] = useState(false);
  const box = useRef(null);

  useEffect(() => {
    if (!menu) return undefined;
    const away = (e) => { if (!box.current?.contains(e.target)) setMenu(false); };
    const key = (e) => { if (e.key === 'Escape') setMenu(false); };
    document.addEventListener('pointerdown', away);
    document.addEventListener('keydown', key);
    return () => { document.removeEventListener('pointerdown', away); document.removeEventListener('keydown', key); };
  }, [menu]);

  const logOut = () => { signOut(); window.location.assign('/'); };

  return (
    <header className="hd ar-hd">
      <Link className="logo" href="/lobby" aria-label="Dinero Sweeps lobby"><img src="/assets/logo-neon.png" alt="Dinero Sweeps" width={460} height={316} /></Link>
      <nav className="ar-pn" aria-label="Main">
        {NAV.map(([label, href]) => (
          <Link key={href} href={href} aria-current={href === current ? 'page' : undefined}>{label}</Link>
        ))}
      </nav>
      <div className="hda sn-me">
        <Link className="sn-bal" href="/stores" aria-label={`${BALANCES.gc.toLocaleString('en-US')} Gold Coins, ${BALANCES.sc} Sweeps Coins. Get coins`}>
          <span className="sn-c gc" aria-hidden="true">G</span><b>{short(BALANCES.gc)}</b>
          <span className="sn-c sc" aria-hidden="true">S</span><b className="sc">{short(BALANCES.sc)}</b>
          <span className="sn-plus" aria-hidden="true">+</span>
        </Link>
        <div className="sn-acc" ref={box}>
          <button type="button" className="sn-av" aria-label="Account" aria-haspopup="menu" aria-expanded={menu} onClick={() => setMenu((v) => !v)}>
            <ArcadeIcon name="user" />
          </button>
          {menu ? (
            <div className="sn-menu" role="menu">
              <Link role="menuitem" href="/stores" onClick={() => setMenu(false)}>Get Coins</Link>
              <Link role="menuitem" href="/redeem" onClick={() => setMenu(false)}>Redeem</Link>
              <Link role="menuitem" href="/referral" onClick={() => setMenu(false)}>Referral</Link>
              <button role="menuitem" type="button" className="sn-out" onClick={logOut}>Log out</button>
            </div>
          ) : null}
        </div>
      </div>
    </header>
  );
}
