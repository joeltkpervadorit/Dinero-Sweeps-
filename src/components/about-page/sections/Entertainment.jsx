import Link from 'next/link';
import ArcadeIcon from '@/components/arcade/components/ArcadeIcon.jsx';
import SectionHead from '@/components/arcade/components/SectionHead.jsx';
import { GAMES } from '@/components/arcade/data/arcade.js';
import { EXCLUSIVE_PLATFORMS } from '@/components/site/platforms.js';
import { WHY_PLAY } from '@/components/about-page/data/about.js';

const [lead, ...rest] = WHY_PLAY.features;
const ART = GAMES.slice(0, 6);
const POSTERS = EXCLUSIVE_PLATFORMS.slice(0, 8);

function Illus({ f }) {
  if (f.pointer) {
    return (
      <span className="ab-ill ab-wheel" aria-hidden="true">
        <img className="whl" src={f.img} alt="" width="160" height="160" loading="lazy" />
        <img src={f.pointer} alt="" width="160" height="160" loading="lazy" />
      </span>
    );
  }
  return <img className="ab-ill" src={f.img} alt="" width="160" height="160" loading="lazy" aria-hidden="true" />;
}

/* Endless Entertainment: the five "Why play" reasons as a bento grid. The lead card carries a drifting
   game-art strip into the Arcade; an extra card shows the Exclusive Platform posters and links to /platforms. */
export default function Entertainment() {
  return (
    <section className="ab-fun ab-chap" id="ab-fun" aria-labelledby="ab-fun-h">
      <SectionHead id="ab-fun-h" icon="slot" title={WHY_PLAY.title} />
      <p className="lead ab-sub">{WHY_PLAY.lead}</p>
      <div className="ab-bento">
        <article className="ab-tile ab-tile-lead ab-glow ar-rv">
          <div className="ab-tile-tx">
            <Illus f={lead} />
            <h3>{lead.title}</h3>
            <p>{lead.text}</p>
            <Link className="lnk" href={lead.href}>{lead.cta} <ArcadeIcon name="arrow" /></Link>
          </div>
          <div className="ab-reel" aria-hidden="true">
            <div className="ab-reel-in">
              {[...ART, ...ART].map((g, i) => <img key={`${g.id}-${i}`} src={g.image} alt="" width="176" height="147" loading="lazy" />)}
            </div>
          </div>
        </article>

        {rest.map((f, i) => (
          <article className={`ab-tile ab-glow ar-rv t-${f.id}`} key={f.id} style={{ '--d': `${(i + 1) * 80}ms` }}>
            <Illus f={f} />
            <h3>{f.title}</h3>
            <p>{f.text}</p>
          </article>
        ))}

        <Link className="ab-tile ab-tile-pf ab-glow ar-rv" href={WHY_PLAY.platforms.href}>
          <span className="ab-pf-wall" aria-hidden="true">
            {POSTERS.map((p) => <img key={p.id} src={p.image} alt="" width="120" height="120" loading="lazy" />)}
          </span>
          <span className="ab-pf-tx">
            <span className="pg-k">{WHY_PLAY.platforms.kicker}</span>
            <strong>{WHY_PLAY.platforms.title}</strong>
            <span>{WHY_PLAY.platforms.text}</span>
            <span className="lnk">{WHY_PLAY.platforms.cta} <ArcadeIcon name="arrow" /></span>
          </span>
        </Link>
      </div>
    </section>
  );
}
