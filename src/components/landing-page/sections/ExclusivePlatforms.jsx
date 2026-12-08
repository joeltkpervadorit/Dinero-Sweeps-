const platforms = [
  ['Orion Stars', '/assets/platforms/exclusive/orion-stars.webp'],
  ['Cash Machine', '/assets/platforms/exclusive/cashmachine.webp'],
  ['Mafia', '/assets/platforms/exclusive/mafia.webp'],
  ['Milky Ways', '/assets/platforms/exclusive/milkyway.webp'],
  ['Golden Dragon', '/assets/platforms/exclusive/golden-dragon.webp'],
  ['Panda Master', '/assets/platforms/pandamaster.webp'],
  ['Fire Kirin', '/assets/platforms/exclusive/firekirin.webp'],
  ['Game Vault', '/assets/platforms/exclusive/gamevault.webp'],
  ['Vegas Sweeps', '/assets/platforms/exclusive/vegas-sweep.webp'],
  ['Vegas Roll', '/assets/platforms/exclusive/vegas-roll.webp'],
  ['Juwa', '/assets/platforms/exclusive/juwa.webp'],
  ['Dragon Fury', '/assets/platforms/exclusive/dragon-fury.jpg'],
];

export default function ExclusivePlatforms() {
  return (
    <section className="sec plsec" id="platforms" aria-label="Exclusive Platform">
      <div className="wrap sh xpl-h">
        <h2 className="h2 rv"><span className="ln"><i>Exclusive <em>Platform</em></i></span></h2>
      </div>
      <div className="wrap">
        <div className="glg xpl">
          {platforms.map(([name, image]) => (
            <a className="gc-t" href="#lobby" key={name} aria-label={name}>
              <span className="ga"><img src={image} alt={name} width="352" height="352" loading="lazy" decoding="async" /></span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
