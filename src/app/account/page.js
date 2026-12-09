import AccountPage from '@/components/account-page/AccountPage.jsx';

export const metadata = {
  title: 'My Account | Dinero Sweeps',
  description: 'Manage your profile, verification, security and transactions.',
  robots: { index: false, follow: false },
  openGraph: { title: 'My Account | Dinero Sweeps' },
  twitter: { title: 'My Account | Dinero Sweeps' },
};

export default function Account() {
  return <AccountPage />;
}
