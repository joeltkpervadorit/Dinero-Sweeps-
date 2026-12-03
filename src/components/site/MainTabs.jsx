'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import ArcadeIcon from '@/components/arcade/components/ArcadeIcon.jsx';
import '@/components/site/main-tabs.css';

/* The three main destinations. `match` decides which tab is lit for the current path. */
const TABS = [
  { label: 'Casino', href: '/', icon: 'cards', match: (p) => p === '/' || p === '/lobby' },
  { label: 'Redeem', href: '/redeem', icon: 'coin', match: (p) => p === '/redeem' },
  { label: 'Arcade', href: '/arcade', icon: 'joystick', match: (p) => p === '/arcade' || p.startsWith('/arcade/') || p === '/platforms' || p.startsWith('/platforms/') },
];

/* Casino · Redeem · Arcade switcher: a slim strip above every page's header. Mounted once in the root layout so it
   survives route changes and the selected-tab pill slides between tabs. */
export default function MainTabs() {
  const pathname = usePathname() || '/';
  const active = TABS.findIndex((t) => t.match(pathname));
  return (
    <nav className="mt" aria-label="Primary">
      <div className="mt-seg" style={{ '--mt-i': active }} data-active={active >= 0 ? '' : undefined}>
        <i className="mt-ind" aria-hidden="true" />
        {TABS.map((t, i) => {
          const on = i === active;
          return (
            <Link key={t.href} href={t.href} className={'mt-tab' + (on ? ' on' : '')} aria-current={on ? 'page' : undefined}>
              <ArcadeIcon name={t.icon} className="mt-ic" />
              <span className="mt-lb">{t.label}</span>
              {t.soon ? <b className="mt-soon" aria-hidden="true">Soon</b> : null}
              {t.soon ? <span className="mt-sr"> (coming soon)</span> : null}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
