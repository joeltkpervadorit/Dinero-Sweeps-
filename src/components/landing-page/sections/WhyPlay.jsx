'use client';

import { useEffect, useRef } from 'react';

const cards = [
  {
    cls: 'c1',
    title: [['Free', 'hl'], [' to Play']],
    body: ['Enjoy Casino-Style Entertainment Anytime - No Purchase Required. Log In Daily - Get Rewards And Play Games, Just For Fun.'],
    img: '/assets/icon-free-to-play.webp',
  },
  {
    cls: 'c2',
    title: [['3,000+ Games', 'hl'], [' & Weekly New Releases']],
    body: ["Explore Thousands Of Slots, Table Games, And Fish Tables, With Fresh Releases Dropping Every Week. There's Always Something New To Try."],
    img: '/assets/icon-weekly-releases.webp',
  },
  {
    cls: 'c3',
    title: [['Trusted by '], ['10,000+ Players', 'hl']],
    body: ['Join A Growing Community Of Players Who Choose Dinero Sweeps For Smooth Gameplay, Fair Play, And Reliable Support.'],
    img: '/assets/icon-trusted.webp',
  },
  {
    cls: 'c4',
    title: [['Spin', 'hl'], [' the Wheel']],
    body: ['Come Back Every Day For A Free Spin - No Purchase Needed. Every Spin Is A Chance To Boost Your Rewards.'],
    wheel: true,
  },
  {
    cls: 'c5',
    title: [['Refer', 'plain'], [' & Earn', 'hl']],
    body: ['Invite Your Friends To Join Dinero Sweeps And Earn Exciting Rewards When They Sign Up And Play. The More You Refer, The More You Earn.'],
    img: '/assets/icon-refer-earn.webp',
  },
  {
    cls: 'c6',
    title: [['Unlock More Ways to '], ['Enjoy at Dinero Sweeps', 'cy']],
    body: [
      'Every Visit Brings New Opportunities To Enjoy Exclusive Perks. Explore Promotions Designed To Keep Things Exciting - From Bundle Offers And Daily Login Rewards To Spin-The-Wheel Surprises, Challenges, Referral Rewards, And VIP Benefits.',
      'Discover More Ways To Enhance Your Dinero Sweeps Experience And Unlock Rewards Every Time You Play.',
    ],
    btn: ['Explore All Promotions', '#promotions'],
    img: '/assets/promo-chest-rewards.webp',
    wide: true,
  },
  {
    cls: 'c7',
    title: [['Your '], ['Tournament Adventure', 'hl'], [' Awaits']],
    body: [
      'Join Exciting Tournaments, Challenge Fellow Players, Climb The Leaderboards, And Prove Your Skills For A Chance To Unlock Exclusive Rewards.',
      'Every Tournament Brings A New Opportunity To Compete, Celebrate Your Wins, And Chase Your Spot Among The Top Players. Are You Ready To Take The Challenge?',
    ],
    btn: ['Join The Tournament', '#promotions'],
    img: '/assets/promo-tournament-podium.webp',
    wide: true,
  },
];

export default function WhyPlay() {
  const ref = useRef(null);

  useEffect(() => {
    const items = Array.from(ref.current.querySelectorAll('.wc'));
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
      });
    }, { threshold: 0.18 });
    items.forEach((el) => io.observe(el));

    // Card stack: each card sticks under the header; as the next one slides over it, it shrinks back and dims.
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let raf = 0;
    const stack = () => {
      raf = 0;
      items.forEach((el, i) => {
        const next = items[i + 1];
        if (!next || reduce) return;
        const r = el.getBoundingClientRect();
        const p = Math.min(1, Math.max(0, 1 - (next.getBoundingClientRect().top - r.top) / r.height));
        el.style.setProperty('--s', (1 - p * 0.08).toFixed(4));
        el.style.setProperty('--b', (1 - p * 0.45).toFixed(4));
      });
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(stack); };
    stack();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => { io.disconnect(); cancelAnimationFrame(raf); window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onScroll); };
  }, []);

  return (
    <section className="sec wrap whc" aria-label="Why Play at Dinero Sweeps?" ref={ref}>
      <div className="sh">
        <span className="kick">Why play at Dinero Sweeps</span>
        <h2 className="h2 rv"><span className="ln"><i>Why play at</i></span><span className="ln"><i><em>Dinero Sweeps?</em></i></span></h2>
      </div>
      <div className="wcs stk">
        {cards.map((c, i) => (
          <article className={`wc ${c.cls}${c.noim ? ' noim' : ''}${c.wide ? ' wide' : ''}`} key={c.cls} style={{ '--i': i % 2, '--k': i }}>
            <div className="wc-tx">
              <h3 className="wc-h">
                {c.title.map(([text, kind], k) => <span key={k} className={kind && kind !== 'plain' ? kind : undefined}>{text}</span>)}
              </h3>
              {c.body.map((p) => <p key={p.slice(0, 24)}>{p}</p>)}
              {c.btn && <a className="wc-btn" href={c.btn[1]}>{c.btn[0]}</a>}
            </div>
            {!c.noim && (
              <div className="wc-im" aria-hidden="true">
                {c.wheel
                  ? <span className="wc-wh"><img className="whl" src="/assets/icon-spin-wheel-wheel.webp" alt="" width="320" height="320" /><img src="/assets/icon-spin-wheel-pointer.webp" alt="" width="320" height="320" /></span>
                  : <img src={c.img} alt="" width={c.wide ? 720 : 280} height={c.wide ? 540 : 280} loading="lazy" decoding="async" />}
              </div>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}
