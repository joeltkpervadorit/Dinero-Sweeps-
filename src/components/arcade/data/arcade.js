/* Arcade / Games Lobby data.
   Copy comes from the Dinero Sweeps content document (landing hero, featured games, category page,
   platform games, spin wheel, no-purchase notice). The game list mirrors the shape the live API returns
   ({ id, name, category, badge, image }) and uses the artwork already in /public/assets, so it can be swapped
   for API data without touching the components. */

const next = '?next=/arcade';

export const ROUTES = {
  home: '/',
  arcade: '/arcade',
  signup: `/signup${next}`,
  login: `/login${next}`,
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
];

export const CATEGORY_LABEL = { slots: 'Slots', 'fish-tables': 'Fish Tables', 'table-games': 'Table Games' };

export const GAMES = [
  { id: 'golden-queen', name: 'Golden Queen', category: 'slots', badge: 'Hot', image: '/assets/golden-queen.webp' },
  { id: 'olympus-strike', name: 'Olympus Strike', category: 'slots', badge: 'New', image: '/assets/olympus-strike.webp' },
  { id: 'fish-hunter', name: 'Fish Hunter', category: 'fish-tables', badge: 'Hot', image: '/assets/fish-hunter.webp' },
  { id: 'roulette-royale', name: 'Roulette Royale', category: 'table-games', badge: 'Live', image: '/assets/roulette-royale.webp' },
  { id: 'lucky-fortune', name: 'Lucky Fortune', category: 'slots', badge: 'Top', image: '/assets/lucky-fortune.webp' },
  { id: 'sweet-bonanza', name: 'Sweet Bonanza', category: 'slots', badge: 'Hot', image: '/assets/sweet-bonanza.webp' },
  { id: 'dragon-tiger', name: 'Dragon Tiger', category: 'table-games', badge: 'Top', image: '/assets/dragon-tiger.webp' },
  { id: 'pirate-treasure', name: 'Pirate Treasure', category: 'slots', badge: 'New', image: '/assets/pirate-treasure.webp' },
  { id: 'dice-deluxe', name: 'Dice Deluxe', category: 'table-games', badge: 'New', image: '/assets/dice-deluxe.webp' },
  { id: 'wild-west-slots', name: 'Wild West Slots', category: 'slots', badge: null, image: '/assets/wild-west-slots.webp' },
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
