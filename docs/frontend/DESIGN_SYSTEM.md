# Design System

## Source of truth

The main design tokens and shared page styles are in [`landing-page/styles/landing-page.css`](../../src/components/landing-page/styles/landing-page.css). Inner pages extend that styling through [`arcade/styles/arcade.css`](../../src/components/arcade/styles/arcade.css) and use `.ds` as the inherited design-system wrapper. The landing uses `landing-page-mobile.css` and `landing-page-extras.css` as later layers.

## Core color tokens

The values below are read from `.ds` in `landing-page.css`; preserve them when recreating the current design.

| CSS variable | Value | Intended use in current styles |
| --- | --- | --- |
| `--night` | `#0d0820` | Primary near-black violet background |
| `--plum` | `#1b0f3a` | Dark purple surfaces |
| `--pink` | `#fe49f3` | Neon pink highlights |
| `--pink2` | `#ff85f8` | Lighter pink accent/border |
| `--mag` | `#b303a9` | Deep magenta |
| `--vio` | `#7b3cff` | Violet accent |
| `--gold` | `#ffcf5a` | Gold emphasis |
| `--gold2` | `#f5a623` | Darker gold gradient stop |
| `--cream` | `#fff4dc` | Warm light text/highlight |
| `--tx2` | `#c9bfe6` | Secondary lavender text |
| `--bd` | `rgba(255,255,255,.09)` | Subtle border |
| `--bgc` | `#0d0820` | Page background, adjusted for motion worlds |

`tailwind.config.js` also defines `casino.dark: #05060f`, `casino.panel: #111628`, and the `v2` palette (`ink #05060f`, `red #ff3355`, `em #00e87a`, `rim #242d4a`, `pale #8a96c0`, `text #d8dffb`). These config colors are not a replacement for the landing CSS tokens.

## Typography

The root layout loads Bricolage Grotesque, Figtree, Instrument Serif, Montserrat, and Russo One from Google Fonts. The landing CSS variables include:

- `--fd`: display face, Bricolage Grotesque with Arial Narrow/system fallbacks.
- `--fs`: serif/accent face, Instrument Serif with Georgia fallback.
- `--fb`: body face, Figtree with system fallback.

Tailwind font extensions map display, condensed, and sans roles to `--font-display`, `--font-condensed`, and `--font-body` respectively. The arcade hero uses Russo One and Montserrat through utility classes. No local font files were found; rendering depends on remote Google Fonts availability and configured fallbacks.

## Containers and shared layout measurements

The `.ds` wrapper declares `container: page / inline-size`. The landing stylesheet is mobile-first and uses 600px and 1000px page-container breakpoints, with a mobile override at `max-width:999px`. Some sections add 640px, 700px, 900px, or other feature-specific breakpoints; see [Responsive Design](RESPONSIVE_DESIGN.md).

Shared inner-page metrics from `arcade.css`:

| Rule | Base | `page >= 1000px` |
| --- | ---: | ---: |
| `--hdh` header offset | `58px` | `72px` |
| `--arc` shared radius token | `12px` | `16px` |
| `.ar-main` top padding | `14px` | `24px` |
| `.ar-wrap` max width | `1240px` | `1240px` |
| `.ar-wrap` horizontal padding | `16px` | `16px` |
| `.ar-body` section gap | `40px` | `64px` |
| `.ar-body` top/bottom padding | `26px / 40px` | `36px / 56px` |

At the intermediate `page >= 600px` breakpoint, `.ar-body` section gap becomes `48px`.

## Common visual treatments

- Dark full-bleed page backgrounds and purple radial glows.
- Pink and gold inset borders, glow shadows, rounded surfaces, and image-led cards.
- Display headings use `clamp()` and container-relative sizing to scale with page width.
- Arcade game cards preserve shared `.gc-t`/`.ga` classes for hover/play overlays and tilt.
- Button styling is shared through the landing `.btn` family; inner-page additions are feature-prefixed.
- Icon sprites are rendered by the landing `IconSprite` and used by shared/page components.

## CSS organization and naming

Styles are regular global CSS, not CSS Modules. Existing feature prefixes include `.ds`, `.ar-`, `.ab-`, `.ac-`, `.bl-`, `.pl-`, `.rd-`, `.rf-`, `.rp-`, `.sp-`, and `.vp-`; lobby styles are scoped below `.hmp`. Keep selectors scoped and preserve class names referenced by motion code.

Tailwind is configured to scan `src/**/*.js` and `src/**/*.jsx`; Preflight is disabled (`corePlugins.preflight: false`). Most landing, lobby, and page-family visuals are nevertheless defined in CSS files.

## Exact values not centralized

Many component-level border radii, shadows, font sizes, and spacing values are declared directly in feature CSS or inline Tailwind class strings. For pixel-level recreation, use the linked source files as authoritative rather than inferring unlisted values from this summary.
