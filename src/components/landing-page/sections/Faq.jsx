const FAQS = [
  {
    q: "What is Dinero Sweeps?",
    a: "Dinero Sweeps is an online sweepstakes-style gaming platform with slots, arcade-style games and more, playable on mobile, tablet and desktop in any modern browser.",
  },
  {
    q: "Is Dinero Sweeps a legitimate sweepstakes platform?",
    a: "Dinero Sweeps is designed to run as a sweepstakes promotion with published Official Rules, a free method of entry and identity verification before any redemption. Full rules and sponsor details will be published once they have been confirmed.",
  },
  {
    q: "What are Gold Coins and Sweeps Coins?",
    a: "Gold Coins (GC) are virtual coins for entertainment play only and have no cash value. Sweeps Coins (SC) are promotional credits that may be redeemed for prizes, subject to verification and eligibility requirements.",
  },
  {
    q: "Who is eligible, and where is it available?",
    a: "You must be 18 or older, and some states may require a higher minimum age. Sweeps Coins promotions are limited to eligible jurisdictions and are void where prohibited by law. The current list will be published in the Official Rules.",
  },
  {
    q: "How do I verify my account (KYC)?",
    a: "Identity verification is required before any redemption. You will be asked to provide a valid government-issued ID and may be asked for further documents. Steps and timing will be confirmed with account launch.",
  },
  {
    q: "How do I redeem my Sweeps Coins?",
    a: "Once your account is verified, redemption requests are made from your account. Available payout methods, limits and delivery times will be published once they have been confirmed.",
  },
  {
    q: "Is any purchase required to play or win?",
    a: "No purchase is necessary to enter or win in an eligible sweepstakes. A free alternative method of entry will be described in the Official Rules once confirmed.",
  },
  {
    q: "How do I contact support?",
    a: "Support contact details will be listed here once confirmed. Account creation is not currently available on this landing page.",
  },
];

export default function Faq() {
  return (
    <section className="sec wrap faq" id="faq" aria-label="Frequently Asked Questions">
      <div className="sh">
        <span className="kick">Frequently asked questions</span>
        <h2 className="h2 rv"><span className="ln"><i>Good questions.</i></span><span className="ln"><i><em>Straight answers.</em></i></span></h2>
        <span className="lnk">Landing page FAQ <svg className="ic" viewBox="0 0 24 24" aria-hidden="true"><use href="#i-arrow" /></svg></span>
      </div>
      <div className="fqs">
        {FAQS.map(({ q, a }) => (
          <details className="fq" key={q}>
            <summary>{q}<span className="fq-i" aria-hidden="true" /></summary>
            <p>{a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
