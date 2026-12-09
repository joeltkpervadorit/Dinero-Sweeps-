# Page Documentation

This document records the route compositions visible in source. Routes are listed independently from pages that exist only as unconnected components. The shared `SessionGate` behavior applies to all routes; see [Project Architecture](PROJECT_ARCHITECTURE.md).

## Public landing route `/`

**Entry:** [`src/app/page.js`](../../src/app/page.js) → [`HomeGate.jsx`](../../src/components/HomeGate.jsx) → [`LandingShell.jsx`](../../src/components/landing-page/LandingShell.jsx).

**Render order inside `.ds`:**

1. `IconSprite`, `SiteHeader`.
2. `<main>`: `Atmosphere`, `Hero`, `ExclusivePlatforms`, `FishingGames`, `SlotGames`, `Ticker`, `WishOne`, `GameLobby`.
3. `.c2`: `WishTwo`, `WhyPlay`, landing `NoPurchase`, `HowToPlay`, `TrustFeatures`, `Doors`, `Testimonials`, `Faq`, `Leaderboard`.
4. `.c3`: `WishThree`, `FollowUs`.
5. `SiteFooter`.
6. Outside `.ds`: `Mascot`, `GenieSmoke`, `PageSound`, `Intro`, `LandingEffects`.

**Interactions:** the hero has a slide state, previous/next buttons, dots, horizontal swipe detection (`>50px` and horizontal-dominant), and an animated progress indicator. Hover/visibility pauses affect the carousel; the welcome rewards checkbox opens the associated dialog. Header login/signup links use `#login`/`#signup` to open the root `AuthModal`. The mascot and sound toggles persist preferences in browser storage.

**Source:** [`LandingShell.jsx`](../../src/components/landing-page/LandingShell.jsx), [`Hero.jsx`](../../src/components/landing-page/sections/Hero.jsx), [`Hero slides`](../../src/components/landing-page/sections/heroSlides.js), landing CSS files listed in [Assets and Resources](ASSETS_AND_RESOURCES.md).

## Lobby `/lobby`

**Entry:** [`src/app/lobby/page.js`](../../src/app/lobby/page.js) → [`LobbyShell.jsx`](../../src/components/lobby-page/LobbyShell.jsx).

**Render order:** `WorldLayers`, lobby `Navbar`, then main: `Hero`, `CategoryBar`, `Ticker`, `RecentWinners`, `Top10`, fire `Spotlight`, “Just landed” `Mosaic`, four-row `PagedSection` for slots, `Packages`, “New games” `Mosaic`, `Tournaments`, storm `Spotlight`, live-casino `PagedSection`, `TopFish`, table-games `Mosaic`, fishing `PagedSection`, `GameProviders`, then `Picker` and `Leaderboard` in `.duo`. `Footer` follows the main content. `HotPromotions` is imported but commented out in this shell and is not rendered.

**Interactions/data:** category and navigation data are fixture-driven from `lobby-page/data/home.js`. Rails page horizontally, support arrows/swipes, and use favorite buttons. `BottomNav` opens `SideMenu`, `ChatPanel`, or `DownloadAppModal`; the center wallet/lamp item uses its paired idle/active artwork. The custom scroll effect paints floating decorative coins/gems.

**Source:** [`LobbyShell.jsx`](../../src/components/lobby-page/LobbyShell.jsx), [`data/home.js`](../../src/components/lobby-page/data/home.js), [`BottomNav.jsx`](../../src/components/lobby-page/components/BottomNav.jsx).

## Arcade `/arcade`

**Entry:** [`src/app/arcade/page.js`](../../src/app/arcade/page.js) → [`ArcadeShell.jsx`](../../src/components/arcade/ArcadeShell.jsx), framed by `PageShell`.

**Render order:** `ArcadeHero`; anchor `#ar-top`; sticky `CategoryBar`; then either `ArcadeLobby` (default `lobby` category with empty search) or `CategoryGrid` for category/search results; `NoPurchase`.

**Interactions/data:** categories and twelve game fixtures are in [`arcade/data/arcade.js`](../../src/components/arcade/data/arcade.js). Category ID is read from and written to `?category=`. Search filters game names case-insensitively. Results start with 12 cards and “show more” increments by 12. Search and category changes scroll back to the relevant anchor. Game tiles link to signup.

## About `/about-us`

**Entry:** [`src/app/about-us/page.js`](../../src/app/about-us/page.js) → [`AboutShell.jsx`](../../src/components/about-page/AboutShell.jsx).

**Render order:** `AboutHero` + `StatsBand`; `AboutTicker`; `ChapterNav`; then `OurPromise`, `FairPlay`, `Entertainment`, `SafetySupport`, `PlayerJourney`, `PlayerVoices`, `LegalInfo`, and `WaitingCta`. It reuses the shared `PageShell` and loads `platforms.css` for the shared `.pg-k` label treatment.

**Interactions:** chapter navigation uses scroll spy; stats count up when visible; statements use scroll progress; spotlight/parallax behavior is limited to fine pointers and disabled for reduced motion.

**Source:** [`AboutShell.jsx`](../../src/components/about-page/AboutShell.jsx), [`data/about.js`](../../src/components/about-page/data/about.js), [`lib/motion.js`](../../src/components/about-page/lib/motion.js).

## Blog `/blog`

**Entry:** [`src/app/blog/page.js`](../../src/app/blog/page.js) → [`BlogShell.jsx`](../../src/components/blog-page/BlogShell.jsx).

**Render order:** `BlogHero`, optional `BlogFilters`, post list and `SectionHead`, one lead `BlogCard` plus remaining cards, `BlogPagination`, `NoPurchase`.

