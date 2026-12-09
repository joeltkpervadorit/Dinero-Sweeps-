// ─────────────────────────────────────────────────────────────────────────────
// DUMMY DATA for /account — replace with the player's real data once the API exists.
// ─────────────────────────────────────────────────────────────────────────────

// Tab ids match the ?tab= query parameter.
export const TABS = [
  { id: 'profile', label: 'My Profile', icon: 'user' },
  { id: 'referral', label: 'Referral', icon: 'users' },
  { id: 'kyc', label: 'KYC Verification', icon: 'shield' },
  { id: 'password', label: 'Change Password', icon: 'lock' },
  { id: 'connectors', label: 'Connectors', icon: 'link' },
  { id: 'transactions', label: 'Transaction History', icon: 'history' },
  { id: 'responsible', label: 'Responsible Gaming', icon: 'ban' },
];

export const USER = {
  username: 'LuckyGenie', email: 'player@example.com', joined: 'Mar 2026', tier: 'Iron', avatar: '/assets/mascot/genie-head.webp',
  firstName: 'Alex', lastName: '', dob: '', phone: '', address: '', city: '', state: '', zip: '',
};

export const US_STATES = ['Alabama', 'Arizona', 'California', 'Colorado', 'Florida', 'Georgia', 'Illinois', 'New York', 'North Carolina', 'Ohio', 'Pennsylvania', 'Texas', 'Virginia', 'Washington'];

// KYC: status is 'done' | 'pending' | 'todo'
export const KYC_STEPS = [
  { id: 'email', title: 'Email verified', text: 'Your email address is confirmed.', status: 'done' },
  { id: 'profile', title: 'Complete your profile', text: 'Add your full name, date of birth and address.', status: 'pending' },
  { id: 'id', title: 'Identity document', text: 'Upload a photo of a government ID (passport, driver’s licence or state ID).', status: 'todo' },
  { id: 'address', title: 'Proof of address', text: 'Utility bill or bank statement from the last 3 months.', status: 'todo' },
];

export const CONNECTORS = [
  { id: 'google', name: 'Google', text: 'Sign in with your Google account', color: '#fff', linked: true },
  { id: 'facebook', name: 'Facebook', text: 'Sign in with Facebook', color: '#1877f2', linked: false },
  { id: 'apple', name: 'Apple', text: 'Sign in with Apple ID', color: '#fff', linked: false },
  { id: 'x', name: 'X (Twitter)', text: 'Sign in with your X account', color: '#fff', linked: false },
];

// type: purchase | redeem | bonus | referral   status: completed | pending | failed
export const TRANSACTIONS = [
  { id: 'TX-10482', date: '2026-12-08 21:14', type: 'purchase', title: '60K GC Bundle', gc: 60000, sc: 12, amount: '$12.00', status: 'completed' },
  { id: 'TX-10471', date: '2026-12-07 18:02', type: 'bonus', title: 'Daily login bonus', gc: 2000, sc: 0.5, amount: '—', status: 'completed' },
  { id: 'TX-10455', date: '2026-12-06 09:40', type: 'redeem', title: 'Redeem to bank', gc: 0, sc: -50, amount: '$50.00', status: 'pending' },
  { id: 'TX-10431', date: '2026-12-04 22:31', type: 'purchase', title: '25K GC Bundle', gc: 25000, sc: 5, amount: '$5.00', status: 'completed' },
  { id: 'TX-10419', date: '2026-12-03 13:15', type: 'referral', title: 'Referral reward', gc: 20000, sc: 1, amount: '—', status: 'completed' },
  { id: 'TX-10402', date: '2026-12-01 20:07', type: 'purchase', title: '40K GC Bundle', gc: 40000, sc: 8, amount: '$8.00', status: 'failed' },
  { id: 'TX-10388', date: '2026-11-29 11:52', type: 'bonus', title: 'Welcome pack', gc: 10000, sc: 2, amount: '—', status: 'completed' },
  { id: 'TX-10360', date: '2026-11-26 16:28', type: 'redeem', title: 'Redeem to card', gc: 0, sc: -25, amount: '$25.00', status: 'completed' },
];

export const TX_FILTERS = [['all', 'All'], ['purchase', 'Purchases'], ['redeem', 'Redemptions'], ['bonus', 'Bonuses'], ['referral', 'Referrals']];

export const LIMIT_OPTIONS = ['No limit', '$50', '$100', '$250', '$500', '$1,000'];
export const REMINDER_OPTIONS = ['Off', 'Every 30 minutes', 'Every hour', 'Every 2 hours'];
export const BREAK_OPTIONS = [['24h', '24 hours'], ['7d', '7 days'], ['30d', '30 days']];
