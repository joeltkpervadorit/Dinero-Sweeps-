'use client';

import { useEffect, useState } from 'react';
import useReducedMotion from '@/components/arcade/hooks/useReducedMotion.js';

/* Counts 0 -> target once `start` turns true (ease-out). Reduced motion shows the target straight away. */
export default function useCountUp(target, { start, duration = 1200 }) {
  const reduced = useReducedMotion();
  const [value, setValue] = useState(0);
  useEffect(() => {
    if (!start || reduced) return undefined;
    let raf;
    const t0 = performance.now();
    const tick = (now) => {
      const p = Math.min(1, (now - t0) / duration);
      setValue(target * (1 - (1 - p) ** 3));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [start, target, duration, reduced]);
  return reduced ? target : value;
}
