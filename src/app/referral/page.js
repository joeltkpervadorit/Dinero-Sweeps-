import ReferralPage from '@/components/referral-page/ReferralPage.jsx';

export const metadata = {
  title: 'Refer a Friend | Dinero Sweeps',
  description: 'Invite friends and earn Gold Coins and Sweepstakes Coins.',
  robots: { index: false, follow: false },
  openGraph: { title: 'Refer a Friend | Dinero Sweeps' },
  twitter: { title: 'Refer a Friend | Dinero Sweeps' },
};

export default function Referral() {
  return <ReferralPage />;
}
