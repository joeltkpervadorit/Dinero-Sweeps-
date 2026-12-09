'use client';

import Link from 'next/link';
import ArcadeIcon from '@/components/arcade/components/ArcadeIcon.jsx';
import AccountMenu from '@/components/site/AccountMenu.jsx';
import NotificationsMenu from '@/components/site/NotificationsMenu.jsx';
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
        <NotificationsMenu />
        <AccountMenu className="sn-acc"><span className="sn-av"><ArcadeIcon name="user" /></span></AccountMenu>
      </div>
    </header>
  );
}
