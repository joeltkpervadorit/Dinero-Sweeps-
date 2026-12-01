'use client';

import '@/components/redeem-page/styles/redeem.css';
import PageShell from '@/components/site/PageShell.jsx';
import RedeemHeader from '@/components/redeem-page/sections/RedeemHeader.jsx';
import BalanceCard from '@/components/redeem-page/sections/BalanceCard.jsx';
import RedeemInfo from '@/components/redeem-page/sections/RedeemInfo.jsx';
import RedeemForm from '@/components/redeem-page/flows/RedeemForm.jsx';

/* /redeem — UI only (no API calls). Shows the redeem layout: header, balance card (values shown once the player is
   logged in to the main app), the card / bank redeem form and the redeem rules. Account actions hand off to log in. */
export default function RedeemShell() {
  return (
    <PageShell current="/redeem" className="rd">
      <div className="ar-wrap rd-wrap">
        <RedeemHeader />
        {/* Phones: balance → form → info. From 1000px: balance + info on the left, form on the right. */}
        <div className="rd-grid">
          <div className="rd-a-bal"><BalanceCard /></div>
          <div className="rd-a-main"><RedeemForm /></div>
          <div className="rd-a-info"><RedeemInfo /></div>
        </div>
      </div>
    </PageShell>
  );
}
