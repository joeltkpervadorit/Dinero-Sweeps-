# Design Handoff

## Visual intent

The site combines an immersive social-casino/night-sky setting with energetic neon accents and polished game artwork. The landing page's “Three Wishes” narrative creates a guided, long-scroll introduction; member-facing pages shift to a functional lobby/header pattern while retaining the same palette, typography, icons, and glow treatments.

The strongest visual identifiers in the implementation are:

- Near-black violet backgrounds (`#0d0820`) and deep plum surfaces (`#1b0f3a`).
- Bright magenta/pink and violet glows, plus warm gold highlights.
- Bricolage Grotesque display type, Figtree body type, Instrument Serif accents, and additional loaded display families.
- Layered artwork, radial ambient light, softly rounded panels, inset outlines, neon edge effects, and card stacks.
- Game imagery and the genie/mascot used to make the pages feel illustrated rather than like a generic dashboard.

See [Design System](DESIGN_SYSTEM.md) for the exact shared values and source files.

## Inspiration and authorship

The design workflow described by the project owner uses Claude Code and visual research from Pinterest, Dribbble, Awwwards, and other UI/design websites. Treat those sources as inspiration for exploring composition, color, hierarchy, transitions, and interface patterns—not as instructions to duplicate a reference.

For new work, distill a reference into the problem it solves, then recompose it for the brand, actual content, and screen size. Use project-owned/licensed artwork. Do not copy complete screens, distinctive artwork, or other protected designs.

## Page-level design cues

- **Landing:** full-width visual hero and carousel; floating coins and smoke; stacked, colorful sections; scroll-progress storytelling; brand mascot and dramatic illustrated footer.
- **Lobby:** full-bleed game environment, dark glass navbar, horizontal category navigation, game-card shelves, provider spotlights, bottom navigation, chat/menu overlays.
- **Arcade:** retro-arcade hero with 3D orbiting game art, sticky category/search controls, clear game tiles and filtered grid.
- **About:** editorial story chapters, number/stat band, chapter navigation, highlighted promise statements, card spotlights, legal and support content.
- **Blog:** compact editorial hero, category pills, featured lead card plus a grid, pagination, skeleton/error/empty states.
- **Platforms:** illustrated hero, redemption ticker, partner platform card grid.
- **Account:** member identity summary and tabbed settings. Desktop uses a sidebar; narrow layouts use a tab picker.
- **Redeem:** balance/form/information grouping; phone order is balance → form → information.
- **Referral:** offer-led hero with copy/share invite link, three-step explainer, statistic cards, empty/referral list state.
- **Stores:** active route is a simple Buy/Redeem/Bonus tab UI; the richer API-backed package page exists separately but is not wired.
- **VIP:** progress card, six tier cards, XP methods, comparison table, and action buttons.
- **Rips:** intentionally restrained coming-soon card; do not invent product details.

Exact render order and interaction state are in [Page Documentation](PAGE_DOCUMENTATION.md).

## Visual review principles

1. Protect content hierarchy: the primary CTA and key page heading should remain obvious.
2. Keep high-intensity treatments selective. If every card glows, nothing reads as a focus.
3. Preserve contrast over busy artwork; text readability takes precedence over decoration.
4. Prefer the actual artwork and CSS tokens in `public/` and feature styles over substitute assets.
5. Design loading, empty, error, and reduced-motion states alongside the happy path.
6. Keep desktop/tablet/mobile composition intentional, not merely scaled down.
7. Respect native scrolling and the reduced-motion preference.

## Inspiration workflow for future features

Collect a small set of relevant references, note the specific traits worth learning from, and record the adaptation rationale in the feature PR/design handoff. Claude Code may assist with JSX/CSS exploration and iteration; confirm generated code against the existing component patterns, tokens, responsive styles, accessibility semantics, and actual asset library.
