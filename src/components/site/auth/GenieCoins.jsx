import { useEffect, useRef } from 'react';
import { drawCoin, fitCanvas, loadCoin, reducedMotion } from '@/components/site/auth/coinSprite.js';

/* A gold coin drops onto the genie's head, bounces off past the side of his face, clips his arm and falls away.
   A few more coins fall behind him. One gravity value drives the whole path, and everything is a pure function of
   time, so reduced motion can show a single still of the bounce.

   Two transparent canvases: `back` sits behind the genie, `front` over him but under the title. Coins never cover
   text or, by the shape of the path, his face. Distances are in genie widths (see AUTH_ART for the image). */

const HEAD = { x: 0.585, y: 0.2 }; // top of the head, just in front of the gold hair band
const SIZE = 0.17;
const G = 4; // widths / s²
const HOP = { vx: 0.64, vy: 0.75, t: 0.585 }; // off the head; t = when it reaches the arm
const SKIP = { vx: 0.4, vy: 0.35 }; // off the arm
const CYCLE = 3.2;

const noise = (n) => { const v = Math.sin(n * 127.1) * 43758.5453; return v - Math.floor(v); };
const FALLERS = Array.from({ length: 5 }, (_, i) => ({
  x: i % 2 ? 0.03 + noise(i) * 0.09 : 0.88 + noise(i) * 0.09, // either side of the title
  size: 0.06 + noise(i + 20) * 0.06, dur: 3.6 + noise(i + 40) * 2.4, ph: (i + noise(i + 60)) / 5,
  spin: 1.6 + noise(i + 80) * 1.6, roll: noise(i + 90) - 0.5,
}));

export default function GenieCoins() {
  const backRef = useRef(null);
  const frontRef = useRef(null);

  useEffect(() => {
    const backCv = backRef.current; // kept: the refs are already empty when a late resize arrives on close
    const frontCv = frontRef.current;
    const ban = backCv.parentElement;
    const genie = ban.querySelector('.au-genie');
    const title = ban.querySelector('.au-copy');
    const back = backCv.getContext('2d');
    const front = frontCv.getContext('2d');
    const still = reducedMotion();
    let W = 0, H = 0, g = null, floor = 0, drop = 0.5, sprite = null, raf = 0, start = 0, hits = 0, gone = false;

    // The coin is dimmed while it passes behind the title so the words stay easy to read.
    const dim = (y) => 0.35 + 0.65 * Math.min(1, Math.max(0, (y - floor + 14) / 28));
    const touchY = () => g.y + HEAD.y * g.h - SIZE * g.w * 0.42; // coin centre when it touches the head

    const drawHero = (t) => {
      const w = g.w;
      const size = SIZE * w;
      const hx = g.x + HEAD.x * w;
      const top = touchY();
      const s = (t % CYCLE) - drop; // seconds since the hit
      const fall = (vy, q) => (-vy * q + (G / 2) * q * q) * w;

      if (s < 0) {
        const y = top - fall(0, drop) + fall(0, s + drop);
        const near = Math.max(0, 1 - (top - y) / (size * 1.6));
        front.fillStyle = `rgba(40,0,60,${near * 0.4})`; // contact shadow on his head
        front.beginPath();
        front.ellipse(hx, top + size * 0.45, size * (0.6 - near * 0.2), size * 0.09, 0.1, 0, Math.PI * 2);
        front.fill();
        drawCoin(front, sprite, { x: hx, y, size, angle: 0.5 + s * 4, roll: 0.25, alpha: dim(y) });
        return;
      }
      const q = s - HOP.t; // seconds since the arm
      const x = hx + (q < 0 ? HOP.vx * s : HOP.vx * HOP.t + SKIP.vx * q) * w;
      const y = top + (q < 0 ? fall(HOP.vy, s) : fall(HOP.vy, HOP.t) + fall(SKIP.vy, q));
      const layer = q > SKIP.vy / G ? back : front; // drops behind him after the second bounce
      drawCoin(layer, sprite, { x, y, size, angle: 0.5 + s * 8, roll: 0.25 + s * 1.6, alpha: dim(y) });
    };

    const draw = (t) => {
      back.clearRect(0, 0, W, H);
      front.clearRect(0, 0, W, H);
      const deck = g.y + g.h * 0.94;
      for (const c of FALLERS) {
        const p = (t / c.dur + c.ph) % 1;
        const size = c.size * g.w;
        const y = p * (deck + size * 2) - size;
        drawCoin(back, sprite, { x: c.x * W, y, size, angle: t * c.spin + c.ph * 6, roll: c.roll + t * 0.25 });
      }
      drawHero(t);
    };

    const resize = () => {
      [W, H] = fitCanvas(backCv);
      fitCanvas(frontCv);
      g = { x: genie.offsetLeft, y: genie.offsetTop, w: genie.offsetWidth, h: genie.offsetWidth / 2 };
      floor = title.offsetTop + title.offsetHeight;
      drop = Math.sqrt((2 * (touchY() + SIZE * g.w)) / (G * g.w)); // free fall from just above the card
      if (sprite && still) draw(drop + 0.16);
    };

    const frame = (now) => {
      start ||= now;
      const t = (now - start) / 1000;
      draw(t);
      const done = Math.floor((t - drop) / CYCLE) + 1;
      if (done > hits) {
        hits = done;
        genie.animate?.([{ transform: 'none' }, { transform: 'scale(1.008,.98)', offset: 0.25 }, { transform: 'none' }], { duration: 320, easing: 'ease-out' });
      }
      raf = requestAnimationFrame(frame);
    };

    resize();
    const ro = new ResizeObserver(resize);
    [ban, genie, title].forEach((el) => ro.observe(el));
    loadCoin().then((s) => {
      if (gone) return;
      sprite = s;
      if (still) draw(drop + 0.16); else raf = requestAnimationFrame(frame);
    }).catch(() => {});

    return () => { gone = true; cancelAnimationFrame(raf); ro.disconnect(); };
  }, []);

  return (
    <>
      <canvas className="au-act back" ref={backRef} aria-hidden="true" />
      <canvas className="au-act front" ref={frontRef} aria-hidden="true" />
    </>
  );
}
