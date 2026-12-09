'use client';

import '@/components/referral-page/styles/referral.css';
import { useEffect, useRef, useState } from 'react';
import PageShell from '@/components/site/PageShell.jsx';

// ─────────────────────────────────────────────────────────────────────────────
// DUMMY DATA — no referral API yet. Replace REF_CODE, STATS and FRIENDS with the
// player's real code, totals and referred-friends list once the backend exists.
// ─────────────────────────────────────────────────────────────────────────────
const REF_CODE = 'DINERO-7K2Q9';
const STATS = { invited: 0, scEarned: 0, gcEarned: 0 };
const FRIENDS = [];

const MAX_GC = 400000;
const MAX_SC = 20;

const STEPS = [
  { img: '/assets/icon-refer-earn.webp', title: 'Invite your friends', text: 'Share your unique referral link with friends.' },
  { img: '/assets/prop-gift-box.webp', title: 'They buy a package', text: 'When a referred friend buys any coin package, you earn Gold Coins and Sweep Coins based on their purchase.' },
  { img: '/assets/prop-treasure-chest.webp', title: 'Earn up to 3 times', text: 'You receive these rewards for up to 3 package purchases made by each referred player.' },
];

const fmt = (n) => n.toLocaleString('en-US');

function Coin({ type }) {
  return <img className="rf-coin" src={`/assets/store/coin-${type}.webp`} alt="" width={28} height={28} />;
}

/* Refer a Friend content: invite link (copy / share), how the reward works and the player's referral stats. UI only.
   Used by /referral and by the Referral tab of /account. */
export function ReferralContent() {
  const [link, setLink] = useState(`https://dinerosweeps.com/register?ref=${REF_CODE}`);
  const [copied, setCopied] = useState(false);
  const timer = useRef(0);

  // Build the link from the current origin so it works on staging / localhost too.
  useEffect(() => { setLink(`${window.location.origin}/register?ref=${REF_CODE}`); }, []);
  useEffect(() => () => clearTimeout(timer.current), []);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(link);
    } catch {
      const el = document.getElementById('rf-link');
      el?.select();
      document.execCommand?.('copy');
    }
    setCopied(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setCopied(false), 2000);
  };

  const share = async () => {
    const data = { title: 'Join me on Dinero Sweeps', text: 'Sign up with my link and start playing on Dinero Sweeps!', url: link };
    if (navigator.share) {
      try { await navigator.share(data); } catch { /* cancelled */ }
    } else {
      copy();
    }
  };

  return (
    <div className="rf">
        {/* Hero: art + offer + invite link */}
        <section className="rf-hero" aria-labelledby="rf-offer">
          <div className="rf-art">
            <img src="/lobby/promos/refer-friend.webp" alt="" width={840} height={420} />
          </div>
          <div className="rf-body">
            <h2 id="rf-offer" className="rf-offer">Share the magic, get rewarded</h2>
            <p className="rf-lead">Refer friends and claim your free bonus up to</p>
            <div className="rf-prize">
              <div className="rf-chip gc"><Coin type="gc" /><b>{fmt(MAX_GC)}</b><span>Gold Coins</span></div>
              <span className="rf-amp" aria-hidden="true">+</span>
              <div className="rf-chip sc"><Coin type="sc" /><b>{MAX_SC}</b><span>Sweepstakes Coins</span></div>
            </div>

            <label className="rf-label" htmlFor="rf-link">Your invite link</label>
            <div className="rf-linkbox">
              <input id="rf-link" className="rf-input" value={link} readOnly onFocus={(e) => e.target.select()} />
              <button type="button" className={`rf-copy${copied ? ' ok' : ''}`} onClick={copy} aria-live="polite">
                {copied ? (
                  <><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>Copied!</>
                ) : (
                  <><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="8" y="8" width="12" height="12" rx="2.5" /><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2" /></svg>Copy</>
                )}
              </button>
            </div>
            <div className="rf-actions">
              <button type="button" className="rf-share" onClick={share}>
                <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="18" cy="5" r="3" /><circle cx="6" cy="12" r="3" /><circle cx="18" cy="19" r="3" /><path d="M8.6 13.5l6.8 4M15.4 6.5l-6.8 4" /></svg>
                Share invite
              </button>
              <p className="rf-code">Code: <b>{REF_CODE}</b></p>
            </div>
          </div>
        </section>

        {/* How it works */}
        <section className="rf-sec" aria-labelledby="rf-how">
          <h2 id="rf-how" className="rf-sh">How does it work?</h2>
          <ol className="rf-steps">
            {STEPS.map((s, i) => (
              <li key={s.title} className="rf-step">
                <span className="rf-num" aria-hidden="true">{i + 1}</span>
                <img src={s.img} alt="" width={72} height={72} />
                <div>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        {/* Stats */}
        <section className="rf-sec" aria-labelledby="rf-stats">
          <h2 id="rf-stats" className="rf-sh">Your Statistics</h2>
          <div className="rf-stats">
            <div className="rf-stat">
              <span className="rf-si inv" aria-hidden="true">
                <svg viewBox="0 0 24 24"><circle cx="9" cy="8" r="3.5" /><path d="M2.5 19c.6-3.4 3.2-5.5 6.5-5.5s5.9 2.1 6.5 5.5" /><path d="M16 4.8a3.5 3.5 0 0 1 0 6.4M18 13.8c1.9.7 3.2 2.6 3.5 5.2" /></svg>
              </span>
              <b>{fmt(STATS.invited)}</b>
              <small>Friends Invited</small>
            </div>
            <div className="rf-stat">
              <span className="rf-si"><Coin type="sc" /></span>
              <b>{fmt(STATS.scEarned)}</b>
              <small>SC Reward Earned</small>
            </div>
            <div className="rf-stat">
              <span className="rf-si"><Coin type="gc" /></span>
              <b>{fmt(STATS.gcEarned)}</b>
              <small>GC Reward Earned</small>
            </div>
          </div>

          {FRIENDS.length ? (
            <ul className="rf-friends">
              {FRIENDS.map((f) => (
                <li key={f.name}><span>{f.name}</span><small>{f.purchases}/3 purchases</small><b>+{f.sc} SC</b></li>
              ))}
            </ul>
          ) : (
            <div className="rf-empty">
              <img src="/assets/icon-refer-earn.webp" alt="" width={64} height={64} />
              <p>You haven&apos;t referred anyone yet.</p>
              <span>Share your link to get started.</span>
              <button type="button" className="rf-empty-btn" onClick={copy}>{copied ? 'Link copied!' : 'Copy invite link'}</button>
            </div>
          )}
        </section>
    </div>
  );
}

/* /referral — standalone Refer a Friend page. */
export default function ReferralPage() {
  return (
    <PageShell current="/referral">
      <div className="ar-wrap rf-wrap">
        <header className="rf-head">
          <span className="rf-eyebrow">Referral program</span>
          <h1 className="rf-h">Refer a Friend</h1>
        </header>
        <ReferralContent />
      </div>
    </PageShell>
  );
}
