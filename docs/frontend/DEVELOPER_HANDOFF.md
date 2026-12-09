# Developer Handoff

## Current state

The repository is a Next.js 15.5.29 / React 18 frontend with 12 App Router routes. This package describes the inspected implementation and is not a migration or a replacement specification. No website source code has been changed for this documentation work. Screenshots are omitted per request.

## Start here

1. Read [README](README.md) for the documentation index and route map.
2. Read [Project Architecture](PROJECT_ARCHITECTURE.md) and [Page Documentation](PAGE_DOCUMENTATION.md) to understand routes and composition.
3. Use [Design System](DESIGN_SYSTEM.md), [Design Handoff](DESIGN_HANDOFF.md), [Responsive Design](RESPONSIVE_DESIGN.md), and [Assets and Resources](ASSETS_AND_RESOURCES.md) for visual implementation.
4. Check [Component Documentation](COMPONENT_DOCUMENTATION.md) and [Animation and Interactions](ANIMATION_AND_INTERACTIONS.md) before changing shared markup or motion hooks.
5. Check [Implementation Details](IMPLEMENTATION_DETAILS.md) and this audit before connecting or altering data flows.
6. Use [AI Reconstruction Guide](AI_RECONSTRUCTION_GUIDE.md) for a source-first reproduction workflow.

## Safe local workflow

- Use the Node version required by `package.json` (`>=20.9.0`).
- Install dependencies with the repository's existing lockfile/package-manager workflow before running commands.
- `npm run dev -- -p 3001` starts the app on port 3001 when that port is free.
- `npm run lint` is available but produces warnings and uses Next 15's deprecated `next lint` command.
- `npm run build` is the production-build check; `npm run start` requires a successful build first.
- No automated test command is currently declared.

## Guardrails

- Treat Next.js as the actual runtime; the root `FRONTEND_DESIGN_DOCUMENTATION.md` describes an earlier React + Vite target-state request only.
- Do not treat `ds-session` as authentication, local fixture data as authoritative, or local button interactions as completed transactions.
- The active `/stores` route is `StorePage`; do not assume `StoresShell` or `/api/v1/package` is connected to that route.
- Keep environment values and credentials out of documentation and source control. `NEXT_PUBLIC_*` values are public to the browser.
- Preserve reduced-motion fallbacks, keyboard/touch controls, route query/hash semantics, and CSS selector contracts.
- Do not replace assets by filename similarity alone; verify actual use and appearance.

## Before handoff or release

- Verify all 12 routes against agreed product requirements.
- Confirm intended API contracts and authorization with backend owners.
- Run lint and a clean production build; review warnings and test on target browsers/device widths.
- Test guest/member route behavior, forms, keyboard/touch inputs, error/loading/empty states, and reduced motion.
- Update this documentation package when routes, data sources, design tokens, component APIs, or responsive behavior change.

## Open decisions and blockers

- Product choice for the store route: retain local demo tabs or connect the package API implementation.
- Authentication and server authorization approach are not defined by this frontend repository.
- Backend contracts for account, referral, VIP, redemption, and game flows are not established in the inspected frontend.
- Build/deployment success and production behavior remain unverified.
- Screenshot evidence was intentionally excluded; any pixel-perfect visual signoff requires a separate capture/review pass.
