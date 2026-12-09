'use client';

import '@/components/referral-page/styles/referral.css';
import '@/components/account-page/styles/account.css';
import { useCallback, useEffect, useRef, useState } from 'react';
import PageShell from '@/components/site/PageShell.jsx';
import { ReferralContent } from '@/components/referral-page/ReferralPage.jsx';
import AcIcon from './Icon.jsx';
import { TABS, USER } from './data.js';
import ProfileTab from './tabs/ProfileTab.jsx';
import KycTab from './tabs/KycTab.jsx';
import PasswordTab from './tabs/PasswordTab.jsx';
import ConnectorsTab from './tabs/ConnectorsTab.jsx';
import TransactionsTab from './tabs/TransactionsTab.jsx';
import ResponsibleTab from './tabs/ResponsibleTab.jsx';

const PANELS = {
  profile: ProfileTab, referral: ReferralContent, kyc: KycTab, password: PasswordTab,
  connectors: ConnectorsTab, transactions: TransactionsTab, responsible: ResponsibleTab,
};
const isTab = (id) => TABS.some((t) => t.id === id);

/* Keeps ?tab= in the address bar so a tab can be shared or reloaded. */
function writeTab(id) {
  const url = new URL(window.location.href);
  if (id === 'profile') url.searchParams.delete('tab'); else url.searchParams.set('tab', id);
  window.history.replaceState(null, '', url);
}

/* Mobile tab picker: a dropdown button showing the current tab, like the reference design. */
function TabPicker({ tab, onPick }) {
  const [open, setOpen] = useState(false);
  const box = useRef(null);
  const cur = TABS.find((t) => t.id === tab);

  useEffect(() => {
    if (!open) return undefined;
    const away = (e) => { if (!box.current?.contains(e.target)) setOpen(false); };
    const key = (e) => { if (e.key === 'Escape') setOpen(false); };
    document.addEventListener('pointerdown', away);
    document.addEventListener('keydown', key);
    return () => { document.removeEventListener('pointerdown', away); document.removeEventListener('keydown', key); };
  }, [open]);

  return (
    <div className="ac-pick" ref={box}>
      <button type="button" className="ac-pick-btn" aria-haspopup="listbox" aria-expanded={open} onClick={() => setOpen((v) => !v)}>
        <AcIcon name={cur.icon} /><span>{cur.label}</span><AcIcon name="chevron" className={`ac-ic ac-chev${open ? ' up' : ''}`} />
      </button>
      {open ? (
        <ul className="ac-pick-list" role="listbox" aria-label="Account sections">
          {TABS.map((t) => (
            <li key={t.id}>
              <button type="button" role="option" aria-selected={t.id === tab} className={t.id === tab ? 'on' : ''} onClick={() => { onPick(t.id); setOpen(false); }}>
                <AcIcon name={t.icon} />{t.label}
              </button>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}

/* /account — My Account: profile, referral, KYC, password, connectors, transactions and responsible gaming.
   UI only with dummy data (see data.js). Phones get a dropdown picker, desktop a sidebar. */
export default function AccountPage() {
  const [tab, setTab] = useState('profile');

  useEffect(() => {
    const id = new URLSearchParams(window.location.search).get('tab');
    if (id && isTab(id)) setTab(id);
  }, []);

  const pick = useCallback((id) => {
    setTab(id);
    writeTab(id);
    if (window.innerWidth < 900) document.getElementById('ac-panel')?.scrollIntoView({ block: 'start', behavior: 'smooth' });
  }, []);

  const Panel = PANELS[tab];
  const cur = TABS.find((t) => t.id === tab);

  return (
    <PageShell current="/account" className="ac">
      <div className="ar-wrap ac-wrap">
        <section className="ac-user">
          <img className="ac-av" src={USER.avatar} alt="" width={64} height={64} />
          <div className="ac-who">
            <h1>{USER.username}</h1>
            <p>{USER.email}</p>
          </div>
          <div className="ac-badges">
            <span className="ac-badge vip"><AcIcon name="star" />{USER.tier}</span>
            <span className="ac-badge">Member since {USER.joined}</span>
          </div>
        </section>

        <div className="ac-grid">
          <aside className="ac-side">
            <TabPicker tab={tab} onPick={pick} />
            <nav className="ac-nav" aria-label="Account sections">
              {TABS.map((t) => (
                <button key={t.id} type="button" aria-current={t.id === tab ? 'page' : undefined} className={t.id === tab ? 'on' : ''} onClick={() => pick(t.id)}>
                  <AcIcon name={t.icon} />{t.label}
                </button>
              ))}
            </nav>
          </aside>

          <section className="ac-panel" id="ac-panel" aria-labelledby="ac-title">
            <h2 id="ac-title" className="ac-title">{cur.label}</h2>
            <Panel key={tab} />
          </section>
        </div>
      </div>
    </PageShell>
  );
}
