# Implementation Details

## Runtime and dependencies

The current application is Next.js 15.5.29 App Router on React 18, written in JavaScript/JSX. `package.json` declares GSAP 3.12.5, Tailwind CSS 3.4, PostCSS, Autoprefixer, and ESLint with `eslint-config-next`. Node is declared as `>=20.9.0`.

The `@/*` alias resolves into `src/*`. [`next.config.mjs`](../../next.config.mjs) enables React strict mode and exposes `NEXT_PUBLIC_LAMP_BONUS_CODE` using the `NEXT_PUBLIC_LAMP_BONUS_CODE` or `VITE_LAMP_BONUS_CODE` value, defaulting to an empty string. [`tailwind.config.js`](../../tailwind.config.js) scans `src/**/*.{js,jsx}`, disables Tailwind Preflight, and declares project utility colors, keyframes, and font families. Feature pages also use extensive page-local CSS.

The app is **not currently a React + Vite project**. The root [`FRONTEND_DESIGN_DOCUMENTATION.md`](../../FRONTEND_DESIGN_DOCUMENTATION.md) records an earlier target-state request; it is not evidence that the current app has migrated.

## Route and shared rendering

`src/app/` contains the 12 App Router routes documented in [Page Documentation](PAGE_DOCUMENTATION.md). `src/app/layout.js` mounts global controls and fonts. Inner routes commonly delegate to a feature shell in `src/components`; the public landing and lobby have distinct composition and styling.

`SessionGate` is a client-side presentation gate backed by the localStorage key `ds-session`. A guest may view `/`; member-flagged local state routes `/` to `/lobby`; guest requests for other routes redirect to `/#login`. This is not server-side authentication or authorization and must not be used to protect sensitive data.

## State and data sources

State is primarily React component state and custom hooks. URL query state is used for some page navigation/filtering; browser storage is used for local presentation preferences and demonstration session state. No external state-management package is declared.

| Area | Data source / state | Verified boundary |
| --- | --- | --- |
| Session gate and auth UI | `ds-session`, modal React state, login/signup hash | Frontend demonstration only; no auth API call is implemented here. |
| Landing interactions | React state, static constants, Web Audio | Promo UI is local; no transactional account behavior. |
| Lobby/arcade | Local arrays/fixtures, React state, CSS sprite assets | Game/favorite/spin interactions shown in this project are not backed by a game service. |
| Blog | Active GET endpoint (see below), client state, URL category/page | API-backed list; no mutation endpoints are used. |
| Account/referral/VIP/redeem | Local display/form state and fixture/demo values | Do not treat balances, identity, eligibility, or submissions as authoritative. |
| `/stores` | `StorePage` with local tabs/promos/timer state | Current route does not fetch package data. |

## API integration

The active API integration found in route-connected source is the blog list:

- [`blog-page/lib/blog.js`](../../src/components/blog-page/lib/blog.js) performs `GET {API_BASE}/api/v1/get-blog-info`.
- `API_BASE` is `NEXT_PUBLIC_API_URL`, then `NEXT_PUBLIC_BASE_URL`, then `http://localhost:8080`.
- Request includes `credentials: 'include'`, JSON content type, `cache: 'no-store'`, and an optional abort signal.
- It normalizes `data.blogDetails`, filters invalid slugs, maps localized strings/dates, and throws for non-2xx HTTP status. The page handles loading/error/empty states and retry.

A separate package API implementation exists:

- [`stores-page/lib/packages.js`](../../src/components/stores-page/lib/packages.js) calls `GET /api/v1/package?limit=50&pageNo=1`, includes credentials, disables cache, normalizes API package rows, and groups tiers.
- It is used by [`StoresShell.jsx`](../../src/components/stores-page/StoresShell.jsx), which is **not imported by** [`src/app/stores/page.js`](../../src/app/stores/page.js). The active route currently renders `StorePage.jsx`. This packages endpoint must not be described as active `/stores` functionality.

No API keys, passwords, or credential values are documented here. Configure only public base URLs through the existing environment variables; never expose secrets through `NEXT_PUBLIC_*`.

## Styling and conventions

- Shared design tokens and global `.ds` rules are in landing styles; feature families have their own CSS under `src/components/<feature>/styles/` or next to the feature.
- Tailwind is used most visibly in arcade subfeatures, while major landing and inner-page designs use authored CSS.
- `PageShell` standardizes inner-page wrapper/header/footer; feature shells compose local content.
- CSS custom properties carry theme values and animation state; retain selector contracts when refactoring JavaScript-driven effects.
- Components follow direct ES module imports with the `@/` alias and mostly use named or default React function exports.

## Local development and quality commands

From `package.json`:

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start Next development server. A port can be passed through Next CLI, e.g. `npm run dev -- -p 3001`. |
| `npm run build` | Create production build. |
| `npm run start` | Serve an existing production build. |
| `npm run lint` | Run `next lint`. |

No test script or automated test/spec files were found in the repository inventory. The current `next lint` command is deprecated by Next 15; lint ran successfully in the prior session but reported 185 warnings and no lint errors. Warnings include raw `<img>` optimization notices and custom font placement.

## Deployment configuration

[`vercel.json`](../../vercel.json) identifies the framework as `nextjs` and output directory `.next`. This is the verified deployment configuration in the repository. No production build artifact was present during inspection; `next start` therefore could not be used to validate production behavior. Build/deployment success remains unverified.
