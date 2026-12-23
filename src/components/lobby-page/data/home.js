// ─────────────────────────────────────────────────────────────────────────────
// DUMMY DATA — replace every export below with your API data.
// Images: the game covers / top-10 / icons are SPRITE SHEETS (see docs/SPRITES.md).
// Swap them for real per-game <img src> when the backend provides art.
// ─────────────────────────────────────────────────────────────────────────────
// Real routes of the site. The lobby is the page shown after Log in / Sign up.
export const ROUTES = {
  lobby: '/lobby', landing: '/', arcade: '/arcade', platforms: '/platforms', stores: '/stores',
  redeem: '/redeem', about: '/about-us', blog: '/blog', referral: '/referral', account: '/account', vip: '/vip',
  slots: '/arcade?category=slots', table: '/arcade?category=table-games', fishing: '/arcade?category=fish-tables',
}
export const NAV_LINKS = [['Lobby', ROUTES.lobby], ['Slots', ROUTES.slots], ['Live', ROUTES.table], ['Table', ROUTES.table], ['Fishing', ROUTES.fishing], ['Promotions', ROUTES.stores], ['Tournaments', ROUTES.arcade]]
// Category rail under the hero: [label, href, icon index in icons.webp]
export const CATEGORIES = [['Lobby', ROUTES.lobby, 12], ['Slots', ROUTES.slots, 3], ['Live', ROUTES.table, 6], ['Table', ROUTES.table, 13], ['Fishing', ROUTES.fishing, 8], ['Promotions', ROUTES.stores, 4], ['Tournaments', ROUTES.arcade, 0]]
export const TICKER = ['Lobby', 'Slots', 'Live casino', 'Table games', 'Fishing', 'Promotions', 'Tournaments']

export const CARD_NAMES = ['Lamp of Riches', 'Pharaoh Gold', 'Dragon Pearl', 'Fruit Sevens', 'Viking Gold', 'Lucky Clover', 'Wild Buffalo', 'Candy Blast',
  'Royal Roulette', 'Blackjack VIP', 'Baccarat Gold', 'Wheel Show', 'Chip Stack', 'Ruby Dice', 'Jade Sic Bo', 'Golden Poker',
  'King Fish', 'Gold Tooth Shark', 'Octo Treasure', 'Pearl Reef', 'Coin Plinko', 'Rocket Crash', 'Gem Mines', 'Lucky Keno']
export const STUDIOS = ['Lamp Labs', 'Mirage Play', 'Sultan Studio', 'Oasis Games', 'Nova Spin', 'Desert Rose']
export const TAGS = ['', 'hot', '', 'new', '', '', 'hot', '', 'new', '', '', '']

export const TOP10 = [['Cosmic Cat', 'Slots'], ['Samurai Fox', 'Slots'], ['Jaguar Sun', 'Slots'], ['Panda Fortune', 'Slots'], ['Wolf Moon', 'Slots'],
  ['Pirate Parrot', 'Slots'], ['Phoenix Gold', 'Slots'], ['Ice Leopard', 'Slots'], ['Gold Mine', 'Arcade'], ['Candy Dragon', 'Slots']]

// Top 10 fish games: [name, studio, cover index in cards.webp]. Only 4 sea covers exist in the dummy sprite, so art repeats — use real art per game.
export const TOP10_FISH = [['King Fish', 'Nova Spin', 16], ['Gold Tooth Shark', 'Desert Rose', 17], ['Octo Treasure', 'Lamp Labs', 18], ['Pearl Reef', 'Oasis Games', 19],
  ['Fishing Legend', 'Mirage Play', 16], ['Shark Frenzy', 'Storm Games', 17], ['Kraken Gold', 'Sultan Studio', 18], ['Ocean Pearls', 'Treasure Co', 19], ['Golden Koi', 'Royal Flag', 16], ['Deep Sea Hunt', 'Nova Spin', 17]]

export const WINNERS = ['1,240.50', '860.00', '3,115.75', '412.20', '2,050.00', '799.90', '5,320.40', '1,005.00', '640.75', '2,488.10']

export const PROMOS = [
  { img: '/lobby/promos/daily-treasure.webp', title: 'Daily treasure', href: ROUTES.arcade, line: 'Open your chest every day', cta: 'Claim' },
  { img: '/lobby/promos/refer-friend.webp', title: 'Refer a friend', href: ROUTES.referral, line: 'Share the magic, get rewarded', cta: 'Invite' },
  { img: '/lobby/promos/vip-club.webp', title: 'VIP club', href: ROUTES.vip, line: 'Exclusive perks for members', cta: 'Join' },
]
// Tournaments: live ones show "Ends in", others "Starts in". secs = demo countdown from page load; replace with real times.
export const TOURNAMENTS = [
  { name: 'Golden Victory Rush', img: '/lobby/hero/tournament.webp', live: true, secs: 1026484, prize: '1,000 SC' },
  { name: 'Volcano Jackpot Race', img: '/lobby/spotlight/volcano.webp', live: true, secs: 312790, prize: '500 SC' },
  { name: 'Thunder Spin Cup', img: '/lobby/spotlight/zeus.webp', live: false, secs: 86400 + 4 * 3600 + 1210, prize: '750 SC' },
  { name: 'Piggy Bank Bash', img: '/lobby/featured/pig.webp', live: false, secs: 2 * 86400 + 7 * 3600, prize: '300 SC' },
  { name: 'Tiger Splash Showdown', img: '/lobby/featured/tiger.webp', live: false, secs: 3 * 86400 + 3600 * 11, prize: '1,500 SC' },
  { name: 'Spooky Night Slam', img: '/lobby/featured/spooky-cat.webp', live: false, secs: 5 * 86400 + 3600 * 2, prize: '400 SC' },
]

