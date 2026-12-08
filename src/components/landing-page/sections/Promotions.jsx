export default function Promotions() {
  return (
    <section className="sec wrap" id="promotions" aria-label="Promotions" style={{"paddingTop": "24px"}}>
      <div className="pmg">
        <article className="pm pm1">
          <div className="pm-art"><span className="pm-tag"><i />Rewards</span><span className="art"><img src="/assets/promo-rewards.webp" alt="Dino presenting a chest of rewards" loading="lazy" data-asset="promo-rewards" /></span><img className="pm-cn c1" src="/assets/prop-crown-coin.webp" alt="" aria-hidden="true" loading="lazy" /><img className="pm-cn c2" src="/assets/prop-crown-coin.webp" alt="" aria-hidden="true" loading="lazy" /><img className="pm-cn c3" src="/assets/prop-pink-gem.webp" alt="" aria-hidden="true" loading="lazy" /></div>
          <div className="pm-tx">
            <span className="kick">Rewards &amp; promotions</span>
            <h3 className="h3">Unlock more ways <em>to enjoy.</em></h3>
            <p>Every visit brings new opportunities to enjoy perks. Explore promotions designed to keep things exciting, from daily login rewards to spin-the-wheel surprises, challenges, referral rewards and VIP benefits. Offer details will be confirmed.</p>
            <span className="btn" aria-disabled="true">Explore All Promotions</span>
          </div>
        </article>
        <article className="pm pm2">
          <div className="pm-art"><span className="pm-tag"><i />Tournaments</span><span className="art"><img src="/assets/promo-tournament.webp" alt="Dino celebrating beside a golden tournament trophy" loading="lazy" data-asset="promo-tournament" /></span><img className="pm-cn c1" src="/assets/prop-crown-coin.webp" alt="" aria-hidden="true" loading="lazy" /><img className="pm-cn c2" src="/assets/prop-crown-coin.webp" alt="" aria-hidden="true" loading="lazy" /><img className="pm-cn c3" src="/assets/prop-pink-gem.webp" alt="" aria-hidden="true" loading="lazy" /></div>
          <div className="pm-tx">
            <span className="kick">Tournaments</span>
            <h3 className="h3">Your tournament <em>adventure awaits.</em></h3>
            <p>Join tournaments, challenge fellow players, climb the leaderboards and prove your skills for a chance to unlock rewards. Every tournament is a new chance to compete and chase your spot among the top players. Are you ready to take the challenge?</p>
            <span className="btn" aria-disabled="true">Join The Tournament</span>
          </div>
        </article>
      </div>
    </section>
  );
}
