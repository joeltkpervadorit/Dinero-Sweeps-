'use client';

import { useEffect, useRef, useState } from 'react';
import { CATEGORY_LABEL, GAMES, ROUTES } from '@/components/arcade/data/arcade.js';
import { CROWN, FLAME, GENIE, GameCard, Ico, Row, SPARKLE, STAR, TROPHY, art, display, serif } from '@/components/arcade/lobby/shared.jsx';
import useCountUp from '@/components/arcade/hooks/useCountUp.js';
import useInView from '@/components/arcade/hooks/useInView.js';
import useReducedMotion from '@/components/arcade/hooks/useReducedMotion.js';
import useStoryProgress from '@/components/arcade/hooks/useStoryProgress.js';

const G = Object.fromEntries(GAMES.map((g) => [g.id, g]));
const meta = (g) => CATEGORY_LABEL[g.category];
const cards = (ids, extra = () => ({})) => ids.map((id) => <GameCard key={id} game={G[id]} meta={meta(G[id])} {...extra(id)} />);
const rand = (n) => Math.floor(Math.random() * n);

const PRIMARY_BTN = 'inline-flex cursor-pointer items-center justify-center gap-2 rounded-full border-0 bg-gradient-to-b from-[#ff85f8] via-[#fe49f3] to-[#b303a9] font-extrabold uppercase leading-none tracking-[.06em] text-white no-underline transition duration-200 hover:-translate-y-0.5 active:scale-95';

/* ---------- High scores ---------- */
const SCORES = [
  ['Alex M.', 'olympus-strike', '48,250'], ['Sofia R.', 'fish-hunter', '41,900'], ['Jay K.', 'sweet-bonanza', '37,615'],
  ['Mia L.', 'golden-queen', '33,480'], ['Noah B.', 'blue-dragon-777', '29,070'],
];

function HighScores() {
  return (
    <Row arrows={false} title="High scores" icon={<Ico d={TROPHY} />}>
      {SCORES.map(([who, id, score], i) => (
        <div key={who} className="relative flex w-[calc((100vw-48px)/3)] flex-none snap-start flex-col rounded-2xl bg-[#14102a] p-2 pb-2.5 ring-1 ring-inset ring-white/10 transition duration-200 hover:-translate-y-0.5 hover:ring-[#ffcf5a]/50 md:w-[180px] lg:w-[208px]">
          <div className="relative mb-2 aspect-[352/294] overflow-hidden rounded-xl bg-[#1b0f3a]">
            <img src={art(id)} alt="" width="352" height="294" loading="lazy" className="block h-full w-full object-cover" />
            <span className="absolute left-1.5 top-1.5 grid h-[22px] min-w-[22px] place-items-center rounded-[7px] bg-gradient-to-b from-[#ffe29a] to-[#ffcf5a] text-xs font-extrabold leading-none text-[#2a1500] shadow-[0_2px_8px_rgba(0,0,0,.4)]">{i + 1}</span>
            <span className="absolute bottom-1.5 right-1.5 grid h-6 w-6 place-items-center rounded-full bg-[#5b2fb8]/90 text-white ring-1 ring-white/20 md:h-7 md:w-7">
              <svg viewBox="0 0 24 24" className="block h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="3" y="8" width="18" height="10" rx="5" /><path d="M8 11v4M6 13h4" /><circle cx="15.5" cy="12" r=".6" fill="currentColor" /><circle cx="17.5" cy="14" r=".6" fill="currentColor" /></svg>
            </span>
          </div>
          <b className="truncate px-0.5 text-[13px] font-bold leading-[1.25] text-white md:text-sm">{who}</b>
          <span className="mt-0.5 truncate px-0.5 text-[11px] font-semibold leading-[1.25] text-[#a99cff]">{G[id].name}</span>
          <span className={`mt-1 px-0.5 text-[17px] font-extrabold leading-none tracking-[-0.01em] text-[#ffcf5a] md:text-lg ${display}`}>{score}</span>
        </div>
      ))}
    </Row>
  );
}

