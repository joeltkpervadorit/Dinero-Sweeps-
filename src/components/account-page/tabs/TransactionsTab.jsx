'use client';

import { useMemo, useState } from 'react';
import AcIcon from '../Icon.jsx';
import { TRANSACTIONS, TX_FILTERS } from '../data.js';

const TYPE_ICON = { purchase: 'arrowDown', redeem: 'arrowUp', bonus: 'gift', referral: 'users' };
const PAGE = 5;
const num = (n) => (n > 0 ? '+' : '') + n.toLocaleString('en-US');

function Coins({ t }) {
  return (
    <span className="ac-tx-coins">
      {t.gc ? <span className="gc"><img src="/assets/store/coin-gc.webp" alt="" width={16} height={16} />{num(t.gc)}</span> : null}
      {t.sc ? <span className={`sc${t.sc < 0 ? ' neg' : ''}`}><img src="/assets/store/coin-sc.webp" alt="" width={16} height={16} />{num(t.sc)}</span> : null}
    </span>
  );
}

export default function TransactionsTab() {
  const [filter, setFilter] = useState('all');
  const [q, setQ] = useState('');
  const [shown, setShown] = useState(PAGE);

  const rows = useMemo(() => {
    const s = q.trim().toLowerCase();
    return TRANSACTIONS.filter((t) => (filter === 'all' || t.type === filter) && (!s || t.title.toLowerCase().includes(s) || t.id.toLowerCase().includes(s)));
  }, [filter, q]);

  const totals = useMemo(() => {
    const ok = TRANSACTIONS.filter((t) => t.status === 'completed');
    return {
      bought: ok.filter((t) => t.type === 'purchase').reduce((a, t) => a + parseFloat(t.amount.slice(1)), 0),
      redeemed: ok.filter((t) => t.type === 'redeem').reduce((a, t) => a + parseFloat(t.amount.slice(1)), 0),
      bonus: ok.filter((t) => t.type === 'bonus' || t.type === 'referral').reduce((a, t) => a + t.sc, 0),
    };
  }, []);

  return (
    <div className="ac-stack">
      <div className="ac-tx-sum">
        <div><small>Total purchased</small><b>${totals.bought.toFixed(2)}</b></div>
        <div><small>Total redeemed</small><b>${totals.redeemed.toFixed(2)}</b></div>
        <div><small>Bonus SC earned</small><b className="sc">{totals.bonus} SC</b></div>
      </div>

      <div className="ac-tx-bar">
        <div className="ac-chips" role="tablist" aria-label="Filter transactions">
          {TX_FILTERS.map(([id, l]) => (
            <button key={id} type="button" role="tab" aria-selected={filter === id} className={filter === id ? 'on' : ''} onClick={() => { setFilter(id); setShown(PAGE); }}>{l}</button>
          ))}
        </div>
        <input className="ac-in ac-search" type="search" placeholder="Search by name or ID" value={q} onChange={(e) => { setQ(e.target.value); setShown(PAGE); }} aria-label="Search transactions" />
      </div>

      {rows.length ? (
        <>
          <ul className="ac-tx">
            {rows.slice(0, shown).map((t) => (
              <li key={t.id} className={`ac-txr ${t.type}`}>
                <span className="ac-txi"><AcIcon name={TYPE_ICON[t.type]} /></span>
                <div className="ac-txm">
                  <b>{t.title}</b>
                  <small>{t.id} · {t.date}</small>
                </div>
                <Coins t={t} />
                <span className="ac-txa">{t.amount}</span>
                <em className={`ac-st ${t.status}`}>{t.status}</em>
              </li>
            ))}
          </ul>
          {shown < rows.length ? <button type="button" className="ac-btn ghost ac-more" onClick={() => setShown((n) => n + PAGE)}>Load more</button> : null}
        </>
      ) : (
        <div className="ac-empty">
          <AcIcon name="history" />
          <p>No transactions found</p>
          <span>Try another filter or search term.</span>
        </div>
      )}
    </div>
  );
}
