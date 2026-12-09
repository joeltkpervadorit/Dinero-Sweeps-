/* Platform lineup, taken from the live Dinero Sweeps frontend
   (lib/platforms/platformGameImages.js, displayName.js, landingStaticPlatformGames.js, landingFeaturedGames.js).
   Artwork is copied into /public/assets/platforms. Replace with the platform-games API when it is wired up. */

/* Platform Games: logo cards. `featured` follows the landing's featured order; Golden Dragon is the "Hot" platform. */
export const PLATFORM_GAMES = [
  { id: 'juwa', name: 'Juwa', logo: '/assets/platforms/juwa.webp', featured: 1 },
  { id: 'orionstars', name: 'Orionstars', logo: '/assets/platforms/orionstars.webp', featured: 2 },
  { id: 'firekirin', name: 'Firekirin', logo: '/assets/platforms/firekirin.webp', featured: 3 },
  { id: 'goldendragon', name: 'Golden Dragon', logo: '/assets/platforms/goldendragon.webp', featured: 4, hot: true },
  { id: 'juwa20', name: 'Juwa 2.0', logo: '/assets/platforms/juwa2.0.webp' },
  { id: 'vegasx', name: 'VegasX', logo: '/assets/platforms/vegasx.webp' },
  { id: 'gamevault', name: 'GameVault', logo: '/assets/platforms/gamevault.webp' },
  { id: 'milkyway', name: 'Milkyway', logo: '/assets/platforms/milkyway.webp' },
  { id: 'cashmachine777', name: 'CashMachine777', logo: '/assets/platforms/cashmachine777.webp' },
  { id: 'pandamaster', name: 'PandaMaster', logo: '/assets/platforms/pandamaster.webp' },
  { id: 'gameroom', name: 'Gameroom', logo: '/assets/platforms/gameroom.webp' },
  { id: 'vblink', name: 'VBlink', logo: '/assets/platforms/vblink.webp' },
  { id: 'ultrapanda', name: 'Ultra Panda', logo: '/assets/platforms/ultrapanda.webp' },
  { id: 'egame99', name: 'eGame99', logo: '/assets/platforms/egame99.webp' },
];

export const FEATURED_PLATFORMS = PLATFORM_GAMES.filter((p) => p.featured).sort((a, b) => a.featured - b.featured);

/* Exclusive Platform: poster row (same lineup and order as the live guest landing). */
export const EXCLUSIVE_PLATFORMS = [
  { id: 'orion-stars', name: 'Orion Stars', image: '/assets/platforms/exclusive/orion-stars.webp' },
  { id: 'cashmachine', name: 'CashMachine', image: '/assets/platforms/exclusive/cashmachine.webp' },
  { id: 'mafia', name: 'Mafia', image: '/assets/platforms/exclusive/mafia.webp' },
  { id: 'milkyway', name: 'Milkyway', image: '/assets/platforms/exclusive/milkyway.webp' },
  { id: 'golden-dragon', name: 'Golden Dragon', image: '/assets/platforms/exclusive/golden-dragon.webp' },
  { id: 'juwa-2', name: 'Juwa 2', image: '/assets/platforms/exclusive/juwa-2.webp' },
  { id: 'firekirin', name: 'Firekirin', image: '/assets/platforms/exclusive/firekirin.webp' },
  { id: 'gamevault', name: 'Gamevault', image: '/assets/platforms/exclusive/gamevault.webp' },
  { id: 'vegas-x', name: 'Vegas X', image: '/assets/platforms/exclusive/vegas-x.webp' },
  { id: 'blue-dragon', name: 'Blue Dragon', image: '/assets/platforms/exclusive/blue-dragon.webp' },
  { id: 'vegas-sweep', name: 'Vegas Sweep', image: '/assets/platforms/exclusive/vegas-sweep.webp' },
  { id: 'vegas-roll', name: 'Vegas Roll', image: '/assets/platforms/exclusive/vegas-roll.webp' },
  { id: 'mr-all-in-one', name: 'Mr All in One', image: '/assets/platforms/exclusive/mr-all-in-one.webp' },
  { id: 'juwa', name: 'Juwa', image: '/assets/platforms/exclusive/juwa.webp' },
  { id: 'ultra-thunder', name: 'Ultra Thunder', image: '/assets/platforms/exclusive/ultra-thunder.jpg' },
  { id: 'dragon-fury', name: 'Dragon Fury', image: '/assets/platforms/exclusive/dragon-fury.jpg' },
];

export const LOBBY_HREF = '/lobby';

/* Guest auth links that return the visitor to the page they came from. */
export const authRoutes = (next) => ({
  // Open the Log in / Register modal (AuthModal, mounted in the root layout).
  signup: '#signup',
  login: '#login',
});