/* ---------- Top 5 slider (story-style loader) ---------- */
const TOP5 = ['olympus-strike', 'fish-hunter', 'sweet-bonanza', 'golden-queen', 'dragon-tiger'];
const FILL = 'absolute inset-0 block origin-left rounded bg-gradient-to-r from-[#fe49f3] to-[#ffcf5a] shadow-[0_0_10px_rgba(254,73,243,.6)]';
const stagger = (n) => ({ animationDelay: `${n * 80}ms` });

function Top5() {
  const t = useStoryProgress(TOP5.length);
  const i = t.index;
  const g = G[TOP5[i]];
  return (
    <section className="pt-5">
      <header className="flex min-h-9 items-center gap-2.5 px-4 md:px-6">
        <span className="grid h-[34px] w-[34px] flex-none place-items-center rounded-[11px] bg-gradient-to-br from-[#ffcf5a]/25 to-[#ffcf5a]/5 text-[#ffcf5a] ring-1 ring-inset ring-[#ffcf5a]/40"><Ico d={CROWN} /></span>
        <h2 className={`m-0 whitespace-nowrap text-[19px] font-extrabold leading-[1.1] tracking-[-0.02em] text-white ${display}`}>Top 5 arcade</h2>
        <span className="truncate text-xs font-semibold text-[#8a96c0]">Genie&rsquo;s picks</span>
      </header>
      <div {...t.bind} className="mx-4 mt-2.5 flex flex-col rounded-[20px] bg-gradient-to-b from-white/[.06] to-white/[.02] p-2 pb-2.5 ring-1 ring-inset ring-[#ffcf5a]/30 md:mx-auto md:max-w-[560px] lg:max-w-[640px]">
        <div role="tablist" aria-label="Choose a top 5 game" className="mx-0.5 mb-[9px] mt-0.5 grid grid-cols-5 gap-1.5">
          {TOP5.map((id, n) => (
            <button key={id} type="button" role="tab" aria-selected={n === i} onClick={() => t.goTo(n)}
              className={`flex cursor-pointer flex-col items-center gap-[5px] border-0 bg-transparent p-0 text-[10.5px] font-extrabold leading-none tracking-[.08em] transition-colors duration-200 hover:text-white ${n === i ? 'text-[#ffcf5a]' : 'text-white/45'}`}>
              {`0${n + 1}`}
              <span className="relative block h-1 self-stretch overflow-hidden rounded bg-white/[.14]">
                {n === i ? (
                  <span
                    key={t.runKey}
                    onAnimationEnd={t.next}
                    style={{ animationPlayState: t.paused ? 'paused' : 'running' }}
                    className={`${FILL} animate-t5fill motion-reduce:animate-none`}
                  />
                ) : (
                  <span className={`${FILL} ${n < i ? '' : 'scale-x-0'}`} />
                )}
              </span>
            </button>
          ))}
        </div>
        <article key={i} className="relative grid animate-slide-swap grid-cols-[46%_1fr] overflow-hidden rounded-[14px] bg-[radial-gradient(100%_90%_at_0_0,rgba(254,73,243,.3),transparent_60%),linear-gradient(160deg,#3a1468,#170a30)] motion-reduce:animate-none">
          <a href={ROUTES.signup} tabIndex={-1} aria-hidden="true" className="group relative block aspect-[352/294] overflow-hidden">
            <img src={g.image} alt="" width="352" height="294" className="block h-full w-full animate-ken-burns object-cover motion-reduce:animate-none" />
            <span className="absolute inset-0 bg-gradient-to-r from-transparent from-60% to-[#170a30]/70" />
          </a>
          <span className="absolute left-2 top-1.5 z-[2] grid h-[26px] min-w-[34px] place-items-center rounded-[9px] bg-gradient-to-b from-[#ffe29a] to-[#ffcf5a] px-2 text-[15px] font-extrabold leading-none text-[#2a1500] shadow-[0_3px_10px_rgba(0,0,0,.4),0_0_14px_rgba(255,207,90,.4)] md:h-[30px] md:min-w-[40px] md:text-[17px]">#{i + 1}</span>
          <div className="flex min-w-0 flex-col justify-center gap-1.5 py-2.5 pl-1 pr-3 md:gap-2 md:py-3 md:pl-1.5 md:pr-5">
            <span className="animate-slide-x text-[9.5px] font-extrabold uppercase leading-[1.2] tracking-[.14em] text-[#ff85f8] motion-reduce:animate-none md:text-[10.5px]" style={stagger(1)}>Genie&rsquo;s top 5 · {meta(g)}</span>
            <h3 className={`m-0 animate-slide-x text-balance text-xl font-extrabold leading-[1.05] tracking-[-0.02em] text-white motion-reduce:animate-none md:text-2xl lg:text-[28px] ${display}`} style={stagger(2)}>{g.name}</h3>
            <a href={ROUTES.signup} className={`${PRIMARY_BTN} mt-1 min-h-9 animate-slide-x self-start px-4 text-xs shadow-[0_8px_20px_rgba(254,73,243,.4)] hover:shadow-[0_12px_28px_rgba(254,73,243,.55)] motion-reduce:animate-none`} style={stagger(3)}>
              <svg viewBox="0 0 24 24" className="block h-3 w-3" fill="currentColor" aria-hidden="true"><path d="M8 5.5l10.5 6.5L8 18.5z" /></svg>Play now
            </a>
          </div>
        </article>
      </div>
    </section>
  );
}

