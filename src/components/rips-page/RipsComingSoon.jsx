import Link from 'next/link';
import PageShell from '@/components/site/PageShell.jsx';
import ArcadeIcon from '@/components/arcade/components/ArcadeIcon.jsx';
import '@/components/rips-page/rips.css';

/* /rips — placeholder until Rips content is confirmed. Deliberately says nothing about what Rips will do. */
export default function RipsComingSoon() {
  return (
    <PageShell current="/rips" className="rp">
      <div className="ar-wrap">
        <section className="rp-card" aria-labelledby="rp-t">
          <span className="rp-badge" aria-hidden="true">
            <i className="rp-ring" />
            <ArcadeIcon name="rips" className="rp-ic" />
          </span>
          <p className="kick">Coming soon</p>
          <h1 id="rp-t" className="h2 rp-t">Rips is <em>on its way</em></h1>
          <p className="lead rp-lead">We&apos;re putting the finishing touches on Rips. Check back soon. In the meantime, the casino and arcade are open.</p>
          <div className="rp-cta">
            <Link className="btn" href="/">Back to Casino <ArcadeIcon name="arrow" /></Link>
            <Link className="btn gh" href="/platforms">Go to Arcade</Link>
          </div>
        </section>
      </div>
    </PageShell>
  );
}
