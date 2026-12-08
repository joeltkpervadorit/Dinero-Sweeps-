'use client';

import { useEffect, useRef, useState } from 'react';
import heroSlides from '@/components/landing-page/sections/heroSlides.js';
import QuickActions from '@/components/landing-page/components/QuickActions.jsx';
import HeroCoins from '@/components/landing-page/components/HeroCoins.jsx';

const N = heroSlides.length;
const arrow = <svg className="ic" viewBox="0 0 24 24" aria-hidden="true"><use href="#i-arrow" /></svg>;

export default function Hero() {
  const [cur, setCur] = useState(0);
  const [moved, setMoved] = useState(false);
  const [hover, setHover] = useState(false);
  const [away, setAway] = useState(false);
  const ref = useRef(null);
  const swipe = useRef(null);
  const go = (n) => { setMoved(true); setCur((n + N) % N); };

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setAway(!e.isIntersecting || document.hidden));
    io.observe(ref.current);
    const vis = () => setAway(document.hidden);
    document.addEventListener('visibilitychange', vis);
    return () => { io.disconnect(); document.removeEventListener('visibilitychange', vis); };
  }, []);

  const onDown = (e) => { swipe.current = { x: e.clientX, y: e.clientY }; };
  const onUp = (e) => {
    const s = swipe.current; swipe.current = null;
    if (!s) return;
    const dx = e.clientX - s.x, dy = e.clientY - s.y;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.4) go(cur + (dx < 0 ? 1 : -1));
  };
  const sl = heroSlides[cur];

  return (
    <div className="top">
      <input type="checkbox" id="wbx" className="tg" aria-label="Show welcome bonus" />
      <section
        className={`hx${hover || away ? ' paused' : ''}`}
        aria-labelledby="hx-h"
        aria-roledescription="carousel"
        ref={ref}
        onPointerEnter={(e) => e.pointerType === 'mouse' && setHover(true)}
        onPointerLeave={() => setHover(false)}
        onPointerDown={onDown}
        onPointerUp={onUp}
      >
        <div className="hx-bg" aria-hidden="true">
          <div className="hx-art">
            {heroSlides.map((x, i) => (
              <div className={`hx-sl${x.fit === 'contain' ? ' ct' : ''}${i === cur ? ' on' : ''}`} key={x.img} style={{ '--p': x.pos, '--pd': x.posD }}>
                <img className="hx-img" src={x.img} alt="" loading={i ? 'lazy' : 'eager'} fetchPriority={i ? 'low' : 'high'} draggable="false" />
              </div>
            ))}
          </div>
          {moved && <i className="hx-flash" key={`f${cur}`} />}
          <div className="hx-smk"><i className="s1" /><i className="s2" /><i className="s3" /></div>
          <div className="hx-shade" />
        </div>
        <HeroCoins />
        <div className="hx-fx" aria-hidden="true"><span className="cn k1"><img src="/assets/prop-crown-coin.webp" alt="" /></span><span className="cn k2"><img src="/assets/prop-crown-coin.webp" alt="" /></span><span className="cn k3"><img src="/assets/prop-crown-coin.webp" alt="" /></span></div>
        <div className="hx-c">
          <h1 id="hx-h" className="sr">Dinero Sweeps game lobby</h1>
          <div className={`hx-sw${moved ? ' chg' : ''}`} key={cur} aria-live={hover ? 'polite' : 'off'}>
            <span className="hx-eb">{sl.eyebrow}</span>
            <p className="hx-t">
              {sl.title.map((t) => <span className="ln" key={t}><i>{t}</i></span>)}
              <span className="ln"><i><em>{sl.accent}</em></i></span>
            </p>
            <p className="hx-s">{sl.text}</p>
            <div className="hx-cta">
              <a className="btn hx-su" href={sl.cta[1]}>{sl.cta[0]} {arrow}</a>
              {sl.cta2 && <a className="btn gh hx-li" href={sl.cta2[1]}>{sl.cta2[0]}</a>}
            </div>
          </div>
          <div className="hx-nav">
            <button type="button" className="hx-ar prev" onClick={() => go(cur - 1)} aria-label="Previous slide">{arrow}</button>
            <div className="hx-dots" role="tablist" aria-label="Hero slides">
              {heroSlides.map((x, i) => (
                <button type="button" role="tab" key={x.img} className={`hx-dot${i === cur ? ' on' : ''}`} aria-selected={i === cur} aria-label={`Slide ${i + 1}: ${x.eyebrow}`} onClick={() => go(i)}>
                  {i === cur && <i className="hx-pg" key={cur} onAnimationEnd={() => go(cur + 1)} />}
                </button>
              ))}
            </div>
            <button type="button" className="hx-ar" onClick={() => go(cur + 1)} aria-label="Next slide">{arrow}</button>
            <span className="hx-ct" aria-hidden="true"><b>0{cur + 1}</b> / 0{N}</span>
          </div>
          <label className="hx-bn" htmlFor="wbx"><img src="/assets/prop-gift-box.webp" alt="" width="52" height="52" /><span className="hx-bd" aria-hidden="true" /><span className="hx-bw"><span className="hx-bt">Welcome rewards</span><span className="hx-bv">Sign Up &amp; KYC bonus</span></span><span className="hx-bg2"><svg className="ic" viewBox="0 0 24 24" aria-hidden="true"><use href="#i-arrow" /></svg></span></label>
          <p className="hx-18"><img src="/assets/badge-18plus.webp" alt="" /><span>No purchase required to participate in the sweepstakes. Void where prohibited by law. 18+ only.</span></p>
        </div>
      </section>
      <QuickActions />
      <label className="wbo" htmlFor="wbx" aria-hidden="true" />
      <div className="wb" role="dialog" aria-label="Welcome Bonus">
        <label className="wbc" htmlFor="wbx" aria-label="Close"><svg className="ic" viewBox="0 0 24 24" aria-hidden="true"><use href="#i-x" /></svg></label>
        <span className="kick">Welcome bonus</span>
        <p className="wbk">WELCOME REWARDS</p>
        <p className="wbv">Start your journey with exclusive welcome rewards.</p>
        <ul className="wbl">
          <li><svg className="ic" viewBox="0 0 24 24" aria-hidden="true"><use href="#i-check" /></svg> Sign Up reward: amount to be confirmed</li>
          <li><svg className="ic" viewBox="0 0 24 24" aria-hidden="true"><use href="#i-check" /></svg> KYC Verification reward: amount to be confirmed</li>
        </ul>
        <a className="btn" href="#lobby">Browse games</a>
      </div>
    </div>
  );
}
