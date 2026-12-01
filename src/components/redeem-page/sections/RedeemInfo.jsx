import RedeemIcon from '@/components/redeem-page/components/RedeemIcon.jsx';
import { HISTORY_HREF, SUPPORT_HREF } from '@/components/redeem-page/lib/redeem.js';

/* "Before you redeem": rules the live app states (redeemable SC only, one-time document verification, card & bank
   processing time). */
const ITEMS = [
  { icon: 'wallet', t: 'Redeemable SC only', s: 'Only your Redeemable SC (RSC) balance can be withdrawn.' },
  { icon: 'shield', t: 'Verified accounts', s: 'Document verification is completed once before you can redeem. This helps keep your account secure.' },
  { icon: 'clock', t: 'Card & bank payouts', s: 'Once submitted, the amount is deducted and you receive it in your account within a few hours.' },
];

export default function RedeemInfo() {
  return (
    <section className="rd-info" aria-labelledby="rd-info-t">
      <h2 className="rd-info-t" id="rd-info-t">Before you redeem</h2>
      <ul className="rd-info-l">
        {ITEMS.map((it) => (
          <li key={it.t}>
            <span className="rd-info-i" aria-hidden="true"><RedeemIcon name={it.icon} /></span>
            <span><b>{it.t}</b>{it.s}</span>
          </li>
        ))}
      </ul>
      <div className="rd-info-a">
        <a href={HISTORY_HREF}><RedeemIcon name="history" />Transaction history</a>
        <a href={SUPPORT_HREF}><RedeemIcon name="help" />Get help</a>
      </div>
    </section>
  );
}
