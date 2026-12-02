'use client'

import { LEADERS } from '../data/home'

// "Biggest weekly win" — top 3 medals + 10 rows. Replace LEADERS with API data.
export default function Leaderboard() {
  return (
    <section className="hs">
      <div className="lb">
        <div className="lb-ban"><span>Biggest <em>weekly win</em></span></div>
        <div className="lb-top">
          {[1, 2, 3].map((i) => (
            <div className={`lb-p g${i}`} key={i}><span className="md">{i}</span><div><small>Player</small><b>{LEADERS[i - 1][0]}</b></div></div>
          ))}
        </div>
        <div className="lb-t">
          {LEADERS.map(([name, multi, win], k) => {
            const i = k + 1
            return (
              <div className={`lb-r${i <= 3 ? ` g${i}` : ''}`} key={name}>
                {i <= 3 ? <span className="md">{i}</span> : <span className="lb-n">{i}</span>}
                <b>{name}</b>
                <div><small>Multi</small><span>{multi}</span></div>
                <div><small>Total win</small><span className="lb-w"><i />{win}</span></div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
