import { useEffect, useRef } from 'react';
import { drawCoin, fitCanvas, loadCoin, rand, reducedMotion } from '@/components/site/auth/coinSprite.js';

/* Falling gold coins behind the Log in / Register panel, on a transparent canvas. Two depths: far (small, soft)
   and near. With reduced motion on, a single still frame is drawn instead. */

const LAYERS = [
  { share: 0.35, size: [16, 24], fall: [26, 44], alpha: 0.55, soft: true },
  { share: 0.65, size: [34, 56], fall: [80, 130], alpha: 1, soft: false },
];

export default function CoinRain() {
  const ref = useRef(null);

  useEffect(() => {
    const cv = ref.current;
    const ctx = cv.getContext('2d');
    const still = reducedMotion();
    let W = 0, H = 0, coins = [], sprite = null, raf = 0, last = 0, gone = false;

    // On wide screens most coins fall either side of the panel, where they can be seen.
    const pickX = () => (W < 700 || Math.random() < 0.2 ? rand(0, W) : Math.random() < 0.5 ? rand(0, W * 0.2) : rand(W * 0.8, W));

    const draw = (t) => {
      ctx.clearRect(0, 0, W, H);
      for (const c of coins) {
        drawCoin(ctx, sprite, { x: c.x + Math.sin(t * c.hz + c.ph) * c.sway, y: c.y, size: c.size, angle: t * c.spin + c.ph, roll: c.roll + Math.sin(t * 0.6 + c.ph) * 0.35, alpha: c.alpha, soft: c.soft });
      }
    };
    const resize = () => {
      [W, H] = fitCanvas(cv);
      const total = W < 700 ? 10 : 26;
      coins = LAYERS.flatMap((l) => Array.from({ length: Math.round(total * l.share) }, () => ({
        size: rand(...l.size), fall: rand(...l.fall), alpha: l.alpha, soft: l.soft, x: pickX(), y: rand(0, H),
        sway: rand(6, 18), hz: rand(0.4, 0.9), spin: rand(1.2, 3), roll: rand(-0.6, 0.6), ph: rand(0, Math.PI * 2),
      })));
      if (sprite) draw(last / 1000);
    };
    const frame = (now) => {
      const dt = Math.min(0.05, (now - (last || now)) / 1000);
      last = now;
      for (const c of coins) {
        c.y += c.fall * dt;
        if (c.y > H + c.size) { c.y = -c.size - rand(0, 80); c.x = pickX(); }
      }
      draw(now / 1000);
      raf = requestAnimationFrame(frame);
    };

    const ro = new ResizeObserver(resize);
    ro.observe(cv);
    loadCoin().then((s) => {
      if (gone) return;
      sprite = s;
      if (still) draw(0); else raf = requestAnimationFrame(frame);
    }).catch(() => {}); // decoration only: without the sheet the modal simply has no coins

    return () => { gone = true; cancelAnimationFrame(raf); ro.disconnect(); };
  }, []);

  return <canvas className="au-coins" ref={ref} />;
}
