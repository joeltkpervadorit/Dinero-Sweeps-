# Frontend Documentation

This package is the source-grounded handoff for recreating and maintaining the Dinero Sweeps frontend. It describes the repository as inspected during this documentation task; implementation details are linked to source rather than treated as independent specifications.

## Current implementation

The website is a **Next.js 15.5.29 App Router** application using **React 18**, JavaScript/JSX, CSS, Tailwind CSS 3, and GSAP 3.12.5. It is not currently a Vite application. The earlier root-level [`FRONTEND_DESIGN_DOCUMENTATION.md`](../../FRONTEND_DESIGN_DOCUMENTATION.md) is a target-state design note; do not use it to infer the current framework or runtime.

The root layout and client session gate frame the site's route experiences. The landing page is a separately composed, scroll-led experience; member-oriented inner pages share the `PageShell`. Several screens use demonstration data or frontend-only session state.

## Route inventory

| Route | Page implementation | Primary page composition |
| --- | --- | --- |
| `/` | [`src/app/page.js`](../../src/app/page.js), [`HomeGate.jsx`](../../src/components/HomeGate.jsx), [`LandingShell.jsx`](../../src/components/landing-page/LandingShell.jsx) | Atmosphere, hero carousel, games/platforms, three wish scenes, supporting sections, mascot, footer |
| `/lobby` | [`src/app/lobby/page.js`](../../src/app/lobby/page.js), [`LobbyShell.jsx`](../../src/components/lobby-page/LobbyShell.jsx) | Lobby navigation, hero, category strip, game rails, promotions/packages, tournaments, footer |
| `/arcade` | [`src/app/arcade/page.js`](../../src/app/arcade/page.js), [`ArcadeShell.jsx`](../../src/components/arcade/ArcadeShell.jsx) | Arcade hero, category/search bar, game lobby or filtered grid, no-purchase notice |
| `/about-us` | [`src/app/about-us/page.js`](../../src/app/about-us/page.js), [`AboutShell.jsx`](../../src/components/about-page/AboutShell.jsx) | Story hero/stats, chapter navigation, promise, fair play, safety, journey, voices, legal, CTA |
| `/blog` | [`src/app/blog/page.js`](../../src/app/blog/page.js), [`BlogShell.jsx`](../../src/components/blog-page/BlogShell.jsx) | Hero, category filters, API-backed post list, pagination, no-purchase notice |
| `/platforms` | [`src/app/platforms/page.js`](../../src/app/platforms/page.js), [`PlatformsShell.jsx`](../../src/components/platforms-page/PlatformsShell.jsx) | Hero, recent-redemptions ticker, partner platform cards |
| `/account` | [`src/app/account/page.js`](../../src/app/account/page.js), [`AccountPage.jsx`](../../src/components/account-page/AccountPage.jsx) | User summary and seven query-addressable tabs; local fixture data |
| `/redeem` | [`src/app/redeem/page.js`](../../src/app/redeem/page.js), [`RedeemShell.jsx`](../../src/components/redeem-page/RedeemShell.jsx) | Header, balance, redemption form, informational rules; UI only |
| `/referral` | [`src/app/referral/page.js`](../../src/app/referral/page.js), [`ReferralPage.jsx`](../../src/components/referral-page/ReferralPage.jsx) | Referral offer/link, steps, statistics and empty state; local fixture data |
| `/rips` | [`src/app/rips/page.js`](../../src/app/rips/page.js), [`RipsComingSoon.jsx`](../../src/components/rips-page/RipsComingSoon.jsx) | Coming-soon card and navigation actions |
| `/stores` | [`src/app/stores/page.js`](../../src/app/stores/page.js), [`StorePage.jsx`](../../src/components/stores-page/StorePage.jsx) | Buy/Redeem/Bonus tabs; local bundle, timer, and promo-code UI |
| `/vip` | [`src/app/vip/page.js`](../../src/app/vip/page.js), [`VipPage.jsx`](../../src/components/vip-page/VipPage.jsx) | Current tier, selectable tiers, XP earning, benefits table, CTAs |

`/stores` currently renders `StorePage`. The separate [`StoresShell.jsx`](../../src/components/stores-page/StoresShell.jsx) and [`packages.js`](../../src/components/stores-page/lib/packages.js) package API flow exist in source but are not imported by the route.

## Documents

- [Project architecture](PROJECT_ARCHITECTURE.md) — runtime composition, routes, access gate, source map.
- [Design system](DESIGN_SYSTEM.md) — exact tokens, typography, shared layout and styling conventions.
- [Design handoff](DESIGN_HANDOFF.md) — visual intent, inspiration workflow, page-level visual rules.
- [Page documentation](PAGE_DOCUMENTATION.md) — route-by-route sections, states, behaviors, and source files.
- [Component documentation](COMPONENT_DOCUMENTATION.md) — shared component APIs, feature composition, and component inventory.
- [Animation and interactions](ANIMATION_AND_INTERACTIONS.md) — implemented libraries, effects, triggers, and parameters.
- [Responsive design](RESPONSIVE_DESIGN.md) — measured breakpoints and mobile/tablet/desktop behavior.
- [Assets and resources](ASSETS_AND_RESOURCES.md) — complete public asset inventory, fonts, and icon sources.
- [Implementation details](IMPLEMENTATION_DETAILS.md) — APIs, state, dependencies, commands, and deployment.
- [Frontend audit](FRONTEND_AUDIT.md) — verified implementation gaps and observed validation results.
- [Developer handoff](DEVELOPER_HANDOFF.md) — safe change sequence, current limitations, and acceptance checks.
- [AI reconstruction guide](AI_RECONSTRUCTION_GUIDE.md) — source-first procedure for reproducing the current site.

## Screenshots

Screenshots are intentionally omitted per the latest request. The browser was opened at a mobile viewport while inspecting the local development server, but generated screenshot files were removed. The page documentation is based on source inspection and accessible route rendering; where a visual measurement was not directly verified, it is identified as unverified.
