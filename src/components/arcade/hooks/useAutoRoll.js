'use client';

import { useEffect, useRef } from 'react';
import useInView from '@/components/arcade/hooks/useInView.js';
import useReducedMotion from '@/components/arcade/hooks/useReducedMotion.js';

/* Rolls a horizontal track one card at a time. Pauses on hover and touch (touch resumes 1.8s after release),
   while off-screen and in a hidden tab. Off entirely for reduced motion. */
export default function useAutoRoll(ref, { enabled = true, interval = 2400, gap = 8 } = {}) {
  const reduced = useReducedMotion();
  const visible = useInView(ref, { threshold: 0.35, once: false });
  const held = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!enabled || reduced || !visible || !el) return undefined;
    let resume;
    const hold = () => { clearTimeout(resume); held.current = true; };
    const release = (delay) => { clearTimeout(resume); resume = setTimeout(() => { held.current = false; }, delay); };
    const onLeave = () => release(0);
    const onTouchEnd = () => release(1800);
    el.addEventListener('mouseenter', hold);
    el.addEventListener('mouseleave', onLeave);
    el.addEventListener('touchstart', hold, { passive: true });
    el.addEventListener('touchend', onTouchEnd);
    el.addEventListener('touchcancel', onTouchEnd);

    const id = setInterval(() => {
      if (held.current || document.hidden) return;
      const card = el.firstElementChild;
      if (!card) return;
      if (el.scrollLeft + el.clientWidth >= el.scrollWidth - 4) el.scrollTo({ left: 0, behavior: 'smooth' });
      else el.scrollBy({ left: card.offsetWidth + gap, behavior: 'smooth' });
    }, interval);

    return () => {
      clearInterval(id);
      clearTimeout(resume);
      el.removeEventListener('mouseenter', hold);
      el.removeEventListener('mouseleave', onLeave);
      el.removeEventListener('touchstart', hold);
      el.removeEventListener('touchend', onTouchEnd);
      el.removeEventListener('touchcancel', onTouchEnd);
      held.current = false;
    };
  }, [ref, enabled, reduced, visible, interval, gap]);
}
