'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import ArcadeIcon from '@/components/arcade/components/ArcadeIcon.jsx';
import '@/components/site/bottom-nav.css';

/* The three main destinations. `match` decides which tab is lit for the current path. */
const TABS = [
  { label: 'Casino', href: '/', icon: 'cards', match: (p) => p === '/' },
  { label: 'Rips', href: '/rips', icon: 'rips', match: (p) => p === '/rips' || p.startsWith('/rips/'), soon: true },
  { label: 'Arcade', href: '/platforms', icon: 'joystick', match: (p) => p === '/platforms' || p.startsWith('/platforms/') },
];

/* Casino · Rips · Arcade dock. Mounted once in the root layout so it survives route changes and the
   selected-tab indicator slides between tabs. Mobile: fixed full-width dock above the safe-area inset.
   Desktop (≥1000px): a compact floating pill at the bottom centre. */
export default function BottomNav() {
  const pathname = usePathname() || '/';
  const active = TABS.findIndex((t) => t.match(pathname));
  return (
    <nav className="dn" aria-label="Primary" style={{ '--dn-i': active }} data-active={active >= 0 ? '' : undefined}>
      <div className="dn-bar">
        <i className="dn-ind" aria-hidden="true" />
        {TABS.map((t, i) => {
          const on = i === active;
          return (
            <Link key={t.href} href={t.href} className={'dn-tab' + (on ? ' on' : '')} aria-current={on ? 'page' : undefined}>
              <span className="dn-ic">
                <ArcadeIcon name={t.icon} className="dn-svg" />
                {t.soon ? <b className="dn-soon" aria-hidden="true">Soon</b> : null}
              </span>
              <span className="dn-lb">{t.label}{t.soon ? <span className="dn-sr"> (coming soon)</span> : null}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
