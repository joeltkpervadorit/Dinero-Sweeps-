'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import ArcadeIcon from '@/components/arcade/components/ArcadeIcon.jsx';
import SectionHead from '@/components/arcade/components/SectionHead.jsx';

/* Horizontal, scroll-snapping row with a heading, optional actions (e.g. "View All") and prev/next arrows
   that disable themselves at either end. Swipeable on touch. Used for game rows and platform posters. */
export default function Rail({ id, title, label, icon, meta, actions, className = '', children }) {
  const name = label || (typeof title === 'string' ? title : 'row');
  const track = useRef(null);
  const [edge, setEdge] = useState({ start: true, end: false });

  const measure = useCallback(() => {
    const el = track.current;
    if (!el) return;
    setEdge({ start: el.scrollLeft <= 4, end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 4 });
  }, []);

  useEffect(() => {
    measure();
    const el = track.current;
    el.addEventListener('scroll', measure, { passive: true });
    window.addEventListener('resize', measure);
    return () => { el.removeEventListener('scroll', measure); window.removeEventListener('resize', measure); };
  }, [measure]);

  const page = (dir) => {
    const el = track.current;
    el.scrollBy({ left: dir * el.clientWidth * 0.85, behavior: 'smooth' });
  };

  const headId = `rail-${id}`;
  return (
    <section className={`ar-row ar-rv ${className}`.trim()} id={id} aria-labelledby={headId}>
      <SectionHead id={headId} icon={icon} title={title} meta={meta}>
        {actions}
        <span className="ar-nav">
          <button type="button" className="ar-arw" onClick={() => page(-1)} disabled={edge.start} aria-label={`Scroll ${name} left`}><ArcadeIcon name="chevL" /></button>
          <button type="button" className="ar-arw" onClick={() => page(1)} disabled={edge.end} aria-label={`Scroll ${name} right`}><ArcadeIcon name="chevR" /></button>
        </span>
      </SectionHead>
      <div className="ar-trk" ref={track}>{children}</div>
    </section>
  );
}
