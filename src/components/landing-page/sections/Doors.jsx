'use client';

import { useEffect, useRef } from 'react';

const doors = [
  ['cta-welcome', 'Genie with a magical welcome gift box', 'First time at', 'Dinero Sweeps?', 'Jump in and claim your welcome rewards.', 'Start Playing', '#lobby'],
  ['cta-daily-rewards', 'Genie celebrating daily rewards with a calendar and chest', 'Fresh rewards', 'every day!', 'Come back daily and unlock your bonus.', 'Check In Now'],
  ['cta-tournament', 'Genie with a golden trophy in a tournament arena', 'Tournament', 'glory awaits!', 'Compete, climb the ranks and go for the biggest wins.', 'Join The Fun'],
];

export default function Doors() {
  const ref = useRef(null);

  useEffect(() => {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { threshold: 0.25 });
    ref.current.querySelectorAll('.dr').forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <section className="sec wrap" aria-label="What's Waiting For You?" ref={ref} style={{ paddingTop: '24px' }}>
      <div className="sh">
        <span className="kick">What’s waiting for you?</span>
        <h2 className="h2 rv"><span className="ln"><i>What’s waiting</i></span><span className="ln"><i><em>for you?</em></i></span></h2>
      </div>
      <div className="dr-list">
        {doors.map(([img, alt, lead, em, body, cta, href], i) => (
          <article className="dr" key={img} style={{ '--i': i }}>
            <div className="dr-art"><img src={`/assets/${img}.webp`} alt={alt} loading="lazy" decoding="async" /></div>
            <div className="dr-tx">
              <span className="dr-n">Door 0{i + 1}</span>
              <h3 className="h3">{lead} <em>{em}</em></h3>
              <p>{body}</p>
              {href ? <a className="btn sm" href={href}>{cta}</a> : <span className="btn sm" aria-disabled="true">{cta}</span>}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
