
import Link from 'next/link';

export default function SiteHeader() {
  return (
    <header className="hd">
      <Link className="logo" href="/" aria-label="Dinero Sweeps home"><img src="/assets/logo-neon.png" alt="Dinero Sweeps" width={460} height={316} /></Link>
      <span className="hd-act" aria-hidden="true">Wish <b className="hd-n">1</b> of 3 · <span className="hd-w">Play</span></span>
      <nav className="hda" aria-label="Game lobby">
        <a className="hdl" href="#login"><span className="hdu"><svg className="ic" viewBox="0 0 24 24" aria-hidden="true"><use href="#i-user" /></svg></span>Log in</a>
        <a className="btn sm" href="#signup">Sign up</a>
      </nav>
      <div className="meter" aria-hidden="true"><i><b /></i><i><b /></i><i><b /></i></div>
    </header>
  );
}