/* ---------- Game platforms ---------- */
const PLATFORMS = [
  ['Blue Dragon 777', 'blue-dragon-777', ''],
  ['Cash Machine Slot', 'cash-machine-slot', ''],
  ['Game Vault 777', null, 'bg-[radial-gradient(90%_80%_at_50%_0,#8a2bb8,#2a0f52)]'],
  ['Gameroom 777', null, 'bg-[radial-gradient(90%_80%_at_50%_0,#c2186e,#2e0a35)]'],
];

function PlatformRow() {
  return (
    <Row id="ar-platforms" title="Game platforms" sub="11 worlds" icon={<Ico d={CROWN} />}>
      {PLATFORMS.map(([name, img, grad]) => (
        <a key={name} href={ROUTES.platforms} className="group block w-[calc((100vw-48px)/3)] flex-none snap-start text-white no-underline md:w-[180px] lg:w-[208px]">
          <span className="relative block aspect-[352/294] overflow-hidden rounded-[14px] bg-[#1b0f3a] shadow-[0_10px_22px_rgba(0,0,0,.35)] ring-1 ring-white/10 transition duration-[400ms] group-hover:-translate-y-[3px] group-hover:ring-2 group-hover:ring-[#ff85f8] group-active:scale-[.97] motion-reduce:transition-none">
            {img ? (
              <img src={art(img)} alt="" width="352" height="294" loading="lazy" className="block h-full w-full object-cover transition duration-[400ms] group-hover:scale-[1.06] motion-reduce:transition-none" />
            ) : (
              <span className={`absolute inset-0 flex items-center justify-center p-2.5 text-center ${grad}`}>
                <b className={`text-balance text-sm font-extrabold leading-[1.1] tracking-[-0.01em] ${display}`}>{name}</b>
              </span>
            )}
          </span>
          <span className="block pt-2">
            <span className="block truncate text-xs font-bold leading-[1.2] md:text-sm">{name}</span>
            <span className="mt-[3px] block text-[10px] font-semibold leading-none text-[#8a96c0] md:text-[11px]">Game platform</span>
          </span>
        </a>
      ))}
    </Row>
  );
}

