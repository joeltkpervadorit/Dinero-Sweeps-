# Animation and Interactions

## Libraries and runtime loading

The only declared animation library is **GSAP 3.12.5** (`gsap` package) with its `ScrollTrigger` plugin. [`gsap-setup.js`](../../src/components/landing-page/lib/gsap-setup.js) registers the plugin and exposes `gsap` and `ScrollTrigger` on `window`.

[`LandingEffects.jsx`](../../src/components/landing-page/LandingEffects.jsx) loads that setup by dynamic `import()` inside `useEffect`, after React hydration. It then calls `initMotion()` and `initCardTilt()`, and disposes both on unmount.

## Landing scroll choreography

[`initMotion()`](../../src/components/landing-page/lib/motion.js) waits for `.ds`, `window.gsap`, and `window.ScrollTrigger`. It adds `.js`, then selects animation mode:

- disabled for `prefers-reduced-motion: reduce`;
- disabled if viewport height is greater than `1500px`;
- disabled if page content height is less than viewport height plus `300px`;
- desktop mode when `.ds.clientWidth >= 1000px`, mobile mode otherwise.

The setup uses `gsap.context()` and `ScrollTrigger.refresh()`. It reapplies on resize (180ms debounce), `load`, after 300/1200/3000ms, font readiness, and late image loads. The returned disposer removes listeners/timers, reverts GSAP context, clears mode classes/data attributes, and resets highlighted platform rows.

Implemented effect groups and parameters include:

- World progress segments spanning `.top`→`.c2`, `.c2`→`.c3`, and `.c3`→`.nf`; active world changes at 55% viewport.
- Hero entrance GSAP timeline starts after 1.75s when intro exists, else 0.1s. It animates art, smoke, headings, copy, CTAs, badges, and coins with `power3.out`, stagger, and the durations defined in `motion.js`.
- Idle hero art floats with a 3.6s sine-in-out yoyo loop; coins and smoke use per-item durations/staggers. Parallax is scroll-linked.
- Ticker/follow marquee transforms are scrubbed against scroll.
- Wish text words fade in with scroll. Desktop uses a pinned scene; mobile is unpinned. Supporting numerals/decorations parallax.
- Heading and section reveals use ScrollTrigger `once: true`, generally with `power3.out` and staggered elements.
- Platform rows use desktop entrance animation or mobile reading-line selection.
- Game grids deal in from y/scale/opacity with stagger; “why play” cards stack on mobile and deal in on desktop; posters use clip-path reveal and art parallax.
- How-to line and step sequences, doors, leaderboard rows, trust cards, FAQs, and social icons have dedicated reveal sequences.

The full selector/timing definitions are in [`motion.js`](../../src/components/landing-page/lib/motion.js); preserve its selector contracts when changing markup.

## Landing carousel and UI interactions

[`Hero.jsx`](../../src/components/landing-page/sections/Hero.jsx) uses React state for the current slide, mouse hover, page/hero visibility, and whether a slide has changed. Pointer swipes change slides when horizontal travel exceeds 50px and is at least 1.4× vertical travel. IntersectionObserver and `visibilitychange` pause the hero when away/hidden. Slide controls expose previous/next and tab-style dots; the active progress animation advances on animation end.

The welcome-bonus panel is controlled by a checkbox/label pair. Login and register CTAs use `#login` and `#signup`, which are consumed by the global `AuthModal`.

## Card tilt

[`initCardTilt()`](../../src/components/landing-page/lib/cardTilt.js) delegates pointer listeners to the document and targets `.gc-t`. It is disabled under reduced motion. Pointer position is normalized within the card and writes:

- `--rx`: vertical tilt up to ±11 degrees (`(0.5-y)*22`);
- `--ry`: horizontal tilt up to ±13 degrees (`(x-0.5)*26`);
- `--gx`, `--gy`: glare position as percentages.

Pointer exit, touch release/cancel, or scroll removes `.tilt`; returned cleanup unregisters all listeners.

## Lobby effects

