'use client';

import { useEffect, useRef } from 'react';

// Placeholder art from our own assets until real game art is supplied.
const games = [
  ['Mega Fishing', 'fish-hunter.webp', 'HOT'],
  ['Dino Shooter', 'blue-dragon-777.webp', 'NEW'],
  ['Fortune Zombie', 'pirate-treasure.webp', null],
  ['Mecha Jaeger', 'olympus-strike.webp', 'HOT'],
  ['Ocean King Jackpot', 'golden-queen.webp', 'JACKPOT'],
  ['Ocean Hunter', 'dragon-tiger.webp', null],
  ['Jackpot Shooter', 'lucky-fortune.webp', 'NEW'],
  ['Lightning Fishooter', 'wild-west-slots.webp', null],
  ['Fortune King Jackpot', 'cash-machine-slot.webp', 'JACKPOT'],
  ['Lucky Shooter', 'sweet-bonanza.webp', null],
  ['Boar Rush', 'dice-deluxe.webp', 'HOT'],
  ['Raging Dragon', 'roulette-royale.webp', null],
];
const N = games.length;
const STEP = 360 / N;

const bubbles = Array.from({ length: 14 }, (_, i) => ({
  left: `${(i * 53) % 100}%`,
  size: `${6 + ((i * 7) % 14)}px`,
  delay: `${-((i * 1.7) % 9)}s`,
  dur: `${7 + ((i * 3) % 6)}s`,
}));

