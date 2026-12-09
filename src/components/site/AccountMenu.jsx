'use client';

import { useEffect, useRef, useState } from 'react';
import { signOut } from '@/components/site/auth/session.js';
import '@/components/site/account-menu.css';

// Account dropdown opened from the avatar (lobby navbar + site header). Rows: [label, href, icon].
// My Account / Transactions have no page of their own yet, so they use the closest existing screen.
export const ACCOUNT_MENU = [
  ['My Account', '/redeem', 'user'],
  ['VIP Tiers', '/about-us', 'vip'],
  ['Refer a Friend', '/referral', 'gift'],
  ['Transactions', '/stores', 'card'],
];

const P = {
  user: <><circle cx="12" cy="8" r="3.6" /><path d="M4.5 20c.7-4 3.6-6 7.5-6s6.8 2 7.5 6" /></>,
  vip: <path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z" />,
  gift: <><rect x="3.5" y="9" width="17" height="11" rx="2" /><path d="M12 9v11M3.5 13h17M12 9c-2.5 0-4.5-1-4.5-3s3.5-2.5 4.5 3zm0 0c2.5 0 4.5-1 4.5-3s-3.5-2.5-4.5 3z" /></>,
  card: <><rect x="3" y="5.5" width="18" height="13" rx="2.5" /><path d="M3 10h18M7 15h4" /></>,
  out: <><path d="M10 4H6.5A2.5 2.5 0 0 0 4 6.5v11A2.5 2.5 0 0 0 6.5 20H10M15 8l4 4-4 4M19 12H9" /></>,
};
const Ico = ({ n }) => <svg className="am-i" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{P[n]}</svg>;

/* Wraps the avatar (children) as a button that toggles the menu. Closes on outside click, Escape and link click. */
export default function AccountMenu({ className = '', children }) {
  const [open, setOpen] = useState(false);
  const box = useRef(null);

  useEffect(() => {
    if (!open) return undefined;
    const away = (e) => { if (!box.current?.contains(e.target)) setOpen(false); };
    const key = (e) => { if (e.key === 'Escape') setOpen(false); };
    document.addEventListener('pointerdown', away);
    document.addEventListener('keydown', key);
    return () => { document.removeEventListener('pointerdown', away); document.removeEventListener('keydown', key); };
  }, [open]);

  return (
    <div className={`am ${className}`.trim()} ref={box}>
      <button type="button" className="am-btn" aria-label="Account" aria-haspopup="menu" aria-expanded={open} onClick={() => setOpen((v) => !v)}>{children}</button>
      {open ? (
        <div className="am-menu" role="menu">
          {ACCOUNT_MENU.map(([label, href, icon]) => (
            <a key={label} role="menuitem" href={href} onClick={() => setOpen(false)}><Ico n={icon} /><span>{label}</span></a>
          ))}
          <button type="button" role="menuitem" className="am-out" onClick={() => { signOut(); window.location.assign('/'); }}><Ico n="out" /><span>Logout</span></button>
        </div>
      ) : null}
    </div>
  );
}
