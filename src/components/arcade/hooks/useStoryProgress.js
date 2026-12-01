'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import useInView from '@/components/arcade/hooks/useInView.js';
import useReducedMotion from '@/components/arcade/hooks/useReducedMotion.js';

/* Story-style slider state. The active segment's CSS fill animation drives it: call `next` from that
   element's onAnimationEnd (no timers). `paused` is true on hover, on touch (until 1.8s after release),
   while the slider is under 35% visible and in a hidden tab. Spread `bind` on the slider wrapper. */
export default function useStoryProgress(count) {
  const ref = useRef(null);
  const timer = useRef();
  const reduced = useReducedMotion();
  const visible = useInView(ref, { threshold: 0.35, once: false });
  const [index, setIndex] = useState(0);
  const [runKey, setRunKey] = useState(0);
  const [hover, setHover] = useState(false);
  const [touch, setTouch] = useState(false);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const sync = () => setHidden(document.hidden);
    sync();
    document.addEventListener('visibilitychange', sync);
    return () => { document.removeEventListener('visibilitychange', sync); clearTimeout(timer.current); };
  }, []);

  const goTo = useCallback((i) => { setIndex(((i % count) + count) % count); setRunKey((k) => k + 1); }, [count]);
  const next = useCallback(() => { setIndex((i) => (i + 1) % count); setRunKey((k) => k + 1); }, [count]);

  const touchEnd = () => { clearTimeout(timer.current); timer.current = setTimeout(() => setTouch(false), 1800); };
  const bind = {
    ref,
    onMouseEnter: () => setHover(true),
    onMouseLeave: () => setHover(false),
    onTouchStart: () => { clearTimeout(timer.current); setTouch(true); },
    onTouchEnd: touchEnd,
    onTouchCancel: touchEnd,
  };

  return { index, runKey, goTo, next, reduced, paused: hover || touch || hidden || !visible, bind };
}
