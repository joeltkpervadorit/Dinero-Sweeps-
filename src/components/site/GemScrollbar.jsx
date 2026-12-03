'use client';

import { useEffect, useRef, useState } from 'react';
import '@/components/site/gem-scrollbar.css';

/* Replaces the browser's page scrollbar (hidden in gem-scrollbar.css) with the purple gem alone (no visible track) as
   the thumb. The gem keeps a fixed size and slides down the track as the page scrolls; drag it or click the track. */
export default function GemScrollbar() {
  const track = useRef(null);
  const gem = useRef(null);
  const drag = useRef(null);
  const [show, setShow] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    let raf = 0;

    const paint = () => {
      raf = 0;
      const max = root.scrollHeight - window.innerHeight;
      setShow(max > 4);
      if (!track.current || !gem.current || max <= 4) return;
      const room = track.current.clientHeight - gem.current.offsetHeight;
      const y = Math.min(1, Math.max(0, window.scrollY / max)) * room;
      gem.current.style.transform = `translate3d(0, ${y}px, 0)`;
    };
    const queue = () => { if (!raf) raf = requestAnimationFrame(paint); };

    const ro = new ResizeObserver(queue);
    ro.observe(document.body);
    window.addEventListener('scroll', queue, { passive: true });
    window.addEventListener('resize', queue);
    queue();
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      window.removeEventListener('scroll', queue);
      window.removeEventListener('resize', queue);
    };
  }, []);

  /* Scroll so the gem's centre lands at clientY on the track. */
  const scrollToPointer = (clientY, offset, behavior) => {
    const r = track.current.getBoundingClientRect();
    const g = gem.current.offsetHeight;
    const room = r.height - g;
    const p = Math.min(1, Math.max(0, (clientY - r.top - offset) / room));
    window.scrollTo({ top: p * (document.documentElement.scrollHeight - window.innerHeight), behavior });
  };

  const onTrackDown = (e) => {
    if (e.target === gem.current) return;
    scrollToPointer(e.clientY, gem.current.offsetHeight / 2, 'smooth');
  };

  const onGemDown = (e) => {
    e.preventDefault();
    gem.current.setPointerCapture(e.pointerId);
    drag.current = e.clientY - gem.current.getBoundingClientRect().top;
    track.current.dataset.drag = '1';
  };
  const onGemMove = (e) => {
    if (drag.current == null) return;
    scrollToPointer(e.clientY, drag.current, 'auto');
  };
  const onGemUp = () => {
    drag.current = null;
    if (track.current) delete track.current.dataset.drag;
  };

  return (
    <div ref={track} className="gsb" data-show={show} onPointerDown={onTrackDown} aria-hidden="true">
      <span
        ref={gem}
        className="gsb-gem"
        onPointerDown={onGemDown}
        onPointerMove={onGemMove}
        onPointerUp={onGemUp}
        onPointerCancel={onGemUp}
      />
    </div>
  );
}
