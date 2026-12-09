# Component Documentation

## Composition model

The route page components compose feature-level shells and sections. Shared UI lives in `src/components/site`; feature components live in their page-family folders. Most section components are fixed compositions with no public props. The entries below record reusable component APIs visible in source, not a proposed component library.

## Root and shared site components

| Component/API | Source | Props / behavior |
| --- | --- | --- |
| `RootLayout` | [`src/app/layout.js`](../../src/app/layout.js) | `children`; mounts `MainTabs`, `SessionGate`, `GemScrollbar`, `AuthModal`, `AuthedNav`, and `RouteLoader`; defines metadata/fonts/viewport. |
| `HomeGate` | [`src/components/HomeGate.jsx`](../../src/components/HomeGate.jsx) | No props; chooses landing composition based on session state. |
| `SessionGate` | [`site/auth/SessionGate.jsx`](../../src/components/site/auth/SessionGate.jsx) | `{ children }`; enforces the localStorage-backed guest/member presentation gate. |
| `useSession`, `signIn`, `signOut` | [`site/auth/session.js`](../../src/components/site/auth/session.js) | External-store hook plus sign-in/out writers; key is `ds-session`. |
| `PageShell` | [`site/PageShell.jsx`](../../src/components/site/PageShell.jsx) | `{ current, className = '', children }`; returns `.ds.ar` wrapper with `IconSprite`, `SiteNavHeader`, main/glow, and landing footer. |
| `useReveal(dep)` | [`site/PageShell.jsx`](../../src/components/site/PageShell.jsx) | Observes `.ar-rv:not(.in)` under `.ar`; skips reduced motion/missing IntersectionObserver; re-runs when `dep` changes. |
| `scrollToId(id)` | [`site/PageShell.jsx`](../../src/components/site/PageShell.jsx) | Scrolls to the element; uses automatic behavior when reduced motion is requested, smooth otherwise. |
| `SiteNavHeader` | [`site/SiteNavHeader.jsx`](../../src/components/site/SiteNavHeader.jsx) | `{ current }`; desktop page links, demonstration balances, notifications, account menu. |
| `MainTabs` | [`site/MainTabs.jsx`](../../src/components/site/MainTabs.jsx) | No props; root-mounted Casino/Redeem/Arcade tabs, visible only for signed-in non-landing routes. |
| `AccountMenu` | [`site/AccountMenu.jsx`](../../src/components/site/AccountMenu.jsx) | `{ className = '', children }`. |
| `NotificationsMenu` | [`site/NotificationsMenu.jsx`](../../src/components/site/NotificationsMenu.jsx) | `{ buttonClass = 'nt-btn', children }`; local notification popover state/data. |
| `AuthModal` | [`site/auth/AuthModal.jsx`](../../src/components/site/auth/AuthModal.jsx) | No props; root-mounted; reads/writes `#login`/`#signup`, login/signup/forgot forms; no auth API. |
| `Loader` | [`site/loader/Loader.jsx`](../../src/components/site/loader/Loader.jsx) | `{ overlay = false, out = false, label = 'Loading' }`. |
| `RouteLoader` | [`site/loader/RouteLoader.jsx`](../../src/components/site/loader/RouteLoader.jsx) | No props; route-transition overlay for selected routes; excludes clicks inside popup selectors. |
| `DownloadAppModal` | [`site/DownloadAppModal.jsx`](../../src/components/site/DownloadAppModal.jsx) | `{ open, onClose }`; local email form/modal. |
| `Rail` | [`site/Rail.jsx`](../../src/components/site/Rail.jsx) | `{ id, title, label, icon, meta, actions, className = '', children }`; horizontal rail framing. |
| `NoPurchase` | [`site/NoPurchase.jsx`](../../src/components/site/NoPurchase.jsx) | No props; shared disclosure content. |
| `SiteFooter` | [`landing-page/sections/SiteFooter.jsx`](../../src/components/landing-page/sections/SiteFooter.jsx) | `{ linkBase = '' }`; the inner `PageShell` supplies `/`. |
| `IconSprite` | [`landing-page/components/IconSprite.jsx`](../../src/components/landing-page/components/IconSprite.jsx) | No props; inline SVG symbol definitions referenced by icon `<use>` links. |

