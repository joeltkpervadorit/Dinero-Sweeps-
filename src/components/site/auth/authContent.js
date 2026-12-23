/* Copy, art and links for the Log in / Register modal. */

export const AUTH_HASH = { login: '#login', signup: '#signup' };

// No auth backend yet: a successful submit lands on the lobby, like the old Log in / Sign Up links did.
export const AFTER_AUTH_HREF = '/lobby';

export const AUTH_COPY = {
  title: 'Welcome to',
  brand: 'Dinero Sweeps',
  rewardsLabel: 'Free welcome rewards',
  rewards: [
    { amount: '1 SC + 10,000 GC', when: 'on Signing Up' },
    { amount: '2 SC + 10,000 GC', when: 'after KYC Verification' },
  ],
  legal: '18+ No purchase necessary. Void where prohibited by law',
};

// The genie's chest is cut flat at 94% of the image height: that line sits on the top edge of the rewards card.
export const AUTH_ART = { logo: '/assets/logo-mark.svg', genie: '/assets/auth-genie-lean.webp', daily: '/assets/daily-bonus.webp' };

// Placeholder links until the legal pages exist.
export const LEGAL_LINKS = { privacy: '#', terms: '#' };
