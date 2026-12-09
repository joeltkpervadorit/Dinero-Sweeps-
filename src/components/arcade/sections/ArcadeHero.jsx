import { GENIE, art } from '@/components/arcade/lobby/shared.jsx';

/* Games that orbit the genie (see .ah-* in arcade-motion.css). */
const ORBIT = [
  'golden-queen', 'olympus-strike', 'fish-hunter', 'blue-dragon-777', 'sweet-bonanza',
  'roulette-royale', 'pirate-treasure', 'lucky-fortune', 'cash-machine-slot', 'wild-west-slots',
];

const pixel = "font-['Russo_One',sans-serif]";
const sans = "font-['Montserrat',sans-serif]";
const rise = 'animate-rise motion-reduce:animate-none';
const delay = (ms) => ({ animationDelay: `${ms}ms` });
/* Marquee bulbs: a row of dots tiled along each edge. */
const bulbs = (dir) => ({
  backgroundImage: 'radial-gradient(circle,#ff3b8d 0 3px,transparent 3.5px)',
  backgroundSize: dir === 'x' ? '26px 8px' : '8px 26px',
  backgroundRepeat: dir === 'x' ? 'repeat-x' : 'repeat-y',
  filter: 'drop-shadow(0 0 3px rgba(255,59,141,.9))',
});

export default function ArcadeHero() {
  return (
    <section className="relative isolate mx-3 mt-3 overflow-hidden rounded-[22px] bg-[radial-gradient(90%_55%_at_50%_0,rgba(255,51,120,.28),transparent_70%),linear-gradient(180deg,#1d0b3e,#12072a)] shadow-[inset_0_0_0_1.5px_rgba(255,59,141,.45),0_24px_50px_rgba(0,0,0,.4)] md:mx-6 md:rounded-[28px]">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 opacity-40 [background:repeating-linear-gradient(0deg,rgba(0,0,0,.25)_0_1px,transparent_1px_3px)]" />
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-3 top-3 z-[5] h-2" style={bulbs('x')} />
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-3 bottom-3 z-[5] h-2" style={bulbs('x')} />
      <div aria-hidden="true" className="pointer-events-none absolute inset-y-3 left-3 z-[5] w-2" style={bulbs('y')} />
      <div aria-hidden="true" className="pointer-events-none absolute inset-y-3 right-3 z-[5] w-2" style={bulbs('y')} />

      <div className="relative z-[2] px-5 pb-6 pt-12 text-center md:px-16 md:pb-8 md:pt-16">
        <span className={`block text-[12px] font-bold uppercase tracking-[.3em] text-[#5fe3ff] md:text-sm ${sans} ${rise}`}>Bitsky Arcade</span>
        <h1 className={`m-0 mt-4 text-[clamp(30px,9vw,44px)] font-normal uppercase leading-[1.05] tracking-[.01em] md:text-6xl lg:text-7xl ${pixel}`}>
          <span className={`block text-white [text-shadow:0_3px_0_rgba(0,0,0,.35)] ${rise}`} style={delay(100)}>Insert coin.</span>
          <span className={`block bg-gradient-to-b from-[#ff5a7a] to-[#e0123c] bg-clip-text text-transparent [filter:drop-shadow(0_3px_0_rgba(0,0,0,.35))] ${rise}`} style={delay(200)}>Play anything.</span>
        </h1>
        <p className={`mx-auto mb-0 mt-5 max-w-[26em] px-3 text-[14px] leading-[1.55] text-[#c9c3e6] md:text-base ${sans} ${rise}`} style={delay(300)}>
          Crash, fishing, shooters and instant wins — quick rounds, one tap to play.
        </p>

        {/* Stage: genie in the middle, games orbiting around his waist on a tilted ring. */}
        <div aria-hidden="true" className={`ah-stage relative mx-auto mt-3 h-[290px] w-full max-w-[720px] md:mt-5 md:h-[450px] ${rise}`} style={delay(400)}>
          {/* floor glow under the ring */}
          <div className="absolute left-1/2 top-[63%] h-[34%] w-[110%] max-w-[660px] -translate-x-1/2 -translate-y-1/4 rounded-[50%] bg-[radial-gradient(closest-side,rgba(255,59,141,.45),rgba(123,60,255,.18)_60%,transparent)] blur-md md:top-[66%]" />
          <div className="absolute left-1/2 top-[63%] h-[22%] w-[92%] max-w-[600px] -translate-x-1/2 -translate-y-1/4 rounded-[50%] border border-[#ff3b8d]/40 shadow-[0_0_24px_rgba(255,59,141,.35)] md:top-[66%]" />
          <div className="ah-scene">
            <div className="absolute left-1/2 top-[14%] w-[96%] max-w-[520px] -translate-x-1/2 md:top-[6%]">
              <img src={GENIE.welcome} alt="" width="650" height="312" className="block h-auto w-full animate-pop-float drop-shadow-[0_0_30px_rgba(255,59,141,.45)] motion-reduce:animate-none" />
            </div>
            <div className="ah-ring">
              {ORBIT.map((k, i) => (
                <span key={k} className="ah-card" style={{ '--a': `${(i * 360) / ORBIT.length}deg` }}>
                  <span className="ah-face">
                    <img src={art(k)} alt="" width="352" height="294" className="block aspect-[352/294] h-auto w-full rounded-lg object-cover shadow-[0_10px_22px_rgba(0,0,0,.55)] ring-1 ring-[#ff3b8d]/50" />
                  </span>
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