## Landing page

**Shell:** [`LandingShell.jsx`](../../src/components/landing-page/LandingShell.jsx). Its section composition is fixed; see [Page Documentation](PAGE_DOCUMENTATION.md#public-landing-route-).

| Component/API | Source | Props / behavior |
| --- | --- | --- |
| `Hero` | [`landing-page/sections/Hero.jsx`](../../src/components/landing-page/sections/Hero.jsx) | No props; owns current slide, swipe/hover/visibility state, progress/dots, CTAs, and welcome bonus checkbox dialog. |
| `HeroCoins` | [`landing-page/components/HeroCoins.jsx`](../../src/components/landing-page/components/HeroCoins.jsx) | No props. |
| `QuickActions` | [`landing-page/components/QuickActions.jsx`](../../src/components/landing-page/components/QuickActions.jsx) | No props; mobile shortcut row. |
| `RubLamp` | [`landing-page/components/RubLamp.jsx`](../../src/components/landing-page/components/RubLamp.jsx) | No props; lamp interaction and local bonus-copy state. |
| `SocialLinks` | [`landing-page/components/SocialLinks.jsx`](../../src/components/landing-page/components/SocialLinks.jsx) | `{ className }`. |
| `Mascot` | [`landing-page/mascot/Mascot.jsx`](../../src/components/landing-page/mascot/Mascot.jsx) | No props in shell use; lazily boots mascot engine, storage toggle, intro/perch selectors. |
| `GenieSmoke` | [`landing-page/GenieSmoke/GenieSmoke.jsx`](../../src/components/landing-page/GenieSmoke/GenieSmoke.jsx) | Accepts `props`, forwarded to smoke implementation. |
| `PageSound` | [`landing-page/PageSound/PageSound.jsx`](../../src/components/landing-page/PageSound/PageSound.jsx) | No props; persisted sound on/off button and lazy page-audio controller. |
| `LandingEffects` | [`landing-page/LandingEffects.jsx`](../../src/components/landing-page/LandingEffects.jsx) | No props; dynamically loads GSAP after hydration and cleans up motion/tilt. |
| `SiteHeader` | [`landing-page/sections/SiteHeader.jsx`](../../src/components/landing-page/sections/SiteHeader.jsx) | No props; landing nav and auth hash links. |

Landing section components currently composed by the shell: `Atmosphere`, `Intro`, `Ticker`, `Promotions`, `WishOne`, `ExclusivePlatforms`, `FishingGames`, `SlotGames`, `GameLobby`, `WishTwo`, `WhyPlay`, `NoPurchase`, `HowToPlay`, `TrustFeatures`, `Doors`, `Testimonials`, `Faq`, `Leaderboard`, `WishThree`, `FollowUs`, `Disclaimer`, and `SiteFooter`. Most are no-prop fixed content sections. Their files are under [`landing-page/sections/`](../../src/components/landing-page/sections/).

## Lobby page

**Shell:** [`LobbyShell.jsx`](../../src/components/lobby-page/LobbyShell.jsx). The lobby page uses independent component implementations from the arcade page.

| Component/API | Source | Props / behavior |
| --- | --- | --- |
| Lobby `GameCard` | [`lobby-page/components/GameCard.jsx`](../../src/components/lobby-page/components/GameCard.jsx) | `{ ci = 0, tag = '', big = false, art = null, name, studio }`; local favorite toggle; card art can replace sprite. |
| `PagedSection` | [`lobby-page/components/PagedSection.jsx`](../../src/components/lobby-page/components/PagedSection.jsx) | `{ icon, title, rows, cards }`; horizontal page grid and edge-aware arrows. |
| `Spotlight` | [`lobby-page/components/Spotlight.jsx`](../../src/components/lobby-page/components/Spotlight.jsx) | `{ name, img, theme = 'fire', ih = 1201, chipIcon, cards }`; fire or storm treatment. |
| `Mosaic` | [`lobby-page/components/Mosaic.jsx`](../../src/components/lobby-page/components/Mosaic.jsx) | `{ icon, title, flip = false, featured, cards }`; featured card plus supporting cards. |
| `SectionHeader` | [`lobby-page/components/SectionHeader.jsx`](../../src/components/lobby-page/components/SectionHeader.jsx) | `{ icon, children, seeAll = false, allHref = ROUTES.arcade, arrows = null }`. |
| `BottomNav` | [`lobby-page/components/BottomNav.jsx`](../../src/components/lobby-page/components/BottomNav.jsx) | No props; manages menu, chat, download modal, active item and burst state. |
| `SideMenu` | [`lobby-page/components/SideMenu.jsx`](../../src/components/lobby-page/components/SideMenu.jsx) | `{ open, onClose, onSupport, onDownload, balances = { gc: 10000, sc: 1 }, tier = 'Iron', nextTier = 'Bronze', xp = 0, nextXp = 50000 }`. |
| `ChatPanel` | [`lobby-page/components/ChatPanel.jsx`](../../src/components/lobby-page/components/ChatPanel.jsx) | `{ open, onClose, name = 'Player' }`; local support/message/ticket flows. |
| `FeaturedArt` | [`lobby-page/components/FeaturedArt.jsx`](../../src/components/lobby-page/components/FeaturedArt.jsx) | `{ src, variant, eyes = [] }`. |
| `Countdown` | [`lobby-page/components/Countdown.jsx`](../../src/components/lobby-page/components/Countdown.jsx) | `{ endsAt, demoSeconds = 50364 }`. |
| `Picker` | [`lobby-page/components/Picker.jsx`](../../src/components/lobby-page/components/Picker.jsx) | `{ onPick }`; local idle/spin/won state. |
| `Sprite` | [`lobby-page/components/Sprite.jsx`](../../src/components/lobby-page/components/Sprite.jsx) | `{ kind, i, className = '' }`; CSS sprite selection. |
| `WorldLayers` | [`lobby-page/components/WorldLayers.jsx`](../../src/components/lobby-page/components/WorldLayers.jsx) | No props; background/canvas layers. |
| `useHeroSlider(count, interval = 5200)` | [`lobby-page/hooks/useHeroSlider.js`](../../src/components/lobby-page/hooks/useHeroSlider.js) | Returns `{ track, cur, go }`; snap-scroll/autoplay hook. |

Additional lobby components: `Navbar`, `CategoryBar`, `Hero`, `Ticker`, `Sections`, `RecentWinners`, `Top10`, `TopFish`, `HotPromotions`, `Packages`, `GameProviders`, `Leaderboard`, `Tournaments`, `Footer`, and `Icon`. Data and section arrays are in `lobby-page/data/`.

## Arcade page

**Shell:** [`ArcadeShell.jsx`](../../src/components/arcade/ArcadeShell.jsx).

| Component/API | Source | Props / behavior |
| --- | --- | --- |
| `CategoryBar` | [`arcade/sections/CategoryBar.jsx`](../../src/components/arcade/sections/CategoryBar.jsx) | `{ active, onSelect, onPlatforms, query, onQuery }`; sticky tabs and expandable search. |
| `CategoryGrid` | [`arcade/sections/CategoryGrid.jsx`](../../src/components/arcade/sections/CategoryGrid.jsx) | `{ title, icon, games, query, shown, onMore, onReset }`. |
| Arcade `GameCard` | [`arcade/components/GameCard.jsx`](../../src/components/arcade/components/GameCard.jsx) | `{ game, priority = false }`; game object provides name/category/badge/image. |
| `GameRow` | [`arcade/components/GameRow.jsx`](../../src/components/arcade/components/GameRow.jsx) | `{ id, title, icon, games, onViewAll }`; rail of cards and View All actions. |
| `SectionHead` | [`arcade/components/SectionHead.jsx`](../../src/components/arcade/components/SectionHead.jsx) | `{ id, icon, title, meta, children }`. |
| `ArcadeIcon` | [`arcade/components/ArcadeIcon.jsx`](../../src/components/arcade/components/ArcadeIcon.jsx) | `{ name, className = 'ic' }`; inline icon. |
| `useInView(ref, { threshold = 0.2, once = true })` | [`arcade/hooks/useInView.js`](../../src/components/arcade/hooks/useInView.js) | Boolean visibility state with IntersectionObserver fallback. |
| `useAutoRoll(ref, { enabled = true, interval = 2400, gap = 8 })` | [`arcade/hooks/useAutoRoll.js`](../../src/components/arcade/hooks/useAutoRoll.js) | Advances visible horizontal rail; pauses on hover/touch/hidden tab/reduced motion. |
| `useStoryProgress(count)` | [`arcade/hooks/useStoryProgress.js`](../../src/components/arcade/hooks/useStoryProgress.js) | Returns index, run key, go/next, reduced, paused, bind. |
| `useCountUp(to, { decimals = 0, ms = 1600 })` | [`arcade/hooks/useCountUp.js`](../../src/components/arcade/hooks/useCountUp.js) | Returns ref and formatted value; starts when 60% visible. |
| `useReducedMotion()` | [`arcade/hooks/useReducedMotion.js`](../../src/components/arcade/hooks/useReducedMotion.js) | React state synced to `prefers-reduced-motion`. |

Arcade sections include `ArcadeHero`, `ArcadeLobby`, `FeaturedSpotlight`, `JackpotBanner`, and `SpinWheelBanner`.

## Blog and stores components

| Component/API | Source | Props |
| --- | --- | --- |
| `BlogHero` | [`blog-page/sections/BlogHero.jsx`](../../src/components/blog-page/sections/BlogHero.jsx) | `{ stats }`. |
| `BlogFilters` | [`blog-page/sections/BlogFilters.jsx`](../../src/components/blog-page/sections/BlogFilters.jsx) | `{ categories, active, onSelect }`. |
| `BlogPagination` | [`blog-page/sections/BlogPagination.jsx`](../../src/components/blog-page/sections/BlogPagination.jsx) | `{ page, total, onPage }`. |
| `BlogCard` | [`blog-page/components/BlogCard.jsx`](../../src/components/blog-page/components/BlogCard.jsx) | `{ post, lead = false, index = 0 }`; exported `BlogCardSkeleton({ lead = false })`. |
| `fetchBlogList` | [`blog-page/lib/blog.js`](../../src/components/blog-page/lib/blog.js) | `{ signal }` optional; returns normalized list or throws for HTTP failure. |
| `StoresHero` | [`stores-page/sections/StoresHero.jsx`](../../src/components/stores-page/sections/StoresHero.jsx) | `{ sections, onJump }`; used only by unconnected `StoresShell`. |
| `PackageSection` | [`stores-page/sections/PackageSection.jsx`](../../src/components/stores-page/sections/PackageSection.jsx) | `{ id, title, subtitle, icon, variant, items, loading, skeletons = 3, empty, welcomeExpiresAt }`; currently unconnected to `/stores`. |
| `PackageCard` | [`stores-page/components/PackageCard.jsx`](../../src/components/stores-page/components/PackageCard.jsx) | `{ pkg, variant = 'standard', index = 0, welcomeExpiresAt = null }`; skeleton variant also exported. |
| `fetchStorePackages` | [`stores-page/lib/packages.js`](../../src/components/stores-page/lib/packages.js) | `{ signal }` optional; used by unconnected shell, not active `/stores` route. |

The active `/stores` `StorePage` has three internal tabs and local state; it is not parameterized as a reusable component.

## Account, referral, platforms, and redemption

- `AccountPage` has internal `TabPicker`; tabs map to `ProfileTab`, `ReferralContent`, `KycTab`, `PasswordTab`, `ConnectorsTab`, `TransactionsTab`, and `ResponsibleTab`.
- Account shared form primitives are exported by [`account-page/tabs/ui.jsx`](../../src/components/account-page/tabs/ui.jsx): `Field({ label, id, hint, error, children })`, `Card({ title, sub, children, className = '' })`, and `Toggle({ on, onChange, label })`.
- `ReferralContent` is exported by [`referral-page/ReferralPage.jsx`](../../src/components/referral-page/ReferralPage.jsx) and reused in the account Referral panel.
- `PlatformCard({ platform, variant = 'grid', index = 0 })` is in [`platforms-page/components/PlatformCard.jsx`](../../src/components/platforms-page/components/PlatformCard.jsx).
- `PlatformsHero({ onBrowse })` is in [`platforms-page/sections/PlatformsHero.jsx`](../../src/components/platforms-page/sections/PlatformsHero.jsx).
- `AmountField({ id, value, onChange })` and `RedeemIcon({ name, className = 'ic' })` are in `redeem-page/components/`.
- `RedeemForm` and account tab components are fixed page panels, not connected API forms.

## Complete source inventory

The complete route-level component/module inventory is grouped below. Components not given a distinct prop signature above are page-specific fixed compositions; consult their source before reusing them.

| Feature | Shell / components / sections |
| --- | --- |
| About | `AboutShell`; `AboutHero`, `ChapterNav`, `Entertainment`, `FairPlay`, `LegalInfo`, `OurPromise`, `PlayerJourney`, `PlayerVoices`, `SafetySupport`, `StatsBand`, `WaitingCta`; `about-page/data/about.js`, `about-page/lib/motion.js`. |
| Account | `AccountPage`, `Icon`; tabs `ConnectorsTab`, `KycTab`, `PasswordTab`, `ProfileTab`, `ResponsibleTab`, `TransactionsTab`, `ui`. |
| Arcade | `ArcadeShell`; components `ArcadeIcon`, `GameCard`, `GameRow`, `SectionHead`; sections `ArcadeHero`, `CategoryBar`, `CategoryGrid`, `FeaturedSpotlight`, `JackpotBanner`, `SpinWheelBanner`; `ArcadeLobby`, shared lobby UI; hooks `useAutoRoll`, `useCountUp`, `useInView`, `useReducedMotion`, `useStoryProgress`; data `arcade/data/arcade.js`. |
| Blog | `BlogShell`, `BlogCard`, `BlogFilters`, `BlogHero`, `BlogPagination`, `blog-page/lib/blog.js`. |
| Landing | `LandingShell`, `LandingEffects`; components `HeroCoins`, `IconSprite`, `QuickActions`, `RubLamp`, `SocialLinks`; sections listed above plus `Hero`, `SiteHeader`, and `heroSlides`; `GenieSmoke`, `PageSound`, mascot engine modules, constants, `cardTilt`, `gsap-setup`, `idle`, and `motion`. |
| Lobby | `LobbyShell`; components `BottomNav`, `CategoryBar`, `ChatPanel`, `Countdown`, `FeaturedArt`, `Footer`, `GameCard`, `Hero`, `Icon`, `Leaderboard`, `Mosaic`, `Navbar`, `PagedSection`, `Picker`, `SectionHeader`, `Sections`, `SideMenu`, `Spotlight`, `Sprite`, `Tournaments`, `WorldLayers`; hooks `useHeroSlider`, `useReveal`; data `fx.js`, `home.js`; `effects/scrollFx.js`. |
| Platforms | `PlatformsShell`, `PlatformCard`, `HowItWorks`, `JoinBanner`, `PlatformGames`, `PlatformsHero`, `platforms-page/lib/motion.js`. |
| Redemption | `RedeemShell`, `AmountField`, `RedeemIcon`, `RedeemForm`, `BalanceCard`, `RedeemHeader`, `RedeemInfo`, `redeem-page/lib/redeem.js`. |
| Referral | `ReferralPage` (also exports `ReferralContent`). |
| Rips | `RipsComingSoon`. |
| Stores | `StorePage`, `StoresShell`, `PackageCard`, `PackageSection`, `StoreDisclaimer`, `StoresHero`, `stores-page/lib/packages.js`; note only `StorePage` is route-connected. |
| VIP | `VipPage`. |
| Shared site | `AccountMenu`, `AuthedNav`, `DownloadAppModal`, `ExclusivePlatforms`, `GemScrollbar`, `MainTabs`, `NoPurchase`, `NotificationsMenu`, `PageShell`, `Rail`, `SiteNavHeader`; `platforms.js`; auth `AuthModal`, `SessionGate`, `authContent.js`, `session.js`; loader `Loader`, `RouteLoader`. |

This inventory records implementation modules, not a guarantee that every file is a generic reusable component. Route files in `src/app/` and CSS files in each feature directory complete the page implementations.
