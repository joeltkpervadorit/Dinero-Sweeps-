# Frontend Design Documentation

## Scope and implementation status

This document describes the visual direction, user experience, and intended React + Vite frontend structure for the website. The design direction and workflow described here incorporate the team's stated use of Claude Code and visual references from Pinterest, Dribbble, Awwwards, and other UI design websites.

This is a design guide and target-state document, not a claim that the project has already migrated to Vite. The repository currently runs on Next.js; the application and its configuration have not been changed as part of this documentation update.

## 1. Design vision

The website presents a polished, immersive social-casino experience. Its visual language combines a dark, atmospheric foundation with vivid neon accents, gold highlights, expressive game artwork, and bold display typography. Pages are designed to feel energetic and premium while keeping primary actions, game discovery, and supporting information easy to find.

The landing page uses a “Three Wishes” narrative and staged content sections. Related experiences—including the lobby, arcade, promotions, store, account, and informational pages—reuse the brand's visual language while adapting their layout to each page's purpose.

## 2. Inspiration and design workflow

Visual research draws inspiration from:

- **Pinterest** for collecting mood boards, color combinations, illustration ideas, and broad visual references.
- **Dribbble** for interface concepts, component treatments, and interaction ideas.
- **Awwwards** and other UI/design websites for studying polished digital experiences, visual hierarchy, and motion.
- **Claude Code** as a design and development aid for exploring ideas, implementing UI, and iterating on components and styling.

These references inform the design; they are not specifications to reproduce. The goal is to select useful patterns, reinterpret them for the Dinero Sweeps brand and audience, and create original page compositions and interactions. Use licensed or project-owned artwork and assets rather than copying third-party designs.

A practical design loop is:

1. Gather and compare references for the page's purpose and audience.
2. Identify transferable ideas—such as hierarchy, spacing, contrast, card structure, or motion—without duplicating a complete screen.
3. Sketch the page flow and define its key action, supporting content, and responsive behavior.
4. Build the interface from reusable React components and the existing design tokens.
5. Review the rendered page at mobile, tablet, and desktop sizes; refine spacing, legibility, interaction, and accessibility.

## 3. Visual identity and design system

The existing styles establish a dark, fantasy-inspired palette with bright accents. Representative tokens include:

| Role | Existing color examples |
| --- | --- |
| Night background | `#0d0820` |
| Plum surface | `#1b0f3a` |
| Neon pink | `#fe49f3`, `#ff85f8` |
| Violet | `#7b3cff` |
| Gold highlight | `#ffcf5a`, `#f5a623` |

Use the darkest tones for large backgrounds and contrast; reserve pink, violet, and gold for emphasis, calls to action, active states, and decorative lighting. Keep text readable over gradients and artwork. Gradients, glows, borders, and shadows should reinforce hierarchy rather than compete with the content.

The layout styles define shared CSS custom properties and typography roles. Bricolage Grotesque, Figtree, Instrument Serif, Montserrat, and Russo One are loaded by the current root layout. The visual system uses expressive display typography alongside clear body text; preserve that contrast while maintaining readable line lengths and sizes.

## 4. Page composition and information hierarchy

Build each page around its primary user goal:

- **Landing:** brand introduction, key calls to action, game and platform discovery, promotional stories, trust information, FAQs, and footer.
- **Lobby and arcade:** game discovery, categories, featured content, and scannable game cards.
- **Stores and redemption:** clear amounts, eligibility or explanatory details, loading/error/empty states, and deliberate action hierarchy.
- **About and supporting pages:** editorial sections, concise navigation, and clear paths back to the main experience.
- **Account and member-oriented pages:** grouped settings and forms with visible selection, validation, and confirmation states.

Use headings, section labels, spacing, and card groupings to guide scanning. Keep important actions visually prominent, but avoid using every accent color and animation at the same time. Empty, loading, and error states should use the same visual language as the page without obscuring what happened or what the user can do next.

## 5. Layout and responsive behavior

The `.ds` wrapper is the shared design-system container and establishes the named `page` inline-size container used by container-query layouts. Keep page sections inside the intended wrapper; the landing page's fixed mascot and effect layers sit outside it where required by their positioning.

The existing CSS is mobile-first and combines container queries with media queries. Design for narrow screens first, then expand grids, spacing, navigation, and artwork placement as room becomes available. Maintain comfortable tap targets, avoid horizontal overflow, and keep text and controls legible over decorative backgrounds.

