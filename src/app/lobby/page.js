import LobbyShell from '@/components/lobby-page/LobbyShell.jsx';

export const metadata = {
  title: 'Lobby | Dinero Sweeps',
  description: 'Your Dinero Sweeps game lobby.',
  robots: { index: false, follow: false },
  openGraph: { title: 'Lobby | Dinero Sweeps' },
  twitter: { title: 'Lobby | Dinero Sweeps' },
};

export default function LobbyPage() {
  return <LobbyShell />;
}