export default function FishingGames() {
  const stageRef = useRef(null);
  const ringRef = useRef(null);
  const nowRef = useRef(null);
  const countRef = useRef(null);
  const api = useRef({});

  useEffect(() => {
    const stage = stageRef.current;
    const ring = ringRef.current;
    const cards = Array.from(ring.children);
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let angle = 0;
    let vel = 0;
    let target = null;
    let radius = 300;
    let visible = false;
    let hover = false;
    let pausedUntil = 0;
    let dragging = false;
    let dragX = 0;
    let moved = 0;
    let lastScroll = window.scrollY;
    let front = -1;
    let last = performance.now();
    let raf = 0;

    const measure = () => {
      const w = cards[0].offsetWidth;
      radius = Math.round((w / 2) / Math.tan(Math.PI / N) + w * 0.18);
      stage.style.setProperty('--r', `${radius}px`);
    };

    const render = () => {
      ring.style.transform = `translateZ(${-radius}px) rotateY(${-angle}deg)`;
      for (let i = 0; i < N; i++) {
        const rel = ((i * STEP - angle) % 360 + 540) % 360 - 180;
        const c = Math.cos((rel * Math.PI) / 180);
        cards[i].style.opacity = String(Math.max(0, 0.15 + 0.85 * c));
      }
      const f = ((Math.round(angle / STEP) % N) + N) % N;
      if (f !== front) {
        if (front >= 0) cards[front].classList.remove('on');
        cards[f].classList.add('on');
        front = f;
        nowRef.current.textContent = games[f][0];
        countRef.current.textContent = `${String(f + 1).padStart(2, '0')} / ${N}`;
      }
    };

    const tick = (now) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      if (!dragging) {
        if (target !== null) {
          angle += (target - angle) * Math.min(1, dt * 9);
          if (Math.abs(target - angle) < 0.05) { angle = target; target = null; }
        } else {
          angle += vel * dt;
          vel *= Math.pow(0.04, dt);
          if (!reduce && !hover && now > pausedUntil && Math.abs(vel) < 4) angle += 9 * dt;
        }
      }
      render();
      raf = visible ? requestAnimationFrame(tick) : 0;
    };

    const start = () => { if (!raf) { last = performance.now(); raf = requestAnimationFrame(tick); } };

    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible) { stage.classList.add('in'); start(); }
    }, { threshold: 0.15 });
    io.observe(stage);

    const onScroll = () => {
      const y = window.scrollY;
      if (visible && !dragging && !reduce) { target = null; angle += (y - lastScroll) * 0.12; }
      lastScroll = y;
    };

    const onDown = (e) => {
      dragging = true; moved = 0; dragX = e.clientX; vel = 0; target = null;
      stage.classList.add('drag');
    };
    const onMove = (e) => {
      if (!dragging) return;
      const dx = e.clientX - dragX;
      dragX = e.clientX;
      moved += Math.abs(dx);
      if (moved > 6) stage.setPointerCapture?.(e.pointerId);
      angle -= dx * 0.32;
      vel = -dx * 0.32 * 60;
    };
    const onUp = () => {
      if (!dragging) return;
      dragging = false;
      stage.classList.remove('drag');
      pausedUntil = performance.now() + 3500;
      if (Math.abs(vel) < 40) target = Math.round(angle / STEP) * STEP;
    };
    const onClick = (e) => { if (moved > 6) { e.preventDefault(); e.stopPropagation(); } };

    api.current.go = (dir) => {
      const base = target ?? Math.round(angle / STEP) * STEP;
      target = base + dir * STEP;
      vel = 0;
      pausedUntil = performance.now() + 4000;
      start();
    };

    measure();
    render();
    window.addEventListener('resize', measure);
    window.addEventListener('scroll', onScroll, { passive: true });
    stage.addEventListener('pointerdown', onDown);
    stage.addEventListener('pointermove', onMove);
    stage.addEventListener('pointerup', onUp);
    stage.addEventListener('pointercancel', onUp);
    stage.addEventListener('click', onClick, true);
    const enter = () => { hover = true; };
    const leave = () => { hover = false; onUp(); };
    stage.addEventListener('pointerenter', enter);
    stage.addEventListener('pointerleave', leave);

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      window.removeEventListener('resize', measure);
      window.removeEventListener('scroll', onScroll);
      stage.removeEventListener('pointerdown', onDown);
      stage.removeEventListener('pointermove', onMove);
      stage.removeEventListener('pointerup', onUp);
      stage.removeEventListener('pointercancel', onUp);
      stage.removeEventListener('click', onClick, true);
      stage.removeEventListener('pointerenter', enter);
      stage.removeEventListener('pointerleave', leave);
    };
  }, []);

  return (
    <section className="sec fgs" id="fishing" aria-label="Fishing Games">
      <div className="wrap sh xpl-h">
        <span className="kick">Shoot &amp; Win</span>
        <h2 className="h2 rv"><span className="ln"><i>Fishing <em>Games</em></i></span></h2>
      </div>

      <div className="fgx" ref={stageRef}>
        <div className="fgx-bub" aria-hidden="true">
          {bubbles.map((b, i) => (
            <i key={i} style={{ left: b.left, width: b.size, height: b.size, animationDelay: b.delay, animationDuration: b.dur }} />
          ))}
        </div>
        <div className="fgx-floor" aria-hidden="true" />
        <div className="fgx-ring" ref={ringRef}>
          {games.map(([title, img, tag], i) => (
            <a className="fgc" href="#lobby" key={title} style={{ '--a': `${i * STEP}deg` }} aria-label={`${title}: Shoot & Win`} draggable="false">
              <span className="fgc-in">
                <img src={`/assets/${img}`} alt="" loading="lazy" decoding="async" draggable="false" />
                {tag && <span className={`fgc-tag t-${tag.toLowerCase()}`}>{tag}</span>}
                <span className="fgc-tx"><b>{title}</b><small>Shoot &amp; Win</small></span>
                <span className="fgc-play" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z" /></svg></span>
                <span className="fgc-sh" aria-hidden="true" />
              </span>
            </a>
          ))}
        </div>
      </div>

      <div className="fgx-ctl">
        <button type="button" className="fgx-b" aria-label="Previous game" onClick={() => api.current.go?.(-1)}>
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7" /></svg>
        </button>
        <div className="fgx-meta" aria-live="polite">
          <span className="fgx-now" ref={nowRef}>{games[0][0]}</span>
          <span className="fgx-cnt" ref={countRef}>01 / {N}</span>
        </div>
        <button type="button" className="fgx-b" aria-label="Next game" onClick={() => api.current.go?.(1)}>
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7" /></svg>
        </button>
      </div>
    </section>
  );
}
