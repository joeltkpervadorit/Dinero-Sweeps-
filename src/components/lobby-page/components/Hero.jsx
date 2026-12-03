'use client'

import Countdown from './Countdown'
import useHeroSlider from '../hooks/useHeroSlider'
import { ROUTES } from '../data/home'

// 4 slides: Happy Hour (countdown) · Tournament (prize list) · Treasure awaits · Daily spin.
// All text is live HTML on top of the art (art has NO baked text). Replace "#" hrefs with real routes.
export default function Hero({ happyHourEndsAt }) {
  const { track, cur, go } = useHeroSlider(4)
  const on = (i) => (cur === i ? ' on' : '')
  return (
    <section className="hh" aria-label="Featured">
      <div className="hh-tr" ref={track}>
        {/* 1 · Happy Hour */}
        <article className={`hh-s hy${on(0)}`}>
          <img className="hy-bg" src="/lobby/hero/happy-hour.webp" alt="" width="1200" height="825" fetchPriority="high" />
          <div className="hh-tx hy-tx">
            <span className="hy-live"><i />Live now</span>
            <h1 className="hy-t">Happy Hour</h1>
            <p className="hy-p">Claim extra rewards for a limited time!</p>
            <Countdown endsAt={happyHourEndsAt} />
            <a className="hy-b" href={ROUTES.stores}>Claim bonus <span aria-hidden="true">›</span></a>
          </div>
        </article>

        {/* 2 · Tournament */}
        <article className={`hh-s hy ht${on(1)}`}>
          <img className="hy-bg" src="/lobby/hero/tournament.webp" alt="" width="1200" height="827" loading="lazy" />
          <div className="hh-tx hy-tx ht-tx">
            <h2 className="ht-t"><span>Tournament</span><em>is live!</em></h2>
            <div className="ht-pool"><small>Total prize pool</small><b><span className="sc">1,000 SC</span> + 6,000,000 GC</b></div>
            <ol className="ht-pr">
              {[['1st', 400], ['2nd', 300], ['3rd', 200]].map(([o, sc], i) => (
                <li key={o}><i className={`md m${i + 1}`}>{o}</i><span><span className="sc">{sc} SC</span> + 1,000,000 GC</span></li>
              ))}
            </ol>
            <p className="ht-p">The leaderboard is yours to conquer!</p>
            <div className="ht-ac">
              <a className="hy-b ht-b" href={ROUTES.arcade}>Join now <span aria-hidden="true">›</span></a>
              <a className="ht-c" href={ROUTES.stores}><i aria-hidden="true">⚡</i>Flash sale</a>
              <a className="ht-c" href={ROUTES.about}><i aria-hidden="true">👥</i>Refer a friend</a>
              <a className="ht-c" href={ROUTES.arcade}><i aria-hidden="true">🎁</i>Daily rewards</a>
            </div>
          </div>
        </article>

        {/* 3 · Treasure awaits */}
        <article className={`hh-s hy hq${on(2)}`}>
          <img className="hy-bg" src="/lobby/hero/treasure-awaits.webp" alt="" width="1200" height="827" loading="lazy" />
          <div className="hh-tx hy-tx hq-tx">
            <h2 className="hq-t"><span>Your next</span><em>Treasure</em><span>awaits!</span></h2>
            <p className="hq-p">Explore exciting games, discover <b>daily rewards</b> and unlock new adventures.</p>
            <a className="hy-b hq-b" href={ROUTES.arcade}>Explore rewards <span aria-hidden="true">›</span></a>
            <a className="hq-c" href={ROUTES.arcade}><i aria-hidden="true">🎁</i>Daily rewards</a>
          </div>
        </article>

        {/* 4 · Daily spin */}
        <article className={`hh-s${on(3)}`}>
          <span className="ph" style={{ background: 'url(/lobby/hero/spin-wheel.webp) center/cover no-repeat' }} />
          <div className="hh-tx">
            <span className="hh-k">Daily spin</span>
            <h2 className="hh-t">Spin the golden <em>wheel</em></h2>
            <p className="hh-p">Gems, coins and surprises waiting every day.</p>
            <a className="btn sm" href={ROUTES.arcade}>Spin now</a>
          </div>
        </article>
      </div>
      <div className="hh-d">
        {[0, 1, 2, 3].map((i) => <button key={i} type="button" aria-label={`Slide ${i + 1}`} aria-current={cur === i ? 'true' : 'false'} onClick={() => go(i)} />)}
      </div>
    </section>
  )
}
