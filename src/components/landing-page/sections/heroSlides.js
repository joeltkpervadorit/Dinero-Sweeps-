/* Hero carousel slides. Add a slide by adding an object here.
   img      : image path under /public
   fit      : 'cover' (full-bleed scene, default) or 'contain' (posters / cut-out art, shown whole with a glow)
   pos/posD : object-position on mobile / desktop for 'cover' images
   title    : plain lines, then `accent` is the gold italic last line
   cta      : main button; cta2 is the optional ghost button */
const heroSlides = [
  {
    img: '/assets/hero-genie-1122.webp', pos: '62% 0', posD: '50% 16%',
    eyebrow: 'Free-to-play social casino',
    title: ['Welcome', 'to Dinero'], accent: 'Sweeps.',
    text: 'A Rewarding Experience Awaits! Start your journey with exclusive welcome rewards.',
    cta: ['Sign Up', '#lobby'], cta2: ['View platforms', '#platforms'],
  },
  {
    img: '/assets/platforms/hero-genie-treasure-1074.webp', pos: '50% 22%', posD: '50% 30%',
    eyebrow: 'Daily rewards',
    title: ['Treasure', 'every'], accent: 'day.',
    text: 'Log in daily to claim free coins, spin the wheel and unlock surprise rewards.',
    cta: ['Claim now', '#lobby'], cta2: ['View platforms', '#platforms'],
  },
  {
    img: '/assets/hero-mobile-art.jpg', pos: '30% 0', posD: '40% 50%',
    eyebrow: 'Slots, fish & tables',
    title: ['Spin', 'with the'], accent: 'Genie.',
    text: 'Thousands of games with fresh releases every week. There is always something new to try.',
    cta: ['Play now', '#lobby'],
  },
  {
    img: '/assets/cta-tournament.webp', fit: 'contain',
    eyebrow: 'Tournaments',
    title: ['Climb', 'the'], accent: 'ranks.',
    text: 'Compete with other players, climb the leaderboard and go for the biggest wins.',
    cta: ['Join the fun', '#lobby'],
  },
];

export default heroSlides;
