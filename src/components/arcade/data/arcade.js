/* Arcade / Games Lobby data.
   Copy comes from the Dinero Sweeps content document (landing hero, featured games, category page,
   platform games, spin wheel, no-purchase notice). The game list mirrors the shape the live API returns
   ({ id, name, category, badge, image }) and uses the artwork already in /public/assets, so it can be swapped
   for API data without touching the components. */


export const ROUTES = {
  home: '/',
  arcade: '/arcade',
  signup: '#signup', // Sign up / Log in open the AuthModal (root layout)
  login: '#login',
  platforms: '/platforms',
};

export const REWARD = { label: 'New player reward', amount: '10,000 GC + 2 SC', note: 'Instantly after signup' };

/* Category ids match the `?category=` query parameter. `match` decides which games belong to a filtered view. */
export const CATEGORIES = [
  { id: 'lobby', title: 'Lobby', icon: 'home' },
  { id: 'hot-new', title: 'Hot & New', icon: 'flame', match: (g) => g.badge === 'Hot' || g.badge === 'New' },
  { id: 'slots', title: 'Slots', icon: 'slot', match: (g) => g.category === 'slots' },
  { id: 'fish-tables', title: 'Fish Tables', icon: 'fish', match: (g) => g.category === 'fish-tables' },
  { id: 'table-games', title: 'Table Games', icon: 'cards', match: (g) => g.category === 'table-games' },
  // Side-menu destinations: reachable via ?category= but not shown as tabs. Ones with no games yet show the empty state.
  { id: 'favorites', title: 'Favorites', icon: 'star', hidden: true, match: () => false },
  { id: 'live-casino', title: 'Live Casino', icon: 'cards', hidden: true, match: (g) => g.badge === 'Live' },
  { id: 'video-slots', title: 'Video Slots', icon: 'slot', hidden: true, match: (g) => g.category === 'slots' },
  { id: 'stream-games', title: 'Stream Games', icon: 'cards', hidden: true, match: () => false },
  { id: 'crash', title: 'Crash Game', icon: 'flame', hidden: true, match: () => false },
  { id: 'instant-win', title: 'Instant Win', icon: 'flame', hidden: true, match: () => false },
  { id: 'keno', title: 'Keno', icon: 'cards', hidden: true, match: () => false },
  { id: 'lottery', title: 'Lottery', icon: 'cards', hidden: true, match: () => false },
  { id: 'scratch-cards', title: 'Scratch Cards', icon: 'cards', hidden: true, match: () => false },
  { id: 'bingo', title: 'Bingo', icon: 'cards', hidden: true, match: () => false },
];

export const CATEGORY_LABEL = { slots: 'Slots', 'fish-tables': 'Fish Tables', 'table-games': 'Table Games' };

export const GAMES = [
  { id: 'golden-queen', name: 'Golden Queen', category: 'slots', badge: 'Hot', image: '/images/arcade/golden-queen.png' },
  { id: 'olympus-strike', name: 'Olympus Strike', category: 'slots', badge: 'New', image: '/images/arcade/olympus-strike.png' },
  { id: 'fish-hunter', name: 'Fish Hunter', category: 'fish-tables', badge: 'Hot', image: '/images/arcade/fish-hunter.png' },
  { id: 'roulette-royale', name: 'Roulette Royale', category: 'table-games', badge: 'Live', image: '/images/arcade/roulette-royale.png' },
  { id: 'lucky-fortune', name: 'Lucky Fortune', category: 'slots', badge: 'Top', image: '/images/arcade/lucky-fortune.png' },
  { id: 'sweet-bonanza', name: 'Sweet Bonanza', category: 'slots', badge: 'Hot', image: '/images/arcade/sweet-bonanza.png' },
  { id: 'dragon-tiger', name: 'Dragon Tiger', category: 'table-games', badge: 'Top', image: '/images/arcade/dragon-tiger.png' },
  { id: 'pirate-treasure', name: 'Pirate Treasure', category: 'slots', badge: 'New', image: '/images/arcade/pirate-treasure.png' },
  { id: 'dice-deluxe', name: 'Dice Deluxe', category: 'table-games', badge: 'New', image: '/images/arcade/dice-deluxe.png' },
  { id: 'wild-west-slots', name: 'Wild West Slots', category: 'slots', badge: null, image: '/images/arcade/wild-west-slots.png' },
  { id: 'blue-dragon-777', name: 'Blue Dragon 777', category: 'slots', badge: null, image: '/images/arcade/blue-dragon-777.png' },
  { id: 'cash-machine-slot', name: 'Cash Machine Slot', category: 'slots', badge: null, image: '/images/arcade/cash-machine-slot.png' },
];

export const FEATURED_IDS = ['golden-queen', 'olympus-strike', 'fish-hunter', 'roulette-royale', 'lucky-fortune'];

/* Lobby rows, in page order. Each row links to its filtered view. */
export const ROWS = [
  { id: 'hot-new', title: 'Hot & New', icon: 'flame' },
  { id: 'slots', title: 'Slots', icon: 'slot' },
  { id: 'table-games', title: 'Table Games', icon: 'cards' },
  { id: 'fish-tables', title: 'Fish Tables', icon: 'fish' },
];

export const JACKPOT = { label: 'Current Jackpot', start: 124580, unit: 'in prizes available today', tickMs: 1800 };

export function gamesFor(categoryId) {
  const cat = CATEGORIES.find((c) => c.id === categoryId);
  return cat && cat.match ? GAMES.filter(cat.match) : GAMES;
}