/* ---------- Game rows ---------- */
const sparkleIco = <Ico d={SPARKLE} className="h-3 w-3" />;
const flameIco = <Ico d={FLAME} className="h-3 w-3" />;
const HOT = 'animate-badge-pulse bg-gradient-to-b from-[#ff6a3d] to-[#e0245e] shadow-[0_4px_12px_rgba(224,36,94,.45)] motion-reduce:animate-none';

function GameRows() {
  return (
    <>
      <Row icon={<Ico d={STAR} />} title="Golden picks">
        {cards(['golden-queen', 'lucky-fortune', 'cash-machine-slot', 'pirate-treasure'])}
      </Row>
      <Row icon={<Ico d={SPARKLE} />} title="New games" sub="This week">
        {cards(['sweet-bonanza', 'wild-west-slots', 'roulette-royale', 'dice-deluxe'], () => ({ badge: <>{sparkleIco}New</>, badgeClass: 'bg-gradient-to-b from-[#00ff88] to-[#00e87a] !text-[#04281f]' }))}
      </Row>
      <Row icon={<Ico d={STAR} />} title="Dinero exclusives">
        {cards(['cash-machine-slot', 'golden-queen', 'blue-dragon-777'], () => ({ badge: 'Exclusive', badgeClass: 'bg-gradient-to-b from-[#b78bff] to-[#6a35d6]' }))}
      </Row>
      <Row icon={<Ico d={STAR} />} title="Arcade showcase" auto>
        {cards(['roulette-royale', 'dice-deluxe', 'sweet-bonanza', 'wild-west-slots', 'olympus-strike', 'fish-hunter', 'golden-queen', 'dragon-tiger'])}
      </Row>
      <Row icon={<Ico d={CROWN} />} title="Top arcade" sub="Genie&rsquo;s ranking">
        {cards(['olympus-strike', 'fish-hunter', 'sweet-bonanza', 'dragon-tiger'], (id) => ({ rank: String(['olympus-strike', 'fish-hunter', 'sweet-bonanza', 'dragon-tiger'].indexOf(id) + 1) }))}
      </Row>
    </>
  );
}

/* ---------- Banners ---------- */
function HotMachines() {
  const ref = useRef(null);
  const seen = useInView(ref, { threshold: 0.15 });
  return (
    <section className="pt-6">
      <div className="relative isolate mx-3 overflow-hidden rounded-[24px] bg-[radial-gradient(80%_70%_at_100%_0,rgba(255,106,61,.28),transparent_65%),linear-gradient(160deg,#3a0b2e,#1a0a2c)] pb-3.5 pt-[18px] shadow-[inset_0_0_0_1.5px_rgba(255,106,61,.45),0_20px_40px_rgba(0,0,0,.4)] md:mx-6 lg:grid lg:grid-cols-[300px_minmax(0,1fr)] lg:items-center lg:py-7">
        <img src={GENIE.point} alt="" aria-hidden="true" className="absolute -right-[26px] -top-2.5 -z-[1] block h-[104px] w-auto animate-float opacity-95 [-webkit-mask-image:linear-gradient(180deg,#000_70%,transparent)] [mask-image:linear-gradient(180deg,#000_70%,transparent)] motion-reduce:animate-none lg:bottom-[-10px] lg:left-[150px] lg:right-auto lg:top-auto lg:h-[200px]" />
        <header className="flex items-center gap-2.5 px-4 lg:flex-col lg:items-start lg:px-7">
          <span aria-hidden="true" className={`animate-hot-glow text-[52px] font-extrabold leading-[.8] tracking-[-0.04em] text-transparent [-webkit-text-stroke:2px_#ff6a3d] motion-reduce:animate-none lg:text-[88px] ${display}`}>HOT</span>
          <div>
            <h2 className={`m-0 text-xl font-extrabold uppercase leading-none tracking-[-0.02em] text-white ${display}`}>Machines</h2>
            <p className="m-0 mt-1 max-w-[9.5em] text-xs font-semibold leading-[1.2] text-[#f3c9d9]">The Genie&rsquo;s favourites right now</p>
          </div>
        </header>
        <div ref={ref} data-seen={seen} className="ar-rise flex min-w-0 snap-x snap-mandatory gap-2 overflow-x-auto px-4 pb-1.5 pt-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden lg:pt-0">
          {cards(['blue-dragon-777', 'wild-west-slots', 'dragon-tiger', 'golden-queen'], () => ({ badge: <>{flameIco}Hot</>, badgeClass: HOT }))}
        </div>
      </div>
    </section>
  );
}

