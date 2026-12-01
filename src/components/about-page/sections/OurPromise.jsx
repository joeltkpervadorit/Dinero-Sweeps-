'use client';

import { PROMISE } from '@/components/about-page/data/about.js';
import { useScrollProgress } from '@/components/about-page/lib/motion.js';

/* The brand promise as an editorial statement that lights up word by word as it scrolls through the viewport
   (each word's threshold is its position in the sentence; --p is the scroll progress). */
export default function OurPromise() {
  const ref = useScrollProgress();
  const words = PROMISE.statement.split(' ');
  return (
    <section className="ab-promise ab-chap" id="ab-promise" aria-labelledby="ab-promise-k">
      <img className="ab-promise-lamp" src="/assets/prop-magic-lamp.webp" alt="" width="180" height="180" loading="lazy" />
      <span className="kick" id="ab-promise-k">{PROMISE.kicker}</span>
      <p className="ab-statement" ref={ref}>
        {words.map((w, i) => {
          const bare = w.replace(/[^a-z]/gi, '').toLowerCase();
          const hl = PROMISE.highlight.includes(bare);
          return (
            <span key={`${w}-${i}`} className={hl ? 'ab-w hl' : 'ab-w'} style={{ '--i': (i + 0.5) / words.length }}>{hl ? <em>{w}</em> : w}{' '}</span>
          );
        })}
      </p>
      <p className="lead ab-promise-b ar-rv">{PROMISE.body}</p>
    </section>
  );
}
