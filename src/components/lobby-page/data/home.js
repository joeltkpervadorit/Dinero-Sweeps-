// ─────────────────────────────────────────────────────────────────────────────
// DUMMY DATA — replace every export below with your API data.
// Images: the game covers / top-10 / icons are SPRITE SHEETS (see docs/SPRITES.md).
// Swap them for real per-game <img src> when the backend provides art.
// ─────────────────────────────────────────────────────────────────────────────
// Real routes of the site. The lobby is the page shown after Log in / Sign up.
export const ROUTES = {
  lobby: '/lobby', landing: '/', arcade: '/arcade', platforms: '/platforms', stores: '/stores',
  redeem: '/redeem', about: '/about-us', blog: '/blog',
  slots: '/arcade?category=slots', table: '/arcade?category=table-games', fishing: '/arcade?category=fish-tables',
}
export const NAV_LINKS = [['Lobby', ROUTES.lobby], ['Slots', ROUTES.slots], ['Live', ROUTES.table], ['Table', ROUTES.table], ['Fishing', ROUTES.fishing], ['Promotions', ROUTES.stores], ['Tournaments', ROUTES.arcade]]
export const TICKER = ['Lobby', 'Slots', 'Live casino', 'Table games', 'Fishing', 'Promotions', 'Tournaments']

export const CARD_NAMES = ['Lamp of Riches', 'Pharaoh Gold', 'Dragon Pearl', 'Fruit Sevens', 'Viking Gold', 'Lucky Clover', 'Wild Buffalo', 'Candy Blast',
  'Royal Roulette', 'Blackjack VIP', 'Baccarat Gold', 'Wheel Show', 'Chip Stack', 'Ruby Dice', 'Jade Sic Bo', 'Golden Poker',
  'King Fish', 'Gold Tooth Shark', 'Octo Treasure', 'Pearl Reef', 'Coin Plinko', 'Rocket Crash', 'Gem Mines', 'Lucky Keno']
export const STUDIOS = ['Lamp Labs', 'Mirage Play', 'Sultan Studio', 'Oasis Games', 'Nova Spin', 'Desert Rose']
export const TAGS = ['', 'hot', '', 'new', '', '', 'hot', '', 'new', '', '', '']

export const TOP10 = [['Cosmic Cat', 'Slots'], ['Samurai Fox', 'Slots'], ['Jaguar Sun', 'Slots'], ['Panda Fortune', 'Slots'], ['Wolf Moon', 'Slots'],
  ['Pirate Parrot', 'Slots'], ['Phoenix Gold', 'Slots'], ['Ice Leopard', 'Slots'], ['Gold Mine', 'Arcade'], ['Candy Dragon', 'Slots']]

export const WINNERS = ['1,240.50', '860.00', '3,115.75', '412.20', '2,050.00', '799.90', '5,320.40', '1,005.00', '640.75', '2,488.10']

export const PROMOS = [
  { img: '/lobby/promos/daily-treasure.webp', title: 'Daily treasure', href: ROUTES.arcade, line: 'Open your chest every day', cta: 'Claim' },
  { img: '/lobby/promos/refer-friend.webp', title: 'Refer a friend', href: ROUTES.about, line: 'Share the magic, get rewarded', cta: 'Invite' },
  { img: '/lobby/promos/vip-club.webp', title: 'VIP club', href: ROUTES.about, line: 'Exclusive perks for members', cta: 'Join' },
]
// icon = index in /lobby/sprites/icons.webp (8 columns x 6 rows, row-major)
export const PROVIDERS = [['Lamp Labs', 12], ['Mirage Play', 2], ['Sultan Studio', 1], ['Oasis Games', 5], ['Nova Spin', 20],
  ['Desert Rose', 21], ['Royal Flag', 14], ['Puzzle Palace', 9], ['Storm Games', 15], ['Treasure Co', 19]]

export const LEADERS = [['Jac***', '2.35x', '999.43'], ['Dor***', '6.66x', '886.91'], ['Phi***', '3.85x', '817.74'], ['Dan***', '8.70x', '814.23'], ['Amo***', '2.43x', '793.88'],
  ['Jua***', '3.68x', '792.89'], ['Mia***', '5.10x', '760.12'], ['Ali***', '1.95x', '742.50'], ['Noa***', '4.20x', '731.06'], ['Sof***', '7.75x', '719.40']]

export const BOTTOM_NAV = [['Menu', ROUTES.lobby], ['Casino', ROUTES.landing], ['Arcade', ROUTES.arcade], ['Store', ROUTES.stores], ['Redeem', ROUTES.redeem]]

// Section icon indexes in icons.webp
export const ICON = { winners: 0, top10: 1, landed: 2, slots: 3, promos: 4, newGames: 5, live: 6, table: 7, fishing: 8, providers: 9 }

// Cards are assigned a cover 0..23 in render order so neighbours differ. With real data, drop this.
export function makeCardIds() {
  let c = 0
  const take = (n, tagOffset) => Array.from({ length: n }, (_, i) => ({ ci: (c++) % 24, tag: TAGS[(i + tagOffset) % 12] }))
  return {
    spotOne: take(12, 5), landed: take(10, 3), slots: take(24, 0), newGames: take(10, 3), spotTwo: take(12, 5),
    live: take(12, 0), table: take(10, 3), fishing: take(12, 0),
  }
}
