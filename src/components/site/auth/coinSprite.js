/* Shared 3D gold coin. The sheet is half a turn of a rendered coin (both faces match, so it loops): 36 frames, 6 x 6. */

const SRC = '/assets/coin-spin.webp';
const FRAMES = 36;
const COLS = 6;
const SOFT = 26; // frame size of the small copy; scaled back up it reads as out-of-focus

let sheet;
export function loadCoin() {
  sheet ??= new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => {
      const soft = document.createElement('canvas');
      soft.width = soft.height = SOFT * COLS;
      const ctx = soft.getContext('2d');
      ctx.imageSmoothingQuality = 'high';
      ctx.drawImage(img, 0, 0, soft.width, soft.height);
      resolve({ sharp: img, cell: img.naturalWidth / COLS, soft });
    };
    img.onerror = () => { sheet = undefined; reject(new Error(`Could not load ${SRC}`)); };
    img.src = SRC;
  });
  return sheet;
}

/* angle = spin around the coin's own axis, roll = rotation on screen (both radians) */
export function drawCoin(ctx, coin, { x, y, size, angle, roll = 0, alpha = 1, soft = false }) {
  if (alpha <= 0) return;
  const turn = angle / Math.PI;
  const f = Math.floor((turn - Math.floor(turn)) * FRAMES) % FRAMES;
  const cell = soft ? SOFT : coin.cell;
  ctx.save();
  ctx.globalAlpha = Math.min(1, alpha);
  ctx.translate(x, y);
  ctx.rotate(roll);
  ctx.drawImage(soft ? coin.soft : coin.sharp, (f % COLS) * cell, Math.floor(f / COLS) * cell, cell, cell, -size / 2, -size / 2, size, size);
  ctx.restore();
}

/* Match the canvas buffer to its CSS size. Returns the CSS size. */
export function fitCanvas(cv) {
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  const w = cv.clientWidth;
  const h = cv.clientHeight;
  cv.width = Math.round(w * dpr);
  cv.height = Math.round(h * dpr);
  cv.getContext('2d').setTransform(dpr, 0, 0, dpr, 0, 0);
  return [w, h];
}

export const rand = (a, b) => a + Math.random() * (b - a);
export const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
