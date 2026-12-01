import { COIN, GENIE, art, display, serif } from '@/components/arcade/lobby/shared.jsx';

/* Each card keeps its fan transform in --fan; the deal-in keyframe starts 30px lower and ends on it. */
const FAN = [
  ['olympus-strike', '[--fan:translateX(-170%)_rotate(-16deg)_scale(.86)]'],
  ['fish-hunter', '[--fan:translateX(-118%)_rotate(-8deg)_scale(.94)] z-[1]'],
  ['golden-queen', '[--fan:translateX(-50%)_translateY(-10%)_scale(1.14)] z-[3] shadow-[0_18px_40px_rgba(254,73,243,.45)] ring-2 ring-[#ffcf5a]'],
  ['sweet-bonanza', '[--fan:translateX(18%)_rotate(8deg)_scale(.94)] z-[1]'],
  ['roulette-royale', '[--fan:translateX(70%)_rotate(16deg)_scale(.86)]'],
];

const rise = 'animate-rise motion-reduce:animate-none';
const delay = (ms) => ({ animationDelay: `${ms}ms` });

export default function ArcadeHero() {
  return (
    <section className="relative isolate mx-3 mt-3 overflow-hidden rounded-[26px] bg-[radial-gradient(110%_60%_at_50%_0,rgba(254,73,243,.34),transparent_65%),radial-gradient(90%_60%_at_50%_100%,rgba(123,60,255,.35),transparent_70%),linear-gradient(180deg,#2a0f52,#160a30)] shadow-[inset_0_0_0_1.5px_rgba(255,207,90,.4),0_24px_50px_rgba(0,0,0,.4)] md:mx-6 md:rounded-[32px]">
      <div className="relative px-[18px] pt-[34px] text-center md:px-10 md:pt-12 lg:grid lg:grid-cols-2 lg:items-center lg:gap-8 lg:px-16 lg:pt-0 lg:text-left">
        <div className="relative z-[4] lg:py-16">
          <span className={`inline-flex items-center gap-2 text-[11px] font-bold uppercase leading-[1.2] tracking-[.18em] text-[#ffcf5a] ${rise}`}>Dinero Arcade</span>
          <h1 className={`m-0 mt-2.5 text-balance text-[clamp(34px,10.4vw,48px)] font-extrabold leading-[.98] tracking-[-0.035em] text-white md:text-[56px] lg:text-[68px] ${display}`}>
            <span className={`block ${rise}`} style={delay(100)}>Rub the lamp.</span>
            <em className={`block bg-gradient-to-b from-[#fff1c2] via-[#ffd66b] to-[#f5a623] bg-clip-text pr-[.06em] text-[1.08em] font-normal italic tracking-[-0.01em] text-transparent ${serif} ${rise}`} style={delay(200)}>Play anything.</em>
          </h1>
          <p className={`m-0 mx-auto mt-2.5 max-w-[22em] text-[14.5px] leading-[1.5] text-[#d8dffb] md:text-base lg:mx-0 lg:max-w-[26em] ${rise}`} style={delay(300)}>
            Fish tables, slots, table classics and 11 game platforms. Quick rounds, one tap to play.
          </p>
          <div className="mt-3.5 flex flex-wrap justify-center gap-1.5 lg:justify-start">
            {[[COIN.gc, 'Gold Coins · for fun'], [COIN.sc, 'Sweeps Coins · prize play']].map(([src, label], i) => (
              <span key={src} className={`inline-flex items-center gap-1.5 rounded-full bg-[#0d0820]/50 py-[5px] pl-[5px] pr-2.5 text-[11.5px] font-bold leading-none text-[#efe8ff] ring-1 ring-inset ring-white/10 ${rise}`} style={delay(400 + i * 100)}>
                <img src={src} alt="" width="20" height="20" className="block h-5 w-5 object-contain" />{label}
              </span>
            ))}
          </div>
        </div>
        <div aria-hidden="true" className="relative mt-1.5 h-[76vw] max-h-[340px] md:h-[360px] md:max-h-none lg:mt-0 lg:h-[460px]">
          <div className="absolute left-1/2 top-[4%] z-[1] w-[104%] max-w-[500px] -translate-x-1/2 lg:top-[8%] lg:max-w-[580px]">
            <img src={GENIE.welcome} alt="" width="650" height="312" className="block h-auto w-full animate-pop-float motion-reduce:animate-none" />
          </div>
          <img src={COIN.gc} alt="" className="absolute left-[5%] top-[16%] z-[3] block w-[34px] animate-bob drop-shadow-[0_8px_12px_rgba(0,0,0,.45)] motion-reduce:animate-none" />
          <img src={COIN.sc} alt="" className="absolute right-[6%] top-[10%] z-[3] block w-[30px] animate-bob drop-shadow-[0_8px_12px_rgba(0,0,0,.45)] motion-reduce:animate-none" style={delay(-1400)} />
          <img src={COIN.gc} alt="" className="absolute right-[12%] top-[46%] z-[3] block w-[22px] animate-bob blur-[1px] motion-reduce:animate-none" style={delay(-2600)} />
          <div className="absolute inset-x-0 bottom-[5%] z-[2] h-1/2">
            {FAN.map(([k, t], i) => (
              <span key={k} style={delay(300 + i * 90)} className={`absolute bottom-0 left-1/2 block aspect-[352/294] w-[30%] origin-[50%_120%] animate-deal-in overflow-hidden rounded-xl shadow-[0_14px_28px_rgba(0,0,0,.5)] ring-[1.5px] ring-white/20 [transform:var(--fan)] motion-reduce:animate-none md:w-[26%] ${t}`}>
                <img src={art(k)} alt="" width="352" height="294" className="block h-full w-full object-cover" />
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
