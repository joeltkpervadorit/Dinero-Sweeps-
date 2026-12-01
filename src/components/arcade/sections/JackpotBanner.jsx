'use client';

import { useEffect, useState } from 'react';
import { JACKPOT } from '@/components/arcade/data/arcade.js';

/* "Current Jackpot" odometer. Starts at the content-document value and ticks up every 1.8s, as on the live
   start page. Each digit is its own slot so changed digits roll in. */
export default function JackpotBanner() {
  const [amount, setAmount] = useState(JACKPOT.start);

  useEffect(() => {
    const t = setInterval(() => setAmount((a) => a + 3 + Math.floor(Math.random() * 38)), JACKPOT.tickMs);
    return () => clearInterval(t);
  }, []);

  const text = amount.toLocaleString('en-US');
  return (
    <section className="ar-jp ar-rv" aria-label={JACKPOT.label}>
      <i className="bulbs" aria-hidden="true" /><i className="bulbs b2" aria-hidden="true" />
      <div className="ar-jp-l">
        <img src="/assets/prop-treasure-chest.webp" alt="" width="72" height="72" />
        <div>
          <h2 className="ar-jp-t">{JACKPOT.label}</h2>
          <span className="ar-jp-live"><i aria-hidden="true" />Live</span>
        </div>
      </div>
      <div className="ar-jp-r">
        <p className="ar-odo">
          <span className="sr">${text}</span>
          <span className="ar-odo-s" aria-hidden="true">$</span>
          {text.split('').map((ch, i) => (
            ch === ',' ? <span className="ar-odo-c" aria-hidden="true" key={`c${i}`}>,</span>
              : <span className="ar-odo-d" aria-hidden="true" key={`${i}-${ch}`}>{ch}</span>
          ))}
        </p>
        <p className="ar-jp-u">{JACKPOT.unit}</p>
      </div>
    </section>
  );
}
