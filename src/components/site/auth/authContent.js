/* Copy, art and links for the Log in / Register modal. Swap the banner art here once the final photo is ready. */

export const AUTH_HASH = { login: '#login', signup: '#signup' };

// No auth backend yet: a successful submit lands on the lobby, like the old Log in / Sign Up links did.
export const AFTER_AUTH_HREF = '/lobby';

export const AUTH_COPY = {
  title: 'Welcome to',
  brand: 'Dinero Sweeps',
  offer: 'Claim 131% more on your first purchase',
  rewardsLabel: 'Free welcome rewards',
  rewards: [
    { icon: 'gift', text: '1 SC + 10,000 GC on Signing Up' },
    { icon: 'badge', text: '2 SC + 10,000 GC after KYC Verification' },
  ],
  legal: '18+ No purchase necessary. Void where prohibited by law',
};

// Banner background (purple sweep with the gold wheel bottom-right; the copy sits over the empty left side).
export const AUTH_ART = { photo: '/assets/auth-banner.webp', genie: '/assets/mascot/genie-head.webp', daily: '/assets/daily-bonus.webp' };

// Placeholder links until the legal pages exist.
export const LEGAL_LINKS = { privacy: '#', terms: '#' };
