import Link from 'next/link';
import ArcadeIcon from '@/components/arcade/components/ArcadeIcon.jsx';
import { authRoutes } from '@/components/site/platforms.js';

const NAV = [
  ['Home', '/'],
  ['Arcade', '/arcade'],
  ['Platforms', '/platforms'],
  ['Stores', '/stores'],
  ['Blog', '/blog'],
  ['About', '/about-us'],
];

/* Sticky glass header shared by the inner pages: the landing header styles (.hd / .logo / .hda) with page links
   in the middle (desktop) and the guest actions (Log in, Sign Up) on the right. `current` is the active path. */
export default function SiteNavHeader({ current }) {
  const auth = authRoutes(current);
  return (
    <header className="hd ar-hd">
      <Link className="logo" href="/" aria-label="Dinero Sweeps home"><img src="/assets/logo-neon.png" alt="Dinero Sweeps" width={440} height={304} /></Link>
      <nav className="ar-pn" aria-label="Main">
        {NAV.map(([label, href]) => (
          <Link key={href} href={href} aria-current={href === current ? 'page' : undefined}>{label}</Link>
        ))}
      </nav>
      <div className="hda">
        <a className="hdl" href={auth.login}><span className="hdu"><ArcadeIcon name="user" /></span>Log in</a>
        <a className="btn sm ar-hd-su" href={auth.signup}>Sign Up</a>
      </div>
    </header>
  );
}
