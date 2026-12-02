/* About Us copy. Every string comes from WEBSITE_CONTENT_DOCUMENT.md — the source section is noted on each block.
   The content document has no dedicated About page, so the page is assembled from the brand copy that describes
   who Dinero Sweeps is (hero, Why Play, Why Players Choose Us, How To Play, reviews, footer legal text).
   Company / operator and contact details are not confirmed for Dinero Sweeps (the shared footer marks them
   "pending confirmation"), so they are shown the same way here instead of being copied from another brand. */


export const ROUTES = {
  home: '/',
  arcade: '/arcade',
  platforms: '/platforms',
  signup: '/lobby', // Sign up / Log in land on the lobby (no auth backend yet)
  login: '/lobby',
};

/* Footer tag (AppShell) + Why Play lead + new player reward (signup promo panel). */
export const HERO = {
  kicker: 'About Us',
  title: ['America’s Premier', 'Free', 'Sweepstakes Casino.'],
  lead: 'Social casino and platform games built for nonstop entertainment. A smooth experience so you can focus on playing.',
  reward: { label: 'New player reward', amount: '10,000 GC + 2 SC' },
  trust: ['SSL Secured', 'Certified Fair Play', '38 US States'],
};

/* Signup promo panel social proof, hero trust badge, Why Choose Us. `count` drives the count-up. */
export const STATS = [
  { count: 50000, suffix: '+', label: 'Happy Players' },
  { count: 4.8, decimals: 1, suffix: '/5', label: 'Player Rating' },
  { count: 38, label: 'Eligible US States' },
  { text: '24/7', label: 'Support' },
];

export const TICKER = [
  'Free to Play', 'No Purchase Necessary', 'Certified Fair Play', 'SSL Secured',
  '24/7 Support', 'Weekly New Releases', 'Refer & Earn', '18+ Only',
];

/* In-page chapters (sticky nav + scroll spy). */
export const CHAPTERS = [
  { id: 'ab-promise', label: 'Our Promise' },
  { id: 'ab-fair', label: 'Fair Play' },
  { id: 'ab-fun', label: 'Entertainment' },
  { id: 'ab-safe', label: 'Safety & Support' },
  { id: 'ab-steps', label: 'How To Play' },
  { id: 'ab-voices', label: 'Players' },
  { id: 'ab-legal', label: 'Legal' },
];

/* Footer "About" text + Why Play feature 1. */
export const PROMISE = {
  kicker: 'Our promise',
  statement: 'It is always free to enter or win sweepstakes promotions and prizes.',
  highlight: ['free', 'win'],
  body: 'Enjoy casino-style entertainment anytime. No purchase required. Log in daily, collect rewards, and play just for fun.',
};

/* How To Play steps 1–3 (coins and redemption) + footer About text. */
export const COINS = [
  {
    id: 'gc', code: 'GC', name: 'Gold Coins', use: 'Use Gold Coins (GC) for fun',
    signup: '10,000 Gold Coins',
  },
  {
    id: 'sc', code: 'SC', name: 'Sweepstakes Coins', use: 'Use Sweepstakes Coins (SC) for prize play',
    signup: '2 Sweepstakes Coins',
  },
];

export const REDEEM = {
  title: 'Redeem Your SC',
  points: ['Debit card, bank, or gift cards', 'After you meet the play requirements'],
};

/* Why Play (start page section 8). `href` links the feature to the page that shows it. */
export const WHY_PLAY = {
  title: 'Why play at Dinero Sweeps?',
  lead: 'Every visit brings new perks. Explore promotions, daily login rewards, spin-the-wheel surprises, challenges, and VIP benefits.',
  features: [
    { id: 'releases', title: 'Games & Weekly New Releases', text: 'Explore slots, table games, and fish tables, with fresh releases dropping every week.',
      img: '/assets/icon-weekly-releases.webp', href: ROUTES.arcade, cta: 'Browse All Games' },
    { id: 'free', title: 'Free to Play', text: 'Enjoy casino-style entertainment anytime. No purchase required. Log in daily, collect rewards, and play just for fun.',
      img: '/assets/icon-free-to-play.webp' },
    { id: 'trusted', title: 'Trusted by Players', text: 'Join players who choose Dinero Sweeps for smooth gameplay, fair play, and reliable support.',
      img: '/assets/icon-trusted.webp' },
    { id: 'wheel', title: 'Spin the Wheel', text: 'Come back every day for a free spin. No purchase needed. Every spin is a chance to boost your rewards.',
      img: '/assets/icon-spin-wheel-wheel.webp', pointer: '/assets/icon-spin-wheel-pointer.webp' },
    { id: 'refer', title: 'Refer & Earn', text: 'Invite friends to join Dinero Sweeps and earn rewards when they sign up and play.',
      img: '/assets/icon-refer-earn.webp' },
  ],
  /* Platforms page banner copy, start page "Exclusive Platform". */
  platforms: { kicker: 'Exclusive Platform', title: 'Spend your winnings', text: 'Unlock exciting rewards instantly.', href: ROUTES.platforms, cta: 'All platforms' },
};

