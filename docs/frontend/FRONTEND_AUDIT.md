# Frontend Audit

## Scope and method

This audit records source/configuration findings for the 12 routes in [Page Documentation](PAGE_DOCUMENTATION.md). It is a point-in-time handoff, not a penetration test, accessibility certification, or backend validation. Screenshots were deliberately omitted. Mobile browser inspection was limited to the local development app on port 3001; source declarations are the basis for exact responsive values.

## Verified implementation strengths

- Route modules are separated by feature and most delegate to focused page shells.
- Common inner pages share `PageShell`, navigation, loader, footer, and disclosure components.
- The project has a centralized `.ds` theme and feature-specific CSS, with documented responsive and reduced-motion handling.
- Blog API list code includes abort support, no-cache fetches, response normalization, and page-level loading/error/empty/retry UI.
- Landing GSAP setup is dynamically loaded after hydration and returns cleanup; page effects include reduced-motion handling.
- `next.config.mjs` enables React strict mode; Next ESLint is configured.

## Confirmed gaps and non-authoritative behaviors

| Finding | Evidence | Impact / follow-up |
| --- | --- | --- |
| Session gate is localStorage presentation state, not real authentication. | `site/auth/session.js`, `SessionGate.jsx` | Do not rely on it for access control, data authorization, or identity. Integrate with trusted server auth before production use of protected data. |
| `/stores` route does not use the store package API flow present in the repository. | `src/app/stores/page.js` imports `StorePage`; `StoresShell` uses `fetchStorePackages` but is not route-imported. | Confirm intended product behavior before connecting; documentation treats local UI as active and package flow as dormant. |
| Several account/product interactions are local/demo state. | Account, redemption, referral, VIP, lobby and store feature source | Values and actions are not evidence of live balances, eligibility, redemption, payment, rewards, or game outcomes. Backend behavior is not verified. |
| Automated test suite was not found. | No test script/spec files in inspected project; only `dev`, `build`, `start`, `lint` scripts. | Add focused tests when behavior becomes production-backed; current docs do not claim test coverage. |
| Lint output contains warnings. | `npm run lint` completed with 185 warnings and no errors. | Most include raw `<img>` Next optimization warnings and custom font placement. Review in context; do not assume all images should be mechanically replaced. |
| Next 15 reports `next lint` deprecation. | `package.json` script is `next lint`; installed Next version 15.5.29. | Plan a tooling migration separately; no unrelated lint config changes made. |
| No production build was available for preview. | `next start` attempt reported missing `.next` build. | A production build and deployment are not verified by this handoff. |
| Browser console observations warrant follow-up. | Local mobile preview showed a hydration mismatch on `/account` and GSAP missing-target warnings (including `.roll`, `.wheelx .whl`, `.wp4`). | Reproduce on a clean build and check render timing/selectors before diagnosis; observations alone do not establish cause or user impact. |
| Some implementation notes can be mistaken for active product flows. | Root `FRONTEND_DESIGN_DOCUMENTATION.md` reflects earlier React + Vite target request; unconnected `StoresShell` exists. | This docs package identifies current Next.js runtime and route-connected behavior explicitly. |

## Not verified

- Backend behavior, credential/session security, payment/redemption completion, actual game outcomes, server authorization, and API uptime.
- Pixel-perfect measurements or complete browser captures at each route/viewport. Screenshots were skipped by request.
- Production build, deployed environment variables, CDN behavior, and live deployment.
- Full accessibility audit, screen-reader behavior, keyboard coverage for every interaction, and contrast compliance.
- Asset licensing/provenance, translated copy completeness, or mobile device-specific browser behavior.
- Root cause of hydration/GSAP console observations.

## Recommended next actions

1. Establish server-authoritative authentication and authorization before treating member pages as protected functionality.
2. Decide whether `/stores` should keep local demo UI or connect to the existing package flow; align route and product behavior.
3. Add production-backed data integration for account, referral, VIP, redemption, and lobby features only with confirmed contracts.
4. Reproduce the `/account` hydration warning and GSAP selector warnings in a clean dev/build environment.
5. Prioritize image/font warnings and replace `next lint` script in a separate tooling change.
6. Add tests around real data boundaries and interactive state once API contracts are finalized.
7. Verify build and deployment in the actual target environment.
