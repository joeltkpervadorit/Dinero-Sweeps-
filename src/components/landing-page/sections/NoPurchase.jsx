'use client';

import { useEffect, useRef } from 'react';

const SYMBOLS = ['BAR', '★', '◆', '7', 'BAR', '◆', '★', 'BAR', '◆', '★', 'BAR', '7'];
const SPIN_MS = 2300; // matches the slowest reel in CSS
const EVERY_MS = 6000;

const GC = '/assets/store/coin-gc.webp';
const SC = '/assets/store/coin-sc.webp';
// Deterministic pseudo-random so server and client render the same markup.
const rnd = (n) => { const x = Math.sin(n * 99.13) * 43758.5453; return x - Math.floor(x); };
const BURST = Array.from({ length: 22 }, (_, i) => ({
  src: i % 3 === 0 ? SC : GC,
  dx: Math.round((rnd(i + 1) - 0.5) * 520),
  up: -Math.round(120 + rnd(i + 7) * 190),
  rot: Math.round((rnd(i + 3) - 0.5) * 1080),
  dl: Math.round(rnd(i + 11) * 260),
  sz: Math.round(22 + rnd(i + 5) * 22),
}));
const RAIN = Array.from({ length: 12 }, (_, i) => ({
  src: i % 3 === 1 ? SC : GC,
  x: Math.round(4 + rnd(i + 21) * 92),
  sz: Math.round(16 + rnd(i + 31) * 18),
  dl: -(rnd(i + 41) * 8).toFixed(2),
  dur: (5 + rnd(i + 51) * 4).toFixed(2),
}));

export default function NoPurchase() {
  const cardRef = useRef(null);
  const machineRef = useRef(null);
  const spinRef = useRef(() => {});

  useEffect(() => {
    const card = cardRef.current;
    const m = machineRef.current;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let visible = false;
    let timer = 0;
    let winT = 0;
    let busy = false;

    const spin = () => {
      if (busy) return;
      busy = true;
      card.classList.remove('win');
      m.classList.remove('spin');
      void m.offsetWidth; // restart CSS animations
      m.classList.add('spin');
      card.classList.add('puff');
      clearTimeout(winT);
      winT = setTimeout(() => {
        busy = false;
        card.classList.remove('puff');
        card.classList.add('win', 'shown');
        const r = m.getBoundingClientRect();
        window.__genieSmokeBurst?.(r.left + r.width / 2, r.top + r.height * 0.6);
      }, SPIN_MS);
    };
    spinRef.current = spin;

    const loop = () => {
      clearInterval(timer);
      if (!reduce) timer = setInterval(() => { if (visible) spin(); }, EVERY_MS);
    };

    const io = new IntersectionObserver(([e]) => {
      const was = visible;
      visible = e.isIntersecting;
      if (visible && !was) { card.classList.add('in'); spin(); loop(); }
      if (!visible) clearInterval(timer);
    }, { threshold: 0.35 });
    io.observe(card);

    // Scroll-linked drift for smoke, genie and machine.
    let raf = 0;
    const onScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        const r = card.getBoundingClientRect();
        const vh = window.innerHeight;
        const p = Math.min(1, Math.max(0, (vh - r.top) / (vh + r.height)));
        card.style.setProperty('--p', p.toFixed(3));
      });
    };
    if (!reduce) {
      onScroll();
      window.addEventListener('scroll', onScroll, { passive: true });
    }

    return () => {
      io.disconnect();
      clearInterval(timer);
      clearTimeout(winT);
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  return (
    <section className="sec wrap npn" aria-labelledby="npn-h">
      <div className="npn-card" ref={cardRef}>
        <span className="npn-rays" aria-hidden="true" />
        <span className="npn-fog" aria-hidden="true"><i /><i /><i /></span>
        <span className="npn-rain" aria-hidden="true">
          {RAIN.map((r, i) => <img key={i} src={r.src} alt="" loading="lazy" style={{ left: `${r.x}%`, '--sz': `${r.sz}px`, animationDelay: `${r.dl}s`, animationDuration: `${r.dur}s` }} />)}
        </span>
        <img className="npn-coin k6" src="/assets/prop-pink-gem.webp" alt="" aria-hidden="true" loading="lazy" />

        <div className="npn-stage">
          <span className="npn-smoke" aria-hidden="true">{Array.from({ length: 8 }, (_, i) => <i key={i} style={{ '--k': i }} />)}</span>
          <span className="npn-burst" aria-hidden="true">
            {BURST.map((b, i) => <img key={i} src={b.src} alt="" style={{ '--dx': `${b.dx}px`, '--up': `${b.up}px`, '--rot': `${b.rot}deg`, '--dl': `${b.dl}ms`, '--sz': `${b.sz}px` }} />)}
          </span>
          <button type="button" className="npn-slot" ref={machineRef} onClick={() => spinRef.current()} aria-label="Spin the slot machine">
            <span className="npn-top" aria-hidden="true"><i /><i /><i /><i /><i /><i /><i /></span>
            <span className="npn-body">
              <span className="npn-win">
                {[0, 1, 2].map((r) => (
                  <span className="npn-reel" key={r} style={{ '--r': r }}>
                    <span className="npn-strip">
                      {SYMBOLS.map((s, i) => <b key={i} className={s === '7' ? 's7' : s === 'BAR' ? 'sb' : undefined}>{s}</b>)}
                    </span>
                  </span>
                ))}
                <span className="npn-line" aria-hidden="true" />
              </span>
              <span className="npn-base" aria-hidden="true">FREE PLAY</span>
            </span>
            <span className="npn-lever" aria-hidden="true"><i /></span>
          </button>
        </div>

        <h2 className="npn-h" id="npn-h">No Purchase Necessary to Play or Win!</h2>
        <p className="npn-p">
          Jump in, play for free, and enjoy your chance to win exciting rewards! Must be 18+ and physically located in an
          eligible state. Void where prohibited. See <b>Terms &amp; Conditions</b> for details.
        </p>
      </div>
    </section>
  );
}
