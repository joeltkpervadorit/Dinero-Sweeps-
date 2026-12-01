import Link from 'next/link';
import RedeemIcon from '@/components/redeem-page/components/RedeemIcon.jsx';

/* Compact page header (live AppPageHeader: title, subtitle, back → /). */
export default function RedeemHeader() {
  return (
    <header className="rd-head">
      <Link className="rd-back" href="/" aria-label="Back to home"><RedeemIcon name="back" /></Link>
      <div className="rd-head-c">
        <h1 className="rd-h1">Redeem</h1>
        <p className="rd-sub">Withdraw your redeemable SC</p>
      </div>
    </header>
  );
}