Use the current page-specific CSS files and class-prefix conventions. Prefer shared tokens and established components over one-off values. Tailwind is installed in the repository, but the existing page design is primarily implemented in regular CSS; do not assume utility classes are the source of the current visual system.

## 6. Components and visual consistency

Page interfaces are assembled from feature-level shells, sections, and smaller components. Shared site UI includes navigation, account menus, dialogs, loaders, icon sprites, and common page framing. Feature directories group their own components, styles, data, and interaction helpers.

When adding or refining a design:

- Reuse existing button, heading, card, spacing, and icon treatments where appropriate.
- Keep feature-specific styles scoped with their existing prefixes.
- Use consistent states for hover, focus, active, disabled, loading, and error.
- Keep component APIs focused on content and behavior rather than duplicating page-specific styling everywhere.
- Preserve class names used by CSS and selector-driven motion, or update those selectors with the component.

## 7. Motion and interaction design

The interface combines CSS transitions and keyframes with page-specific interaction hooks. GSAP and ScrollTrigger are used for selected landing-page choreography; other areas use reveals, sliders, count-up effects, category filters, pagination, and card tilt.

Motion should support the story and feedback, not block reading or navigation. Preserve native scrolling and make content usable if animation does not run. Respect `prefers-reduced-motion` in both CSS and JavaScript, and clean up observers, timers, event listeners, and animation contexts when components unmount.

## 8. Assets, imagery, and iconography

Artwork and interface imagery are organized under `public/assets`, `public/lobby`, and `public/images`. Use the supplied brand, game, promotion, and UI assets consistently with the intended page hierarchy. Select responsive artwork where the repository provides desktop, tablet, or mobile variants, and avoid stretching images beyond their intended aspect ratios.

Use meaningful alternative text for informative imagery and empty alternatives for purely decorative visuals. Keep icons visually consistent in size, alignment, and contrast. Do not introduce external reference-site assets as production assets without appropriate rights.

## 9. Accessibility and inclusive design

Maintain semantic headings and navigation, descriptive labels for icon-only controls, visible keyboard focus, and appropriate status/alert semantics for asynchronous changes. Ensure text and controls have sufficient contrast against gradients and images. Do not communicate state through color or animation alone.

Support keyboard interaction, reduced-motion preferences, and small-screen use. Verify forms have understandable labels and validation messages, and ensure loading or error feedback is available to assistive technology.

## 10. Design data and interface states

Several experiences are currently driven by local UI state or demonstration data. The shared navigation includes demonstration balances, and the current session flag is a frontend-only presentation mechanism. These are not authoritative user or transaction data and should not be represented visually as verified account state.

The current blog and store experiences load data from API endpoints and include loading/error handling. Designs for these pages should account for real content variation, empty results, failed requests, and retry actions—not only the ideal populated state.

## 11. React + Vite target structure

The intended React + Vite direction keeps the existing feature organization while replacing framework-specific route entry points with a client-side router. React Router is a possible routing choice, but it is not currently installed.

```text
index.html
src/
  main.jsx                   React application entry point
  App.jsx                    Shared application frame and route setup
  routes/                    Route-level page composition
  components/
    site/                    Shared navigation, dialogs, loaders, and page shell
    landing-page/            Landing sections, components, styles, and motion
    lobby-page/              Lobby UI, hooks, data, and styles
    arcade/                  Arcade UI, hooks, data, and styles
    about-page/              About sections, data, and styles
    blog-page/               Blog UI and data helpers
    stores-page/             Store UI and package helpers
    account-page/            Account tabs and UI
    platforms-page/          Platform page UI
    redeem-page/             Redemption page UI and helpers
    referral-page/           Referral UI
    vip-page/                VIP UI
    rips-page/               Coming-soon UI
public/                      Brand and page assets
```

In this target setup, Vite serves the development application and builds static output to `dist/`. Client-side environment variables use the `VITE_` prefix. The current repository remains Next.js until a separate migration updates its dependencies, routing, scripts, environment-variable names, and deployment configuration.

## 12. Design review and delivery checklist

Before considering a page ready for review, confirm that:

- The page expresses the brand's dark, colorful visual identity without overwhelming its content.
- The main user goal and primary action are clear.
- Layouts work at mobile, tablet, and desktop widths.
- Typography, contrast, focus states, and tap targets remain usable.
- Loading, empty, and error states are designed where data is asynchronous.
- Motion is purposeful, cleaned up correctly, and reduced when requested.
- Assets are project-owned or appropriately licensed and have suitable alternative text.
- Components and CSS follow the existing feature organization and shared design tokens.
- Reference material has informed original work rather than been copied wholesale.