const PAYOUT = 24860;
const fmt = (n) => n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

function ArcadePayouts() {
  const ref = useRef(null);
  const seen = useInView(ref, { threshold: 0.4 });
  const value = useCountUp(PAYOUT, { start: seen, duration: 1200 });
  return (
    <section className="pt-6">
      <div ref={ref} className="relative mx-4 overflow-hidden rounded-[22px] bg-[#0b0618] px-[18px] pb-[18px] pt-5 shadow-[inset_0_0_0_2px_rgba(255,207,90,.75),0_0_34px_rgba(255,207,90,.25)] md:mx-6 md:grid md:grid-cols-[auto_1fr] md:gap-x-10 md:px-10 md:py-8">
        <img src={GENIE.celebrate} alt="" aria-hidden="true" className="absolute -right-6 -top-1 block h-[100px] animate-bob opacity-90 [-webkit-mask-image:linear-gradient(180deg,#000_60%,transparent)] [mask-image:linear-gradient(180deg,#000_60%,transparent)] motion-reduce:animate-none md:right-6 md:h-[180px]" />
        <div className="relative">
          <h2 className={`m-0 text-[21px] font-extrabold uppercase leading-none tracking-[-0.01em] text-white md:text-[28px] ${display}`}>Arcade payouts</h2>
          <span className="mt-1.5 block text-[11px] font-extrabold uppercase leading-none tracking-[.18em] text-[#00e87a]">Today</span>
        </div>
        <div className="relative mt-3.5 flex items-end gap-1 md:col-start-2 md:row-span-2 md:row-start-1 md:mt-0 md:self-center">
          {/* The final number is rendered invisibly so the box keeps its width while the count runs. */}
          <strong className={`relative inline-block text-[40px] font-extrabold leading-none tracking-[-0.02em] tabular-nums text-white [text-shadow:0_0_22px_rgba(255,207,90,.5)] md:text-[56px] ${display}`}>
            <span className="invisible">{fmt(PAYOUT)}</span>
            <span className="absolute inset-y-0 right-0" aria-label={`${fmt(PAYOUT)} sweeps coins`}>{fmt(value)}</span>
          </strong>
          <small className="pb-1.5 pl-1 text-[13px] font-extrabold leading-none text-[#ffcf5a]">SC</small>
        </div>
        <p className="relative m-0 mt-2.5 text-xs font-semibold leading-none text-[#8a96c0]">Sample figures</p>
      </div>
    </section>
  );
}

/* ---------- Feeling lucky (slot reels) ---------- */
const REEL_MS = [1200, 1550, 1900];
const EASE = 'cubic-bezier(.15,.85,.25,1)';

function Reel({ items, go, ms, spinning, ring }) {
  const n = items.length;
  const style = n > 1 && go
    ? { transform: `translateY(-${((n - 1) / n) * 100}%)`, transition: `transform ${ms}ms ${EASE}` }
    : { transform: 'translateY(0)' };
  return (
    <div className={`relative aspect-[352/294] overflow-hidden rounded-[10px] bg-[#1b0f3a] ${ring ? 'animate-ring-pulse ring-2 ring-[#ffcf5a] motion-reduce:animate-none' : ''}`}>
      <div className={`flex flex-col ${spinning ? 'blur-[3px]' : ''}`} style={style}>
        {items.map((g, k) => (
          <img key={`${g.id}-${k}`} src={g.image} alt="" width="352" height="294" className="block aspect-[352/294] w-full flex-none object-cover" />
        ))}
      </div>
    </div>
  );
}