**Data/states:** GET `/api/v1/get-blog-info` is used by this route. Loading displays a status message and four skeleton cards (one marked lead); errors show an alert and retry button; a successful empty result shows an empty state; populated results show cards and pagination. Page size is 10. Category/page state is initialized from and written to query parameters. API requests are aborted on cleanup.

**Source:** [`BlogShell.jsx`](../../src/components/blog-page/BlogShell.jsx), [`lib/blog.js`](../../src/components/blog-page/lib/blog.js), blog sections/components.

## Platforms `/platforms`

**Entry:** [`src/app/platforms/page.js`](../../src/app/platforms/page.js) → [`PlatformsShell.jsx`](../../src/components/platforms-page/PlatformsShell.jsx).

**Render order:** hero (`/assets/platforms/hero-banner.webp`), six-item recent-redemptions strip, “Platforms” heading/subtitle, partner card grid. Each platform card has a signup CTA. Recent-redemption values are hard-coded placeholder rows; platform definitions are in `site/platforms.js`.

**Source:** [`PlatformsShell.jsx`](../../src/components/platforms-page/PlatformsShell.jsx), [`site/platforms.js`](../../src/components/site/platforms.js), [`platforms-list.css`](../../src/components/platforms-page/styles/platforms-list.css).

## Account `/account`

**Entry:** [`src/app/account/page.js`](../../src/app/account/page.js) → [`AccountPage.jsx`](../../src/components/account-page/AccountPage.jsx).

**Composition:** member summary (avatar, username/email, VIP tier and membership date); two-column desktop grid with seven account sections and an active panel. Tabs: My Profile, Referral, KYC Verification, Change Password, Connectors, Transaction History, Responsible Gaming. The Referral tab reuses `ReferralContent`.

**Responsive/interaction:** tab is initialized from `?tab=` and written to the URL. Desktop uses sidebar buttons; smaller layouts use a dropdown listbox that closes on outside pointer or Escape. Selecting a tab below 900px scrolls the panel into view.

**Data:** [`account-page/data.js`](../../src/components/account-page/data.js) explicitly labels user, verification, connector, transaction, and preference values as dummy data.

## Redeem `/redeem`

**Entry:** [`src/app/redeem/page.js`](../../src/app/redeem/page.js) → [`RedeemShell.jsx`](../../src/components/redeem-page/RedeemShell.jsx).

**Composition:** `RedeemHeader`, `BalanceCard`, `RedeemForm`, `RedeemInfo` in `.rd-grid`. On phones the intended order is balance → form → info. At the wide container breakpoint, balance and info occupy the left column while the form occupies the right. The component comment explicitly says there are no API calls.

**Source:** [`RedeemShell.jsx`](../../src/components/redeem-page/RedeemShell.jsx), [`flows/RedeemForm.jsx`](../../src/components/redeem-page/flows/RedeemForm.jsx), [`lib/redeem.js`](../../src/components/redeem-page/lib/redeem.js).

## Referral `/referral`

**Entry:** [`src/app/referral/page.js`](../../src/app/referral/page.js) → [`ReferralPage.jsx`](../../src/components/referral-page/ReferralPage.jsx).

**Composition:** standalone heading, referral offer/link hero, three how-it-works steps, three statistic cards, and an empty-friends state (or a friend list if populated). Content is also embedded in the account Referral tab.

**Interactions/data:** invite link is rebuilt from current origin; copy uses Clipboard API with a selection/`execCommand` fallback; share uses Web Share when available and copy fallback otherwise. Stats and referral code are hard-coded fixtures; no referral API is present.

## Rips `/rips`

**Entry:** [`src/app/rips/page.js`](../../src/app/rips/page.js) → [`RipsComingSoon.jsx`](../../src/components/rips-page/RipsComingSoon.jsx).

**Composition:** shared shell and centered card with animated badge, “Coming soon” eyebrow, “Rips is on its way” headline, explanatory copy, Back to Casino and Go to Arcade links. The source explicitly says not to speculate about the product.

## Stores `/stores`

**Active route:** [`src/app/stores/page.js`](../../src/app/stores/page.js) renders [`StorePage.jsx`](../../src/components/stores-page/StorePage.jsx), not `StoresShell`.

**Composition:** STORE heading, active-tab subtitle, Buy/Redeem/Bonus tablist. Buy shows informational notes, limited-time bundle banner, a local eight-hour countdown, and three local purchase cards. Redeem shows a profile-completion message and settings links. Bonus shows local promo-code validation, reward list, and instructions.

**Interaction/data:** tabs are local React state; the countdown begins at eight hours for the mounted page and updates every second. Promo submission only validates whether input is empty and otherwise reports that promo codes are unavailable. No purchase/bonus API call is made by this route.

**Dormant implementation:** [`StoresShell.jsx`](../../src/components/stores-page/StoresShell.jsx) uses the package API helper and renders package groups/skeletons/errors, but the route does not import it. See [Frontend Audit](FRONTEND_AUDIT.md).

## VIP `/vip`

**Entry:** [`src/app/vip/page.js`](../../src/app/vip/page.js) → [`VipPage.jsx`](../../src/components/vip-page/VipPage.jsx).

**Composition:** VIP heading, current Iron tier and progress to Bronze, six selectable tier cards (Iron through Diamond), three XP-earning cards, a benefits comparison table, and Play/Get Coins CTA links. Player tier and XP are hard-coded fixtures; selected tier highlights the corresponding card and comparison column.

## Shared fallback pages

- [`src/app/loading.js`](../../src/app/loading.js): plain dark route loading background.
- [`src/app/not-found.js`](../../src/app/not-found.js): “Page not found” and home link.
