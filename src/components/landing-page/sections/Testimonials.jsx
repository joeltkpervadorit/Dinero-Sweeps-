'use client';

import { useEffect, useRef } from 'react';

// PLACEHOLDER reviews: replace with real, verified player reviews before launch.
const reviews = [
  ['Sample Player', 'Support answered fast and sorted my question in minutes. Friendly team and the games run smoothly on my phone.'],
  ['Sample Player', 'Daily rewards keep me coming back. Love the slots selection and how easy it is to find new releases.'],
  ['Sample Player', 'Sign up was quick and the welcome coins got me playing right away. Clean, fun and easy to use.'],
  ['Sample Player', 'Redemption was simple and the steps were clear. Great experience overall, would recommend to friends.'],
  ['Sample Player', 'The fish games are my favourite. Smooth, colourful and plenty of variety every week.'],
];

export default function Testimonials() {
  const ref = useRef(null);

  useEffect(() => {
    const row = ref.current;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    let paused = false;
    const pause = () => { paused = true; };
    const resume = () => { paused = false; };
    const id = setInterval(() => {
      if (paused || row.getBoundingClientRect().top > window.innerHeight) return;
      const card = row.firstElementChild;
      const step = card.offsetWidth + parseFloat(getComputedStyle(row).columnGap || 0);
      const end = row.scrollLeft + row.clientWidth >= row.scrollWidth - 4;
      row.scrollTo({ left: end ? 0 : row.scrollLeft + step, behavior: 'smooth' });
    }, 4500);
    row.addEventListener('pointerenter', pause);
    row.addEventListener('pointerleave', resume);
    row.addEventListener('touchstart', pause, { passive: true });
    return () => { clearInterval(id); row.removeEventListener('pointerenter', pause); row.removeEventListener('pointerleave', resume); row.removeEventListener('touchstart', pause); };
  }, []);

  return (
    <section className="sec" aria-label="Hear it from our players" style={{ paddingTop: '24px' }}>
      <div className="wrap sh">
        <span className="kick">Player reviews</span>
        <h2 className="h2 rv"><span className="ln"><i>Hear it from</i></span><span className="ln"><i><em>our players.</em></i></span></h2>
      </div>
      <div className="hs-x pr-row" ref={ref}>
        {reviews.map(([name, text], i) => (
          <figure className="rv-c" key={i}>
            <figcaption className="rv-h">
              <span className="rv-av" aria-hidden="true">{name[0]}</span>
              <span className="rv-who">
                <span className="rv-ok">Verified</span>
                <b>{name}</b>
              </span>
              <span className="rv-q" aria-hidden="true">”</span>
            </figcaption>
            <blockquote>{text}</blockquote>
            <div className="rv-st" aria-label="Rated 5 out of 5"><i aria-hidden="true">★★★★★</i><span>5.0</span></div>
          </figure>
        ))}
      </div>
    </section>
  );
}
