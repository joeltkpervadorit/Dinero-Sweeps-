'use client';

import '@/components/vip-page/styles/vip.css';
import { useState } from 'react';
import PageShell from '@/components/site/PageShell.jsx';

// ─────────────────────────────────────────────────────────────────────────────
// DUMMY DATA — replace with the real VIP program and the player's XP from the API.
// ─────────────────────────────────────────────────────────────────────────────
const PLAYER = { tier: 'Iron', xp: 12500 };

const TIERS = [
  { id: 'Iron', xp: 0, color: '#9aa3b5', perks: ['Daily login bonus', 'Weekly free spin', 'Standard support'] },
  { id: 'Bronze', xp: 50000, color: '#d48a4f', perks: ['+5% purchase bonus', 'Daily login bonus', 'Birthday gift'] },
  { id: 'Silver', xp: 150000, color: '#cfd8e6', perks: ['+10% purchase bonus', 'Priority support', 'Monthly SC drop'] },
  { id: 'Gold', xp: 400000, color: '#ffcf3f', perks: ['+15% purchase bonus', 'Faster redemptions', 'Exclusive tournaments'] },
  { id: 'Platinum', xp: 1000000, color: '#8fe3ff', perks: ['+20% purchase bonus', 'Personal VIP host', 'Weekly cashback'] },
  { id: 'Diamond', xp: 2500000, color: '#d29bff', perks: ['+25% purchase bonus', 'Same-day redemptions', 'Invite-only events'] },
];

const EARN = [
  { img: '/assets/prop-crown-coin.webp', title: 'Play games', text: 'Earn 1 XP for every 1 GC or SC played on any game.' },
  { img: '/assets/prop-gift-box.webp', title: 'Buy coin packages', text: 'Get bonus XP with every Gold Coin package you buy.' },
  { img: '/assets/prop-trophy.webp', title: 'Join tournaments', text: 'Finish in the top 10 of a tournament for an XP boost.' },
];

const COMPARE = [
  ['Purchase bonus', ['—', '5%', '10%', '15%', '20%', '25%']],
  ['Daily login bonus', [true, true, true, true, true, true]],
  ['Birthday gift', [false, true, true, true, true, true]],
  ['Priority support', [false, false, true, true, true, true]],
  ['Faster redemptions', [false, false, false, true, true, true]],
  ['Personal VIP host', [false, false, false, false, true, true]],
];

const fmt = (n) => (n >= 1e6 ? `${n / 1e6}M` : n >= 1e3 ? `${n / 1e3}K` : `${n}`);

function Gem({ color }) {
  return (
    <svg className="vp-gem" viewBox="0 0 48 48" aria-hidden="true">
      <path d="M14 6h20l10 12-20 24L4 18z" fill={color} />
      <path d="M14 6l10 12L34 6M4 18h40M24 18v24" fill="none" stroke="rgba(0,0,0,.25)" strokeWidth="1.5" />
      <path d="M14 6h20l-10 12z" fill="rgba(255,255,255,.35)" />
    </svg>
  );
}

const Mark = ({ v }) => (v === true ? <span className="vp-yes" aria-label="Included">✓</span> : v === false ? <span className="vp-no" aria-label="Not included">—</span> : <b>{v}</b>);

/* /vip — VIP Tiers: the player's current level and progress, every tier with its perks, how to earn XP, and a comparison table. */
export default function VipPage() {
  const idx = TIERS.findIndex((t) => t.id === PLAYER.tier);
  const cur = TIERS[idx];
  const next = TIERS[idx + 1];
  const pct = next ? Math.min(100, ((PLAYER.xp - cur.xp) / (next.xp - cur.xp)) * 100) : 100;
  const [sel, setSel] = useState(cur.id);

  return (
    <PageShell current="/vip" className="vp">
      <div className="ar-wrap vp-wrap">
        <header className="vp-head">
          <span className="vp-eyebrow">VIP Club</span>
          <h1 className="vp-h">VIP Tiers</h1>
          <p className="vp-sub">The more you play, the more you unlock. Climb the tiers for bigger bonuses and exclusive perks.</p>
        </header>

        <section className="vp-me" aria-label="Your VIP level">
          <Gem color={cur.color} />
          <div className="vp-me-body">
            <small>Your level</small>
            <h2 style={{ color: cur.color }}>{cur.id}</h2>
            <i className="vp-bar" role="progressbar" aria-label={`Progress to ${next?.id || 'max level'}`} aria-valuemin="0" aria-valuemax="100" aria-valuenow={Math.round(pct)}><u style={{ width: `${pct}%` }} /></i>
            <p>{next ? <><b>{PLAYER.xp.toLocaleString('en-US')}</b> / {next.xp.toLocaleString('en-US')} XP · {(next.xp - PLAYER.xp).toLocaleString('en-US')} XP to <b style={{ color: next.color }}>{next.id}</b></> : 'You’ve reached the top tier!'}</p>
          </div>
        </section>

        <section className="vp-sec" aria-labelledby="vp-tiers">
          <h2 id="vp-tiers" className="vp-sh">All tiers</h2>
          <ul className="vp-tiers">
            {TIERS.map((t, i) => (
              <li key={t.id}>
                <button type="button" className={`vp-tier${t.id === sel ? ' sel' : ''}${i <= idx ? ' got' : ''}`} style={{ '--c': t.color }} aria-pressed={t.id === sel} onClick={() => setSel(t.id)}>
                  {t.id === cur.id ? <span className="vp-you">You</span> : null}
                  <Gem color={t.color} />
                  <b>{t.id}</b>
                  <small>{t.xp ? `${fmt(t.xp)} XP` : 'Starting tier'}</small>
                  <ul className="vp-perks">{t.perks.map((p) => <li key={p}>{p}</li>)}</ul>
                </button>
              </li>
            ))}
          </ul>
        </section>

        <section className="vp-sec" aria-labelledby="vp-earn">
          <h2 id="vp-earn" className="vp-sh">How to earn XP</h2>
          <ul className="vp-earn">
            {EARN.map((e) => (
              <li key={e.title}><img src={e.img} alt="" width={64} height={64} /><div><h3>{e.title}</h3><p>{e.text}</p></div></li>
            ))}
          </ul>
        </section>

        <section className="vp-sec" aria-labelledby="vp-cmp">
          <h2 id="vp-cmp" className="vp-sh">Compare benefits</h2>
          <div className="vp-tbl-wrap">
            <table className="vp-tbl">
              <thead>
                <tr><th scope="col">Benefit</th>{TIERS.map((t) => <th key={t.id} scope="col" className={t.id === sel ? 'sel' : ''} style={{ color: t.color }}>{t.id}</th>)}</tr>
              </thead>
              <tbody>
                {COMPARE.map(([label, vals]) => (
                  <tr key={label}><th scope="row">{label}</th>{vals.map((v, i) => <td key={TIERS[i].id} className={TIERS[i].id === sel ? 'sel' : ''}><Mark v={v} /></td>)}</tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <div className="vp-cta">
          <a className="vp-btn gold" href="/arcade">Play &amp; earn XP</a>
          <a className="vp-btn ghost" href="/stores">Get coins</a>
        </div>
      </div>
    </PageShell>
  );
}
