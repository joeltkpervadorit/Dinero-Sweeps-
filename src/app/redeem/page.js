import RedeemShell from '@/components/redeem-page/RedeemShell.jsx';

export const metadata = {
  title: 'Redeem | Dinero Sweeps',
  description: 'Withdraw your redeemable SC.',
  robots: { index: false, follow: false },
  openGraph: { title: 'Redeem | Dinero Sweeps' },
  twitter: { title: 'Redeem | Dinero Sweeps' },
};

export default function RedeemPage() {
  return <RedeemShell />;
}
