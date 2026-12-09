'use client';

import '@/components/stores-page/styles/store-ui.css';
import { useEffect, useState } from 'react';
import PageShell from '@/components/site/PageShell.jsx';

const TABS = [['buy', 'Buy'], ['redeem', 'Redeem'], ['bonus', 'Bonus']];

const SUBS = { buy: 'Buy Now – Discount Ends in', redeem: 'Redeem your Sweep Coins', bonus: 'Unlock your bonus' };

const REWARDS = [
  ['Gold Coins', <img key="gc" src="/assets/store/coin-gc.webp" alt="" />],
  ['Sweep Coins', <img key="sc" src="/assets/store/coin-sc.webp" alt="" />],
  ['Discount', <span key="pc" className="sp-pct">%</span>],
];
const STEPS = ['Enter your promo code in the input field', 'Click “Apply Promo Code” to submit', 'If valid, you’ll receive your rewards instantly', 'Rewards may include coins, bonuses, or special items'];

const BUNDLE = [
  { gc: '25K', free: '+5 SC Free', price: '$5.00' },
  { gc: '40K', free: '+8 SC Free', price: '$8.00', tag: 'Popular' },
  { gc: '60K', free: '+12 SC Free', price: '$12.00', tag: 'Best Value', hot: true },
];

// Offer ends 8 hours from first visit in this browser tab (placeholder until the offers API exists).
function useCountdown(hours) {
  const [left, setLeft] = useState(hours * 3600);
  useEffect(() => {
    const t = setInterval(() => setLeft((s) => Math.max(0, s - 1)), 1000);
    return () => clearInterval(t);
  }, []);
  const p = (n) => String(n).padStart(2, '0');
  return [['Day', p(Math.floor(left / 86400))], ['Hour', p(Math.floor(left / 3600) % 24)], ['Min', p(Math.floor(left / 60) % 60)], ['Sec', p(left % 60)]];
}

/* /stores — Store screen opened from the bottom-bar Wallet button: Buy / Redeem / Bonus tabs. */
export default function StorePage() {
  const [tab, setTab] = useState('buy');
  const time = useCountdown(8);
  const [code, setCode] = useState('');
  const [msg, setMsg] = useState('');

  // No promo-code API yet: validate input only.
  const applyCode = (e) => {
    e.preventDefault();
    setMsg(code.trim() ? 'Promo codes are not available yet. Please try again later.' : 'Please enter a promo code.');
  };

  return (
    <PageShell current="/stores" className="sp">
      <div className="ar-wrap sp-wrap">
        <h1 className="sp-h">STORE</h1>
        <p className="sp-sub">{SUBS[tab]}</p>

        <div className="sp-tabs" role="tablist" aria-label="Store">
          {TABS.map(([id, label]) => (
            <button key={id} type="button" role="tab" aria-selected={tab === id} className={`sp-tab${tab === id ? ' on' : ''}`} onClick={() => setTab(id)}>{label}</button>
          ))}
        </div>

        {tab === 'buy' ? (
          <>
            <p className="sp-note"><b>SC Cash won through gameplay can be redeemed.</b></p>
            <p className="sp-note2">Note: Leaving a bonus purchase starts a short cooldown before the discount can be claimed again.</p>
            <h2 className="sp-lim">LIMITED TIME OFFERS</h2>
            <p className="sp-miss">Don’t miss out — these go fast!</p>

            <section className="sp-bundle">
              <span className="sp-left"><i />ONLY 3 LEFT</span>
              <h3 className="sp-bt">DAILY BONUS BUNDLE</h3>
              <div className="sp-time">
                {time.map(([l, v]) => <div key={l}><b>{v}</b><small>{l.toUpperCase()}</small></div>)}
              </div>
              <ul className="sp-list">
                {BUNDLE.map((p, i) => (
                  <li className={`sp-pack${p.hot ? ' hot' : ''}`} key={p.price}>
                    {p.tag ? <span className="sp-tag">{p.tag}</span> : null}
                    <div className="sp-coins" style={{ '--n': i }}>
                      <img src="/assets/store/coin-sc.webp" alt="" />
                      <img src="/assets/store/coin-gc.webp" alt="" />
                    </div>
                    <div className="sp-amt">
                      <b>{p.gc} <small>GC</small></b>
                      <span className="sp-free">{p.free}</span>
                    </div>
                    <a className="sp-buy" href="/register">{p.price}</a>
                  </li>
                ))}
              </ul>
            </section>
          </>
        ) : null}

        {tab === 'redeem' ? (
          <section className="sp-rd">
            <h3 className="sp-rd-t">Complete your profile first</h3>
            <p className="sp-rd-s">Add your last name and zip code in Settings before starting document verification.</p>
            <a className="sp-rd-btn" href="/settings">Go to Profile Settings</a>
            <a className="sp-rd-link" href="/settings#verification">Open document verification in Settings</a>
          </section>
        ) : null}

        {tab === 'bonus' ? (
          <section className="sp-bn">
            <h2 className="sp-lim">UNLOCK YOUR BONUS</h2>
            <p className="sp-miss">Enter your promo code to claim free coins, entries, and exclusive rewards</p>
            <form className="sp-bn-form" onSubmit={applyCode}>
              <input className="sp-bn-in" value={code} onChange={(e) => { setCode(e.target.value); setMsg(''); }} placeholder="Enter your promo code here" aria-label="Promo code" />
              <button type="submit" className="sp-bn-btn">Apply Promo Code</button>
              {msg ? <p className="sp-bn-msg" role="status">{msg}</p> : null}
            </form>
            <ul className="sp-rw">
              {REWARDS.map(([label, icon]) => <li key={label}>{icon}<b>{label}</b></li>)}
            </ul>
            <div className="sp-how">
              <b>How it works:</b>
              <ol>{STEPS.map((s) => <li key={s}>{s}</li>)}</ol>
            </div>
          </section>
        ) : null}
      </div>
    </PageShell>
  );
}