- [`useHeroSlider(count, interval = 5200)`](../../src/components/lobby-page/hooks/useHeroSlider.js) snap-scrolls slides and syncs current slide after an 80ms scroll debounce. Autoplay pauses on pointer/touch hold and hidden tabs; touch resumes after 2500ms. Reduced motion disables interval autoplay and changes scroll behavior to `auto`.
- [`useAutoRoll(ref, { enabled = true, interval = 2400, gap = 8 })`](../../src/components/arcade/hooks/useAutoRoll.js) advances a visible horizontal track one card plus gap. It pauses for hover, touch (resumes 1800ms after release), off-screen state, hidden tab, or reduced motion; it wraps to the start.
- [`scrollFx(main)`](../../src/components/lobby-page/effects/scrollFx.js) animates decorative coins/gems in a canvas. It caps device pixel ratio at 2; canvas height is `min(innerHeight,1100)`; particle count is 28 when width >999px and 14 otherwise. Scroll velocity affects particle drift. It returns cleanup and skips under reduced motion.
- [`useReveal`](../../src/components/lobby-page/hooks/useReveal.js) observes sections at threshold 0.15 and adds `.in`; it has a 1500ms fallback check and avoids reveal hiding for reduced motion/missing observer.

## Arcade effects

- `arcade-motion.css` enters `.ar-rise` children over 0.5s, with 50ms increments through the sixth child and 300ms for later children. Filtered `.ar-grid` items enter over 0.45s with 50ms increments across a 12-item group.
- Hero cards orbit in a tilted 3D ring: 32s linear rotation and 32s counter-rotation; hover pauses both. CSS radii/card widths are 118px/74px base, 230px/128px at 768px, and 280px/146px at 1024px. `prefers-reduced-motion` stops orbit animation.
- Big-wins ticker uses a seamless duplicated track, translating `-50%` over 40s; hover pauses it; reduced motion disables it.
- [`useStoryProgress(count)`](../../src/components/arcade/hooks/useStoryProgress.js) advances from CSS `animationend`; pauses on hover, touch, hidden tab, or when less than 35% visible. Touch resumes after 1800ms.
- [`useCountUp(to,{decimals=0,ms=1600})`](../../src/components/arcade/hooks/useCountUp.js) uses IntersectionObserver threshold 0.6 and quartic ease-out; reduced motion, missing observer, or non-visible setup leaves final value readable.

## About page motion

[`about-page/lib/motion.js`](../../src/components/about-page/lib/motion.js):

- `useCountUp(to,{decimals=0,ms=1600})`: count-up on first visibility at threshold 0.6.
- `useScrollSpy(ids)`: chooses visible chapter using root margin `-30% 0px -60% 0px`.
- `useParallax()`: fine-pointer-only, writes normalized `--px`/`--py` values on pointer move.
- `useScrollProgress()`: writes a 0–1 `--p` progress value on passive scroll/resize with rAF.
- `useSpotlight()`: fine-pointer delegated movement writes `--mx`/`--my` for `.ab-glow`.

All check reduced motion where applicable and remove observers/listeners/animation frames during cleanup.

## Mascot, sound, and other motion

The landing mascot is a custom canvas/DOM engine in `landing-page/mascot/engine/` with GSAP for speech-bubble float. It loads lazily after first paint/idle, uses one rAF loop, limits drawing to 30fps, measures the page only when planning movement, and stops/pauses for dialogs, hidden tabs, or reduced motion. It can glide, dash, swoop, perch, react, fire decorative coin effects, and speak section tour lines. Coins/effects are decorative only. Full behavior is in [`mascot/README.md`](../../src/components/landing-page/mascot/README.md).

`PageSound` uses Web Audio generated by `page-audio.js` (no audio files); sound is enabled by default but playback waits for user input, and the preference key is `ds_sound_off`.

Other page-level motion uses CSS transitions/keyframes and `IntersectionObserver`; page CSS includes reduced-motion overrides.

## Runtime observation

During local mobile inspection, the development console emitted GSAP warnings for targets/selectors including `.roll`, `.wheelx .whl`, and `.wp4`. Some of those selectors also appear in CSS/source, so confirm DOM timing and selector presence before treating this as a proven persistent defect. No motion code was changed.