/* Why Players Choose Us (start page section 12) + FAQ page "Still need help?". */
export const WHY_CHOOSE = {
  title: 'Why Players Choose Us',
  features: [
    { id: 'redeem', title: 'Fast & Secure Redemptions', text: 'Quick, safe redemptions through trusted payment providers, so winnings are processed smoothly.', img: '/assets/icon-fast-redemptions.webp' },
    { id: 'support', title: '24/7 Support', text: 'Support is available around the clock. If you have a question, we are a message away.', img: '/assets/icon-support-247.webp' },
    { id: 'privacy', title: 'Privacy & Security', text: 'Strong security measures keep your personal information safe while you play.', img: '/assets/icon-privacy-security.webp' },
    { id: 'vip', title: 'VIP Perks & Rewards', text: 'Unlock exclusive rewards, bonuses, and priority benefits as you play.', img: '/assets/icon-vip-perks.webp' },
  ],
  help: { title: 'Still need help?', text: 'Our support team is available 24/7.' },
  badges: [
    { label: 'SSL Encrypted', img: '/assets/badge-secure-chip.webp' },
    { label: 'Your data is safe', img: '/assets/badge-shield.webp' },
    { label: 'Certified Fair Play', img: '/assets/badge-verified.webp' },
  ],
};

/* How To Play in 3 Easy Steps (start page section 11). */
export const STEPS = {
  title: 'How To Play in 3 Easy Steps',
  items: [
    { title: 'Sign Up & Get:', points: ['10,000 Gold Coins', '2 Sweepstakes Coins', 'Bonus on your first purchase'],
      img: '/assets/how-to-play-step-01.webp', alt: 'Genie holding golden welcome coins', cta: { label: 'Claim Now', href: ROUTES.signup } },
    { title: 'Play Slots, Fish, Tables, and More!', points: ['Use Gold Coins (GC) for fun', 'Use Sweepstakes Coins (SC) for prize play'],
      img: '/assets/how-to-play-step-02.webp', alt: 'Genie pointing to fish games and slot machines' },
    { title: 'Redeem Your SC', points: ['Debit card, bank, or gift cards', 'After you meet the play requirements'],
      img: '/assets/how-to-play-step-03.webp', alt: 'Genie presenting a golden redemption card' },
  ],
};

/* Hear it From Our Players (start page section 14). */
export const REVIEWS = {
  title: 'Hear it From Our Players',
  proof: [{ value: '50,000+', label: 'Happy Players' }, { value: '4.8/5', label: 'Player Rating' }],
  items: [
    { name: 'Maya R.', text: 'Support answers quickly and the game selection keeps growing. Redemptions have been straightforward.' },
    { name: 'Chris P.', text: 'Daily bonuses and a huge mix of slots. This is the social casino I open first.' },
    { name: 'Elena V.', text: 'Sign-up was simple and the coin packages are easy to understand. I keep coming back.' },
    { name: 'Jordan K.', text: 'Lots of platforms in one place, and the lobby loads fast on my phone.' },
  ],
};

/* Footer About text, FAQ "minimum age" answer, signup checkbox, footer guest legal line. */
export const LEGAL = {
  title: 'Legal Information',
  items: [
    { id: 'sweeps', title: 'Sweepstakes', text: 'It is always free to enter or win sweepstakes promotions and prizes. NO PURCHASE NECESSARY to participate in Sweepstakes. SWEEPSTAKES ARE VOID WHERE PROHIBITED BY LAW. For more information, please refer to the Sweeps Policy. Terms & Conditions apply. 18+.' },
    { id: 'age', title: 'Eligibility', text: 'You must be 18 years of age or older to participate. Some states may require a higher minimum age. Void where prohibited by law.' },
    { id: 'rules', title: 'Rules', text: 'NO PURCHASE REQUIRED to participate in the sweepstakes. Sweepstakes are VOID WHERE PROHIBITED BY LAW. Please refer to the FAQ and promotions rules. Players must be 18 or older.' },
  ],
  pending: [
    { label: 'Company details', value: 'Pending confirmation' },
    { label: 'Contact details', value: 'Pending confirmation' },
  ],
};

/* What's Waiting For You? (start page section 13). */
export const WAITING = {
  title: 'What’s Waiting For You?',
  items: [
    { title: 'First Time at Dinero Sweeps?', text: 'Jump in and claim your exclusive welcome rewards.', cta: 'Start Playing', img: '/assets/cta-welcome.webp' },
    { title: 'Fresh Rewards Await Every Day!', text: 'Come back daily and unlock your bonus.', cta: 'Check In Now', img: '/assets/cta-daily-rewards.webp' },
    { title: 'Tournament Glory Awaits!', text: 'Compete, climb the ranks, and go for the biggest wins.', cta: 'Join The Fun', img: '/assets/cta-tournament.webp' },
  ],
};