function FeelingLucky() {
  const reduced = useReducedMotion();
  const timers = useRef([]);
  const [shown, setShown] = useState([G['olympus-strike'], G['blue-dragon-777'], G['dragon-tiger']]);
  const [strips, setStrips] = useState(null);
  const [go, setGo] = useState(false);
  const [stopped, setStopped] = useState([true, true, true]);
  const [spinning, setSpinning] = useState(false);
  const [result, setResult] = useState(null);

  useEffect(() => () => timers.current.forEach(clearTimeout), []);
  const later = (fn, ms) => { timers.current.push(setTimeout(fn, ms)); };

  const roll = () => {
    if (spinning) return;
    timers.current.forEach(clearTimeout);
    timers.current = [];
    const chosen = GAMES[rand(GAMES.length)];
    const others = GAMES.filter((g) => g !== chosen);
    const finals = [others[rand(others.length)], chosen, others[rand(others.length)]];
    setResult(null);
    if (reduced) { setStrips(null); setShown(finals); setResult(chosen); return; }
    setStrips(finals.map((f, r) => [shown[r], ...Array.from({ length: 6 }, () => GAMES[rand(GAMES.length)]), f]));
    setGo(false);
    setStopped([false, false, false]);
    setSpinning(true);
    requestAnimationFrame(() => requestAnimationFrame(() => setGo(true)));
    REEL_MS.forEach((ms, r) => later(() => setStopped((s) => s.map((v, k) => (k === r ? true : v))), ms));
    later(() => { setShown(finals); setResult(chosen); setSpinning(false); }, REEL_MS[2] + 100);
  };

  return (
    <section className="pt-[26px]">
      <div className="relative isolate mx-3 overflow-hidden rounded-[26px] bg-[radial-gradient(100%_70%_at_100%_0,rgba(254,73,243,.32),transparent_60%),linear-gradient(180deg,#2c1060,#170a30)] px-4 pb-4 pt-[22px] shadow-[inset_0_0_0_1.5px_rgba(255,207,90,.45),0_24px_50px_rgba(0,0,0,.4)] md:mx-auto md:max-w-[720px]">
        <img
          src={result ? GENIE.celebrate : GENIE.think} alt="" aria-hidden="true"
          style={{ transform: result ? 'rotate(-4deg)' : 'rotate(0)', transition: 'transform .7s cubic-bezier(.34,1.56,.64,1)' }}
          className="absolute -right-3 -top-1 -z-[1] block h-32 [-webkit-mask-image:linear-gradient(180deg,#000_72%,transparent)] [mask-image:linear-gradient(180deg,#000_72%,transparent)]"
        />
        <span className="text-[11px] font-bold uppercase leading-[1.2] tracking-[.18em] text-[#ffcf5a]">Genie&rsquo;s pick</span>
        <h2 className={`m-0 mt-2 text-[30px] font-extrabold leading-none tracking-[-0.03em] text-white ${display}`}>
          Feeling <em className={`font-normal italic text-[#ffcf5a] ${serif}`}>lucky?</em>
        </h2>
        <p className="m-0 mt-1.5 max-w-[15em] text-sm leading-[1.45] text-[#d8dffb]">Can&rsquo;t choose? Let the Genie pick your next game from the arcade.</p>
        <div className="mt-4 flex items-center gap-2.5">
          <div className="grid flex-1 grid-cols-3 gap-2 rounded-2xl bg-[#0b0618] p-2 shadow-[inset_0_0_0_2px_rgba(254,73,243,.8),0_0_24px_rgba(254,73,243,.35)]">
            {[0, 1, 2].map((r) => (
              <Reel key={r} items={strips ? strips[r] : [shown[r]]} go={go} ms={REEL_MS[r]} spinning={spinning && !stopped[r]} ring={Boolean(result) && r === 1} />
            ))}
          </div>
          <span aria-hidden="true" className="relative h-24 w-3.5 flex-none rounded-[7px] bg-gradient-to-r from-[#9a9aa8] via-[#e8e8f0] to-[#8a8a98]">
            <span
              style={{ transform: spinning ? 'translateY(70px)' : 'translateY(0)', transition: 'transform .35s ease-in-out' }}
              className="absolute -top-3.5 left-1/2 -ml-3 h-6 w-6 rounded-full bg-[radial-gradient(circle_at_35%_30%,#ff9fe0,#fe49f3_45%,#9a0590)] shadow-[0_4px_10px_rgba(0,0,0,.4)]"
            />
          </span>
        </div>
        <div className="mt-3.5 flex min-h-[58px] flex-col items-start gap-1" aria-live="polite">
          <span className="text-[10.5px] font-extrabold uppercase leading-none tracking-[.16em] text-[#ff85f8]">Your game</span>
          {result ? (
            <div key={result.id} className="flex animate-rise flex-wrap items-center gap-x-3 gap-y-1.5 motion-reduce:animate-none">
              <b className="text-[15px] font-bold leading-[1.4] text-white">{result.name} · {meta(result)}</b>
              <a href={ROUTES.signup} className={`${PRIMARY_BTN} min-h-8 px-3.5 text-[11px]`}>Play now</a>
            </div>
          ) : (
            <b className="text-[13.5px] font-semibold leading-[1.4] text-[#d8dffb]">{spinning ? 'Spinning…' : 'Tap the button and the Genie will choose'}</b>
          )}
        </div>
        <button type="button" onClick={roll} disabled={spinning} className={`${PRIMARY_BTN} mt-3 min-h-[50px] w-full px-6 text-sm shadow-[0_10px_28px_rgba(254,73,243,.4)] hover:shadow-[0_14px_34px_rgba(254,73,243,.55)] active:!scale-[.98] disabled:cursor-default disabled:opacity-70 disabled:hover:translate-y-0`}>
          <Ico d={SPARKLE} className="block h-[18px] w-[18px]" />{result ? 'Pick again' : 'Pick a game'}
        </button>
      </div>
    </section>
  );
}

