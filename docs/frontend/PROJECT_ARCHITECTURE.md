# Project Architecture

## Current stack and runtime

The project is a Next.js App Router application—not Vite—with React and JavaScript/JSX:

- Next.js `15.5.29`, React `^18.2.0`, React DOM `^18.2.0`.
- GSAP `3.12.5`.
- Tailwind CSS `^3.4.14`, PostCSS `^8.5.23`, Autoprefixer `^10.5.0`.
- ESLint `^8.57.1`, `eslint-config-next` `^15.5.29`.
- Node engine: `>=20.9.0`.

The package scripts are `next dev`, `next build`, `next start`, and `next lint`. `jsconfig.json` maps `@/*` to `src/*`; there is no TypeScript setup or external state-management dependency.

## Runtime composition

[`src/app/layout.js`](../../src/app/layout.js) imports global CSS and renders the shared root composition in this order:

1. `MainTabs`
2. `SessionGate` around the route page
3. `GemScrollbar`
4. `AuthModal`
5. `AuthedNav`
6. `RouteLoader`

The root defines document metadata, viewport safe-area settings (`viewportFit: 'cover'`), the `#0d0820` theme color, and Google Fonts links. `reactStrictMode` is enabled in [`next.config.mjs`](../../next.config.mjs).

Route entries in `src/app/**/page.js` normally supply metadata and render a feature component. Large page implementations are grouped by feature in `src/components/`. The public landing page uses its own `LandingShell`; the inner site pages use [`PageShell`](../../src/components/site/PageShell.jsx), which adds the icon sprite, shared header, main wrapper, footer, and card-tilt effect.

## Route tree

```text
src/app/
  page.js                 /             HomeGate -> LandingShell
  lobby/page.js           /lobby        LobbyShell
  arcade/page.js          /arcade       ArcadeShell
  about-us/page.js        /about-us     AboutShell
  blog/page.js            /blog         BlogShell
  platforms/page.js       /platforms    PlatformsShell
  account/page.js         /account      AccountPage
  redeem/page.js          /redeem       RedeemShell
  referral/page.js        /referral     ReferralPage
  rips/page.js            /rips         RipsComingSoon
  stores/page.js          /stores       StorePage
  vip/page.js             /vip          VipPage
  loading.js              Route loading fallback
  not-found.js            Not-found screen
```

Each route's page metadata and imported implementation are indexed in [Page Documentation](PAGE_DOCUMENTATION.md).

## Access and navigation behavior

[`SessionGate`](../../src/components/site/auth/SessionGate.jsx) reads session state through [`useSession`](../../src/components/site/auth/session.js), which uses `useSyncExternalStore` and the `ds-session` localStorage key.

- While session state is unknown, the landing route is rendered; other paths show the loader.
- A guest can see `/`; a guest entering another route is redirected to `/#login`.
- A locally signed-in visitor is redirected from `/` to `/lobby`.
- A locally signed-in visitor can view the other routes.
- The auth modal's valid submit calls `signIn()` and navigates to `/lobby`; this is explicitly a frontend-only placeholder, not server authentication.

`MainTabs` is mounted once in the root. When visible for a signed-in visitor, it links Casino (`/lobby`), Redeem (`/redeem`), and Arcade (`/arcade`, also the `/platforms` active tab). `SiteNavHeader` provides Lobby, Arcade, Platforms, Stores, Blog, and About links for inner pages.

## Feature boundaries

```text
src/components/
  site/             Shared shell, auth/session UI, navigation, loaders, dialogs
  landing-page/     Home experience, sections, design CSS, mascot and GSAP motion
  lobby-page/       Member lobby UI, fixture data, scrolling and reveal effects
  arcade/           Arcade pages, game/category data, hooks, motion styles
  about-page/       Story page, content data, scroll/spotlight helpers
  blog-page/        Blog page, API helper, cards, filters and pagination
  stores-page/      Active tabbed store plus a separate unconnected API shell
  account-page/     Account tabs, fixture data and form UI
  platforms-page/   Partner platform page and motion
  redeem-page/      Redemption UI flow and helpers
  referral-page/    Referral UI and fixture data
  rips-page/        Coming-soon page
  vip-page/         VIP tier UI and fixture data
```

Feature-specific CSS is imported by its shell/component; global CSS is in [`src/app/globals.css`](../../src/app/globals.css). Static resources are served from `public/`.

## Not-found and loading behavior

[`src/app/loading.js`](../../src/app/loading.js) returns an edge-to-edge dark background while a route is pending. The branded overlay is handled separately by `RouteLoader` for selected routes and transitions. [`src/app/not-found.js`](../../src/app/not-found.js) provides a minimal centered “Page not found” message and a home link.

## Hosting configuration

[`vercel.json`](../../vercel.json) declares `framework: "nextjs"` and `.next` as the output directory. A Vite migration would require replacing route entry points, scripts, environment variable conventions, and deployment rewrites; it has not been performed.
