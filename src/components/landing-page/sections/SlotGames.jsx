'use client';

import { useEffect, useRef } from 'react';

// Titles and providers as listed on the reference page. Art is placeholder from our own assets.
const ART = [
  'sweet-bonanza.webp', 'olympus-strike.webp', 'lucky-fortune.webp', 'golden-queen.webp',
  'pirate-treasure.webp', 'cash-machine-slot.webp', 'wild-west-slots.webp', 'blue-dragon-777.webp',
  'dragon-tiger.webp', 'dice-deluxe.webp', 'roulette-royale.webp', 'fish-hunter.webp',
];
const slots = [
  ['Fruits And Bells', 'CT Interactive', 'HOT'],
  ["Luck'n'Power", '1spin4win'],
  ['Booming Fruity Boom', 'Mascot Gaming', 'NEW'],
  ['Moulin Rouge', 'KAGaming2'],
  ['Genius Miner', 'KAGaming2'],
  ['Budai Reels', 'Evoplay', 'HOT'],
  ['Wild Pounce', 'Evoplay'],
  ["Coins'n Diamonds Fortune", '1spin4win', 'JACKPOT'],
  ['Astro Rift Bonanza', 'Bona', 'NEW'],
  ['Thor Power Link', 'Fugaso Sweep'],
  ['Lucky Ailurus', 'KAGaming2'],
  ['Clash of the Giants', 'Spadegaming', 'HOT'],
  ["Cash'n Fruits 100", '1spin4win'],
  ['Coin Fusion', 'Mancala', 'JACKPOT'],
  ['Hanabi', 'KAGaming2', 'NEW'],
  ['Reign of Maximus', 'Rogue Games'],
  ['Hou Yi', null],
  ['Gold Oceanica', null, 'JACKPOT'],
  ['Gold Mine Express', null],
  ["Goose's Gold Rush", null, 'NEW'],
  ['Pinata', null],
  ['Neon Capital', null, 'HOT'],
  ['Legends of the Wild Moon', null],
  ['Sugar Bang Bang', null, 'NEW'],
];

export default function SlotGames() {
  const rowRef = useRef(null);
  const barRef = useRef(null);

  useEffect(() => {
    const row = rowRef.current;
    const bar = barRef.current;
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { row.classList.add('in'); io.disconnect(); }
    }, { threshold: 0.12 });
    io.observe(row);

    const progress = () => {
      const max = row.scrollWidth - row.clientWidth;
      const p = max > 0 ? row.scrollLeft / max : 1;
      const vis = max > 0 ? row.clientWidth / row.scrollWidth : 1;
      bar.style.setProperty('--p', String(p));
      bar.style.setProperty('--v', String(vis));
      bar.querySelector('i').style.cssText = `left:${p * (1 - vis) * 100}%;width:${vis * 100}%`;
      bar.parentElement.hidden = max <= 2;
    };
    progress();
    row.addEventListener('scroll', progress, { passive: true });
    window.addEventListener('resize', progress);

    // Mouse drag-to-scroll (touch already scrolls natively).
    let down = false; let sx = 0; let sl = 0; let moved = 0;
    const onDown = (e) => { if (e.pointerType !== 'mouse') return; down = true; moved = 0; sx = e.clientX; sl = row.scrollLeft; row.classList.add('drag'); };
    const onMove = (e) => {
      if (down) { const dx = e.clientX - sx; moved = Math.max(moved, Math.abs(dx)); row.scrollLeft = sl - dx; }
      if (!fine) return;
      const card = e.target.closest?.('.slc');
      if (!card) return;
      const r = card.getBoundingClientRect();
      card.style.setProperty('--rx', `${((e.clientY - r.top) / r.height - 0.5) * -14}deg`);
      card.style.setProperty('--ry', `${((e.clientX - r.left) / r.width - 0.5) * 16}deg`);
      card.style.setProperty('--mx', `${((e.clientX - r.left) / r.width) * 100}%`);
      card.style.setProperty('--my', `${((e.clientY - r.top) / r.height) * 100}%`);
    };
    const onUp = () => { down = false; row.classList.remove('drag'); };
    const onOut = (e) => {
      const card = e.target.closest?.('.slc');
      if (card && !card.contains(e.relatedTarget)) { card.style.removeProperty('--rx'); card.style.removeProperty('--ry'); }
    };
    const onClick = (e) => { if (moved > 6) { e.preventDefault(); e.stopPropagation(); } };
    row.addEventListener('pointerdown', onDown);
    row.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
    row.addEventListener('pointerout', onOut);
    row.addEventListener('click', onClick, true);

    return () => {
      io.disconnect();
      row.removeEventListener('scroll', progress);
      window.removeEventListener('resize', progress);
      row.removeEventListener('pointerdown', onDown);
      row.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      row.removeEventListener('pointerout', onOut);
      row.removeEventListener('click', onClick, true);
    };
  }, []);

  return (
    <section className="sec sls" id="slots" aria-label="Slot Games">
      <div className="wrap sh xpl-h">
        <span className="kick">Spin &amp; Win</span>
        <h2 className="h2 rv"><span className="ln"><i>Slot <em>Games</em></i></span></h2>
      </div>
      <div className="sl-wrap">
        <div className="sl-row" ref={rowRef} role="list" aria-label="Slot games">
          {slots.map(([title, provider, tag], i) => (
            <a className="slc" href="#lobby" role="listitem" key={title} draggable="false" style={{ '--d': `${(Math.floor(i / 3) % 8) * 60 + (i % 3) * 40}ms` }} aria-label={provider ? `${title} by ${provider}` : title}>
              <span className="slc-in">
                <img src={`/assets/${ART[i % ART.length]}`} alt="" loading="lazy" decoding="async" draggable="false" style={{ objectPosition: `${[50, 30, 70][i % 3]}% 0` }} />
                {tag && <span className={`fgc-tag t-${tag.toLowerCase()}`}>{tag}</span>}
                <span className="slc-tx"><b>{title}</b><small>{provider || 'Slots'}</small></span>
                <span className="slc-glare" aria-hidden="true" />
              </span>
            </a>
          ))}
        </div>
      </div>
      <div className="wrap sl-prog"><span ref={barRef}><i /></span></div>
    </section>
  );
}
