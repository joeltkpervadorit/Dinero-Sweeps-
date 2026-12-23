'use client';

import { useEffect, useRef } from 'react';

const games = [
  ['Fruits And Bells', 'CT Interactive', 'sweet-bonanza.webp'],
  ['Genius Miner', 'KAGaming2', 'pirate-treasure.webp'],
  ['Astro Rift Bonanza', 'Bona', 'olympus-strike.webp'],
  ["Cash'n Fruits 100", '1spin4win', 'cash-machine-slot.webp'],
  ["Luck'n'Power", '1spin4win', 'golden-queen.webp'],
  ['Budai Reels', 'Evoplay', 'lucky-fortune.webp'],
  ['Thor Power Link', 'Fugaso Sweep', 'blue-dragon-777.webp'],
  ['Coin Fusion', 'Mancala', 'wild-west-slots.webp'],
];
const pays = ['pay-visa.webp', 'pay-mastercard.webp', 'pay-google-pay.webp'];

export default function HowToPlay() {
  const ref = useRef(null);

  useEffect(() => {
    const root = ref.current;
    const items = Array.from(root.querySelectorAll('.hp-step'));
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { threshold: 0.2 });
    items.forEach((el) => io.observe(el));
    // Bulbs light up as the reading point passes each step number.
    const list = root.querySelector('.hp-list');
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const lightUp = () => {
      const mark = window.innerHeight * 0.7;
      items.forEach((s) => {
        const r = s.querySelector('.hp-n').getBoundingClientRect();
        s.classList.toggle('lit', r.top + r.height / 2 < mark);
      });
    };

    // Dangling pull cord: damped pendulum + spring pull, idle sway, scroll nudges, drag to pull.
    const pivot = root.querySelector('.hp-pivot');
    const tail = root.querySelector('.hp-tail');
    const knob = root.querySelector('.hp-knob');
    let a = 0, v = 0, p = 0, pv = 0, drag = null, last = 0, t = 0, lastY = window.scrollY, raf = 0, visible = false;
    const tick = (now) => {
      raf = 0;
      const dt = Math.min(0.033, last ? (now - last) / 1000 : 0.016);
      last = now; t += dt;
      if (!drag) {
        v += (-38 * a - 2.2 * v) * dt; a += v * dt;
        pv += (-260 * p - 14 * pv) * dt; p += pv * dt;
      }
      const sway = reduce || drag ? 0 : Math.sin(t * 1.7) * 3.5;
      tail.style.setProperty('--a', `${(a + sway).toFixed(2)}deg`);
      tail.style.setProperty('--pull', `${Math.max(-6, p).toFixed(1)}px`);
      if (visible || drag || Math.abs(v) > 0.05 || Math.abs(p) > 0.1) raf = requestAnimationFrame(tick);
      else last = 0;
    };
    const kick = () => { if (!raf) raf = requestAnimationFrame(tick); };
    const onDown = (e) => {
      e.preventDefault();
      knob.setPointerCapture(e.pointerId);
      const len = parseFloat(getComputedStyle(tail).getPropertyValue('--len')) || 58;
      drag = { len, x: e.clientX, vx: 0 };
      tail.classList.add('grab');
      kick();
    };
    const onMove = (e) => {
      if (!drag) return;
      const o = pivot.getBoundingClientRect();
      const dx = e.clientX - o.left, dy = Math.max(1, e.clientY - o.top);
      a = Math.max(-60, Math.min(60, (-Math.atan2(dx, dy) * 180) / Math.PI));
      p = Math.max(0, Math.min(40, Math.hypot(dx, dy) - drag.len - 15));
      drag.vx = e.clientX - drag.x; drag.x = e.clientX;
    };
    const onUp = () => {
      if (!drag) return;
      v = -drag.vx * 8; pv = 0;
      drag = null;
      tail.classList.remove('grab');
      kick();
    };
    knob.addEventListener('pointerdown', onDown);
    knob.addEventListener('pointermove', onMove);
    knob.addEventListener('pointerup', onUp);
    knob.addEventListener('pointercancel', onUp);

    const onScroll = () => {
      lightUp();
      const y = window.scrollY, d = y - lastY; lastY = y;
      if (!reduce && !drag) { v += Math.max(-40, Math.min(40, d * 1.4)); kick(); }
    };
    const vis = new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible) kick(); });
    vis.observe(list);
    lightUp();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', lightUp);
    return () => {
      io.disconnect(); vis.disconnect(); cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', lightUp);
      knob.removeEventListener('pointerdown', onDown); knob.removeEventListener('pointermove', onMove);
      knob.removeEventListener('pointerup', onUp); knob.removeEventListener('pointercancel', onUp);
    };
  }, []);

  return (
    <section className="sec wrap hp" id="how-to-play" aria-label="How to Play" ref={ref}>
      <div className="sh">
        <span className="kick">3 easy steps</span>
        <h2 className="h2 rv"><span className="ln"><i>How to play</i></span><span className="ln"><i>in <em>3 easy steps</em></i></span></h2>
      </div>

      <ol className="hp-list">
        <li className="hp-rail" aria-hidden="true">
          <i className="hp-pivot"><i className="hp-tail"><i className="hp-tail-cord" /><i className="hp-knob" /></i></i>
        </li>
        <li className="hp-step" style={{ '--d': '0ms' }}>
          <span className="hp-n"><b>1</b></span>
          <div className="hp-card">
            <h3 className="hp-t">Sign Up &amp; Get:</h3>
            <ul className="hp-rw">
              <li><img src="/assets/store/coin-gc.webp" alt="" width="30" height="30" /><b className="gold">10,000</b><small className="gold">(Gold Coins)</small></li>
              <li><img src="/assets/store/coin-sc.webp" alt="" width="30" height="30" /><b className="grn">1</b><small className="grn">(Sweepstakes Coins)</small></li>
              <li><img src="/assets/prop-gift-box.webp" alt="" width="30" height="30" /><b className="red">+131% BONUS</b><small>(On 1st Purchase)</small></li>
            </ul>
            <a className="hp-btn" href="#lobby">Claim Now</a>
          </div>
        </li>

        <li className="hp-step" style={{ '--d': '120ms' }}>
          <span className="hp-n"><b>2</b></span>
          <div className="hp-card">
            <h3 className="hp-t">Play Slots, Fish, Tables, and More!</h3>
            <p className="hp-p">Use <b className="gold">Gold Coins (GC)</b> for fun or <b className="grn">Sweepstakes Coins (SC)</b> to win real cash prizes.</p>
            <div className="hp-games">
              {games.map(([title, provider, img], i) => (
                <a className="hp-g" href="#lobby" key={title} style={{ '--g': `${i * 70}ms` }} aria-label={`${title} by ${provider}`}>
                  <img src={`/assets/${img}`} alt="" loading="lazy" decoding="async" />
                  <span><b>{title}</b><small>{provider}</small></span>
                </a>
              ))}
            </div>
          </div>
        </li>

        <li className="hp-step" style={{ '--d': '240ms' }}>
          <span className="hp-n"><b>3</b></span>
          <div className="hp-card">
            <h3 className="hp-t">Redeem Your <b className="grn">SC</b> Instantly</h3>
            <p className="hp-p">Debit card: typically 20 minutes and ACH: 1–3 business days</p>
            <div className="hp-pay">
              {pays.map((p) => <span key={p}><img src={`/assets/${p}`} alt="" loading="lazy" /></span>)}
            </div>
          </div>
        </li>
      </ol>
    </section>
  );
}
