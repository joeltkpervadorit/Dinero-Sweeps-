'use client';

import { useEffect, useRef } from 'react';

const cards = [
  ['icon-fast-redemptions.webp', 'Fast & Secure', 'Redemptions', 'Quick, safe and hassle-free redemptions through trusted payment providers. Methods and timing to be confirmed.'],
  ['icon-support-247.webp', '24/7', 'Support', 'Have a question or need help? Our team is always just a message away. Hours to be confirmed.'],
  ['icon-privacy-security.webp', 'Privacy &', 'Security', 'Your privacy matters. We use security measures to keep your personal information safe.'],
  ['icon-vip-perks.webp', 'VIP Perks &', 'Rewards', 'Unlock special bonuses and priority benefits as you play. Loyal players get extra value.'],
];

export default function TrustFeatures() {
  const ref = useRef(null);

  useEffect(() => {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { threshold: 0.15 });
    ref.current.querySelectorAll('.tf-card').forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <section className="sec wrap" aria-label="Why Players Choose Us" ref={ref}>
      <div className="sh">
        <span className="kick">Why players choose us</span>
        <h2 className="h2 rv"><span className="ln"><i>Why players</i></span><span className="ln"><i><em>choose us.</em></i></span></h2>
      </div>
      <div className="tf-grid">
        {cards.map(([img, lead, em, body], i) => (
          <article className="tf-card" key={em} style={{ '--i': i }}>
            <div className="tf-art" aria-hidden="true"><img src={`/assets/${img}`} alt="" width="280" height="280" loading="lazy" decoding="async" /></div>
            <h3 className="h3">{lead} <em>{em}</em></h3>
            <p>{body}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
