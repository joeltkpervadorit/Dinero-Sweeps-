'use client';

import { useEffect, useRef, useState } from 'react';
import '@/components/site/notifications.css';

// DUMMY DATA — replace with the player's notifications from the API.
const ITEMS = [
  { id: 1, kind: 'gift', title: 'Daily bonus ready', text: 'Your 2,000 GC daily bonus is waiting. Claim it now!', time: '5m ago', href: '/stores', unread: true },
  { id: 2, kind: 'trophy', title: 'Tournament starting', text: 'Thunder Spin Cup starts in 1 hour. Prize pool 750 SC.', time: '1h ago', href: '/arcade', unread: true },
  { id: 3, kind: 'check', title: 'Purchase complete', text: '60K GC + 12 SC added to your balance.', time: 'Yesterday', href: '/account?tab=transactions', unread: false },
  { id: 4, kind: 'shield', title: 'Verify your account', text: 'Complete KYC to unlock Sweeps Coin redemptions.', time: '2d ago', href: '/account?tab=kyc', unread: false },
  { id: 5, kind: 'users', title: 'Invite friends, earn SC', text: 'Get up to 20 SC for every friend you refer.', time: '3d ago', href: '/referral', unread: false },
];

const P = {
  bell: <path d="M6 16V11a6 6 0 0 1 12 0v5l1.5 2h-15zM10 20.5a2.2 2.2 0 0 0 4 0" />,
  gift: <><rect x="3.5" y="9" width="17" height="11" rx="2" /><path d="M12 9v11M3.5 13h17M12 9c-2.5 0-4.5-1-4.5-3s3.5-2.5 4.5 3zm0 0c2.5 0 4.5-1 4.5-3s-3.5-2.5-4.5 3z" /></>,
  trophy: <path d="M8 4h8v5a4 4 0 0 1-8 0zM8 6H4.5a3.5 3.5 0 0 0 3.6 4M16 6h3.5a3.5 3.5 0 0 1-3.6 4M12 13v4M8.5 20h7M10 17h4" />,
  check: <><circle cx="12" cy="12" r="8.5" /><path d="M8 12.5l2.7 2.7L16 9.5" /></>,
  shield: <path d="M12 3l7.5 3v5.5c0 4.6-3.2 8.3-7.5 9.5-4.3-1.2-7.5-4.9-7.5-9.5V6z" />,
  users: <><circle cx="9" cy="8" r="3.4" /><path d="M2.5 19c.6-3.4 3.2-5.5 6.5-5.5s5.9 2.1 6.5 5.5M16 4.8a3.5 3.5 0 0 1 0 6.4M18 13.8c1.9.7 3.2 2.6 3.5 5.2" /></>,
};
const Ico = ({ n, c = 'nt-ic' }) => <svg className={c} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{P[n]}</svg>;

/* Bell button + notifications dropdown. `buttonClass` lets each header keep its own button look;
   `children` replaces the default bell icon. */
export default function NotificationsMenu({ buttonClass = 'nt-btn', children }) {
  const [open, setOpen] = useState(false);
  const [items, setItems] = useState(ITEMS);
  const box = useRef(null);
  const unread = items.filter((i) => i.unread).length;

  useEffect(() => {
    if (!open) return undefined;
    const away = (e) => { if (!box.current?.contains(e.target)) setOpen(false); };
    const key = (e) => { if (e.key === 'Escape') setOpen(false); };
    document.addEventListener('pointerdown', away);
    document.addEventListener('keydown', key);
    return () => { document.removeEventListener('pointerdown', away); document.removeEventListener('keydown', key); };
  }, [open]);

  const readAll = () => setItems((l) => l.map((i) => ({ ...i, unread: false })));
  const readOne = (id) => setItems((l) => l.map((i) => (i.id === id ? { ...i, unread: false } : i)));

  return (
    <div className="nt" ref={box}>
      <button type="button" className={buttonClass} aria-label={unread ? `Notifications, ${unread} new` : 'Notifications'} aria-haspopup="dialog" aria-expanded={open} onClick={() => setOpen((v) => !v)}>
        {children || <Ico n="bell" c="nt-bell" />}
        {unread ? <span className="nt-count" aria-hidden="true">{unread}</span> : null}
      </button>
      {open ? (
        <div className="nt-menu" role="dialog" aria-label="Notifications">
          <div className="nt-head">
            <b>Notifications</b>
            {unread ? <button type="button" onClick={readAll}>Mark all as read</button> : <span>All caught up</span>}
          </div>
          {items.length ? (
            <ul className="nt-list">
              {items.map((i) => (
                <li key={i.id}>
                  <a className={`nt-item${i.unread ? ' new' : ''}`} href={i.href} onClick={() => readOne(i.id)}>
                    <span className={`nt-k ${i.kind}`}><Ico n={i.kind} /></span>
                    <span className="nt-body"><b>{i.title}</b><span>{i.text}</span><small>{i.time}</small></span>
                    {i.unread ? <i className="nt-dot" aria-label="Unread" /> : null}
                  </a>
                </li>
              ))}
            </ul>
          ) : null}
          <button type="button" className="nt-clear" onClick={() => setItems([])} hidden={!items.length}>Clear all</button>
          {!items.length ? <p className="nt-empty">No notifications yet.</p> : null}
        </div>
      ) : null}
    </div>
  );
}