export default function ArcadeLobby() {
  return (
    <div className="min-w-0 pb-6 font-['Figtree',sans-serif] text-[#d8dffb] [&_*]:box-border">
      <HighScores />
      <Top5 />
      <PlatformRow />
      <GameRows />
      <HotMachines />
      <Row icon={<Ico d={CROWN} />} title="Table & fish" sub="Classics and fish tables" className="pt-6">
        {cards(['roulette-royale', 'dragon-tiger', 'dice-deluxe', 'fish-hunter'])}
      </Row>
      <ArcadePayouts />
      <Row icon={<Ico d={STAR} />} title="Dinero showcase" sub="Player favourites" className="pt-6" auto>
        {cards(['lucky-fortune', 'pirate-treasure', 'sweet-bonanza', 'olympus-strike', 'golden-queen', 'cash-machine-slot'])}
      </Row>
      <FeelingLucky />
      <Row icon={<Ico d={FLAME} />} title="Trending now" sub="Most played today" className="pt-6">
        {cards(['golden-queen', 'olympus-strike', 'sweet-bonanza', 'fish-hunter', 'wild-west-slots'], () => ({ badge: <>{flameIco}Hot</>, badgeClass: HOT }))}
      </Row>
      <Row icon={<Ico d={SPARKLE} />} title="Fresh releases" sub="Added this week" className="pt-6">
        {cards(['pirate-treasure', 'dice-deluxe', 'lucky-fortune', 'cash-machine-slot', 'blue-dragon-777'], () => ({ badge: <>{sparkleIco}New</>, badgeClass: 'bg-gradient-to-b from-[#00ff88] to-[#00e87a] !text-[#04281f]' }))}
      </Row>
    </div>
  );
}
