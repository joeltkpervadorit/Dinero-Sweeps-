import RedeemIcon from '@/components/redeem-page/components/RedeemIcon.jsx';
import { LOGIN_HREF } from '@/components/redeem-page/lib/redeem.js';

/* Wallet card: redeemable SC (RSC) as the hero number with total and playable SC beneath. Balances are not loaded on
   this page (UI only), so values read "—" with a log-in prompt. */
export default function BalanceCard() {
  return (
    <section className="rd-bal" aria-labelledby="rd-bal-l">
      <i className="rd-bal-sh" aria-hidden="true" />
      <div className="rd-bal-top">
        <span className="rd-bal-k" id="rd-bal-l">Redeemable balance</span>
      </div>
      <div className="rd-bal-main">
        <img className="rd-bal-coin" src="/assets/store/coin-sc.webp" alt="" width="96" height="96" />
        <p className="rd-bal-v"><b>—</b><span>RSC</span></p>
      </div>
      <dl className="rd-bal-dl">
        <div><dt>Total SC</dt><dd>—</dd></div>
        <div><dt>Playable SC</dt><dd>—</dd></div>
      </dl>
      <p className="rd-bal-acct">
        <RedeemIcon name="lock" /><span>Log in to see your balance</span>
        <a className="rd-bal-in" href={LOGIN_HREF}>Log in</a>
      </p>
    </section>
  );
}