// Shortcuts under the hero. icon = index in icons.webp (or img), glow = light colour,
// badge = number of offers, secs = countdown under the label
export const QUICK_LINKS = [
  { label: 'Flash sale', href: ROUTES.stores, icon: 15, glow: '#c04bff', badge: 2 },
  { label: 'Join now', href: ROUTES.arcade, icon: 0, glow: '#ffb52e', secs: TOURNAMENTS[0].secs },
  { label: 'Refer a friend', href: ROUTES.referral, img: '/assets/icon-refer-earn.webp', glow: '#ff4b9a' },
  { label: 'Daily rewards', href: ROUTES.arcade, icon: 19, glow: '#ffcf5a' },
]

// Coin packages: [gold coins, free sweeps coins, price in USD, optional tag]
export const PACKAGES = [[5000, 5, 5], [10000, 10, 10, 'Popular'], [15000, 15, 15], [25000, 25, 25], [50000, 50, 50, 'Best value'], [100000, 100, 100]]

// icon = index in /lobby/sprites/icons.webp (8 columns x 6 rows, row-major)
export const PROVIDERS = [['Lamp Labs', 12], ['Mirage Play', 2], ['Sultan Studio', 1], ['Oasis Games', 5], ['Nova Spin', 20],
  ['Desert Rose', 21], ['Royal Flag', 14], ['Puzzle Palace', 9], ['Storm Games', 15], ['Treasure Co', 19]]

export const LEADERS = [['Jac***', '2.35x', '999.43'], ['Dor***', '6.66x', '886.91'], ['Phi***', '3.85x', '817.74'], ['Dan***', '8.70x', '814.23'], ['Amo***', '2.43x', '793.88'],
  ['Jua***', '3.68x', '792.89'], ['Mia***', '5.10x', '760.12'], ['Ali***', '1.95x', '742.50'], ['Noa***', '4.20x', '731.06'], ['Sof***', '7.75x', '719.40']]

// [label, href, side icon]. Side icon = index in /lobby/sprites/icons.webp, or 'chat' (drawn in BottomNav). Center item keeps its lamp art.
// Chat has no route yet — '#chat' is a placeholder until a support/chat widget exists.
export const BOTTOM_NAV = [['Menu', ROUTES.lobby, 10], ['Platforms', ROUTES.platforms, 13], ['Wallet', ROUTES.stores], ['Games', ROUTES.arcade, 3], ['Chat', '#chat', 'chat']]

// Side menu (opened from the bottom bar "Menu"): rows are [label, href, icon index in icons.webp, optional badge]
const G = ROUTES.arcade
export const SIDE_MENU = {
  main: [['Home', ROUTES.lobby, 12], ['Promotions', ROUTES.stores, 4], ['Favorites', G + '?category=favorites', 23], ['Platforms', ROUTES.platforms, 9]],
  bonuses: ['Bonuses', 1, 19, [['Daily bonus', ROUTES.stores, 4], ['Welcome pack', ROUTES.stores, 19]]],
  tournament: ['Tournament', G, 0],
  games: [['Stream Games', G + '?category=stream-games', 6], ['Crash Game', G + '?category=crash', 5], ['Fishing', ROUTES.fishing, 8], ['Instant Win', G + '?category=instant-win', 15], ['Keno', G + '?category=keno', 17], ['Live Casino', G + '?category=live-casino', 7], ['Lottery', G + '?category=lottery', 18],
    ['Scratch Cards', G + '?category=scratch-cards', 13], ['Shooting', ROUTES.fishing, 22], ['Slots', ROUTES.slots, 3], ['Table Games', ROUTES.table, 14], ['Video Slot', G + '?category=video-slots', 1], ['Bingo', G + '?category=bingo', 2]],
  more: [['Providers', ROUTES.platforms, 16], ['Support', '#support', 40], ['Account', ROUTES.account, 24], ['How It Works', ROUTES.about, 11], ['Referral', ROUTES.referral, 20], ['Blogs', ROUTES.blog, 14]],
  download: ['Download App', '#download', 21],
}

// Section icon indexes in icons.webp
export const ICON = { winners: 0, top10: 1, landed: 2, slots: 3, promos: 4, newGames: 5, live: 6, table: 7, fishing: 8, providers: 9 }

// Cards are assigned a cover 0..23 in render order so neighbours differ. With real data, drop this.
export function makeCardIds() {
  let c = 0
  const take = (n, tagOffset) => Array.from({ length: n }, (_, i) => ({ ci: (c++) % 24, tag: TAGS[(i + tagOffset) % 12] }))
  return {
    spotOne: take(12, 5), landed: take(17, 3), slots: take(24, 0), newGames: take(17, 3), spotTwo: take(12, 5),
    live: take(24, 0), table: take(17, 3), fishing: take(24, 0),
  }
}
