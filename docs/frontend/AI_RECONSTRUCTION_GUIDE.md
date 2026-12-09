# AI Reconstruction Guide

## Objective

Recreate the **current repository implementation** as faithfully as possible, using inspected source as the authority. This is not permission to redesign, migrate frameworks, invent backend behavior, or treat local/demo state as production data.

## Source-of-truth order

1. Route entry files under `src/app/`.
2. Shell and feature components under `src/components/`.
3. Imported CSS, data/constants, hooks, and assets used by those components.
4. Shared theme and configuration: `src/app/globals.css`, landing-page styles, `tailwind.config.js`, `next.config.mjs`, and `package.json`.
5. This documentation as navigation and explanation, cross-checking exact values in source before editing.

The root `FRONTEND_DESIGN_DOCUMENTATION.md` reflects a prior request to describe React + Vite as a target. The actual project is Next.js App Router. Do not silently convert the application to Vite during a visual reconstruction.

## Reconstruction sequence

### 1. Establish runtime and routes

- Preserve the Next.js App Router structure and `@/*` → `src/*` imports.
- Review [`PROJECT_ARCHITECTURE.md`](PROJECT_ARCHITECTURE.md) and [`PAGE_DOCUMENTATION.md`](PAGE_DOCUMENTATION.md).
- Build one route at a time; the landing page and lobby are visually distinct systems, while inner pages commonly reuse `PageShell`.
- Keep metadata and current route behavior intact.

### 2. Establish design primitives

- Use [`DESIGN_SYSTEM.md`](DESIGN_SYSTEM.md) for source-backed colors, typography, and shared layout tokens.
- Use [`RESPONSIVE_DESIGN.md`](RESPONSIVE_DESIGN.md) for exact declared breakpoints and container rules.
- Use [`ASSETS_AND_RESOURCES.md`](ASSETS_AND_RESOURCES.md) to locate assets; inspect actual image content and consuming component before selecting.
- No screenshot evidence is included. Do not claim pixel-verified measurements from this package.

### 3. Rebuild component composition

- Follow [`COMPONENT_DOCUMENTATION.md`](COMPONENT_DOCUMENTATION.md) for shared props and feature grouping.
- Preserve existing component boundaries and section order rather than creating duplicate versions of shared controls.
- Use the route's actual imported shell. For example, `/stores` uses `StorePage`, not the source-present but unconnected `StoresShell`.
- Match loading, empty, error, and local demonstration states as implemented; clearly mark any behavior that cannot be confirmed from source.

### 4. Rebuild interactions and motion

- Use [`ANIMATION_AND_INTERACTIONS.md`](ANIMATION_AND_INTERACTIONS.md) and inspect exact GSAP/CSS declarations before changing them.
- Preserve reduced-motion behavior, touch interaction, visibility/hover pauses, event cleanup, and URL hash/query state.
- Do not add a new animation package; only GSAP is declared as an animation dependency.
- Validate selector-dependent GSAP behavior against rendered DOM and note the console observations in the audit.

### 5. Treat data boundaries accurately

- [`IMPLEMENTATION_DETAILS.md`](IMPLEMENTATION_DETAILS.md) records the active blog GET endpoint and local state/data boundaries.
- Only the blog fetch is route-connected among the reviewed API flows. The package-fetch utility exists but is not connected to the active store route.
- Do not invent account/auth/payment/redeem/game endpoints, balances, or success states.
- Keep secrets out of client-visible variables and documentation.

### 6. Verify

- Run existing `npm run lint` and `npm run build` commands as appropriate; no automated test suite is declared.
- Test every route at representative phone, tablet, and desktop sizes using the source breakpoints.
- Check interaction states, reduced motion, route/hash/query behavior, empty/error states, and browser console.
- Compare visual results against the actual running site when accessible; this documentation alone does not provide screenshot-level reference.

## Fidelity checklist

- [ ] Same Next.js route structure and route access behavior.
- [ ] Correct section order and page-specific shell on all 12 routes.
- [ ] Exact fonts, colors, radii, spacing, and asset paths from source.
- [ ] Mobile/tablet/desktop behavior follows actual CSS rather than inferred generic breakpoints.
- [ ] Shared components retain their documented prop contracts and CSS hooks.
- [ ] Animations honor reduced motion and clean up listeners/timers/observers.
- [ ] Blog request behavior and error/loading states remain consistent.
- [ ] Demo/local state is not represented as a real backend feature.
- [ ] No screenshots or unverified visual dimensions are claimed.
- [ ] Documentation is updated with any verified implementation changes.
