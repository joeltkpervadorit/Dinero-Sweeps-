# Assets and Resources

## Public asset inventory

The public image inventory contains **190 files**: 158 WebP, 20 PNG, 10 JPG, and 2 SVG files. These are grouped by their repository paths below; paths are case-sensitive on typical production hosts.

### `public/assets/`

General landing, shared-site, and feature imagery:

`auth-banner.webp`, `badge-18plus.webp`, `badge-gc.webp`, `badge-secure-chip.webp`, `badge-shield.webp`, `badge-verified.webp`, `blue-dragon-777.webp`, `cash-machine-slot.webp`, `cta-daily-rewards.webp`, `cta-tournament.webp`, `cta-welcome.webp`, `daily-bonus.webp`, `dice-deluxe.webp`, `dragon-tiger.webp`, `fish-hunter.webp`, `footer-bg-desktop.jpg`, `footer-bg-mobile.jpg`, `footer-bg-tablet.jpg`, `golden-queen.webp`, `hero-desktop-art.jpg`, `hero-genie-1122.webp`, `hero-genie-760.webp`, `hero-mobile-art.jpg`, `how-to-play-step-01.webp`, `how-to-play-step-02.webp`, `how-to-play-step-03.webp`, `icon-fast-redemptions.webp`, `icon-free-to-play.webp`, `icon-privacy-security.webp`, `icon-refer-earn.webp`, `icon-spin-wheel-pointer.webp`, `icon-spin-wheel-wheel.webp`, `icon-support-247.webp`, `icon-trusted.webp`, `icon-vip-perks.webp`, `icon-weekly-releases.webp`, `logo-mark.svg`, `logo-neon.png`, `lucky-fortune.webp`, `olympus-strike.webp`, `pay-apple-pay.webp`, `pay-bank.webp`, `pay-bitcoin.webp`, `pay-google-pay.webp`, `pay-mastercard.webp`, `pay-visa.webp`, `pirate-treasure.webp`, `promo-chest-rewards.webp`, `promo-rewards.webp`, `promo-tournament-podium.webp`, `promo-tournament.webp`, `prop-crown-coin.webp`, `prop-gift-box.webp`, `prop-magic-lamp.webp`, `prop-pink-gem.webp`, `prop-treasure-chest.webp`, `prop-trophy.webp`, `roulette-royale.webp`, `scroll-gem.webp`, `social-facebook.webp`, `social-instagram.webp`, `social-tiktok.webp`, `social-x.webp`, `sweet-bonanza.webp`, `ui-chat-white.webp`, `ui-crown.webp`, `ui-diamond.webp`, `ui-flame.webp`, `ui-headset-white.webp`, `ui-mail-white.webp`, `ui-shield-white.webp`, `ui-star.webp`, `wild-west-slots.webp`.

- `public/assets/characters/`: `how-step-add-credits.webp`, `how-step-play-now.webp`, `how-step-register.webp`, `join-bonus.webp`.
- `public/assets/mascot/`: `cloud.webp`, `dino.webp`, `face.webp`, `genie-add-credits.webp`, `genie-head.webp`, `genie-join-bonus.webp`, `genie-play-now.webp`, `genie-register.webp`.
- `public/assets/platforms/`: `cashmachine777.webp`, `egame99.webp`, `firekirin.webp`, `gameroom.webp`, `gamevault.webp`, `goldendragon.webp`, `hero-banner.webp`, `hero-genie-treasure-1074.webp`, `hero-genie-treasure-720.webp`, `juwa.webp`, `juwa2.0.webp`, `milkyway.webp`, `orionstars.webp`, `pandamaster.webp`, `ultrapanda.webp`, `vblink.webp`, `vegasx.webp`.
- `public/assets/platforms/exclusive/`: `blue-dragon.webp`, `cashmachine.webp`, `dragon-fury.jpg`, `firekirin.webp`, `gamevault.webp`, `golden-dragon.webp`, `juwa-2.webp`, `juwa.webp`, `mafia.webp`, `milkyway.webp`, `mr-all-in-one.webp`, `orion-stars.webp`, `ultra-thunder.jpg`, `vegas-roll.webp`, `vegas-sweep.webp`, `vegas-x.webp`.
- `public/assets/store/`: `coin-gc.webp`, `coin-sc.webp`.

### `public/lobby/`

- `public/lobby/brand/`: `logo-mark.svg`, `logo-neon.png`, `logo-neon.webp`.
- `public/lobby/featured/`: `pig.webp`, `spooky-cat.webp`, `tiger.webp`.
- `public/lobby/footer/`: `badge-18plus.webp`, `badge-gc.webp`, `badge-secure-chip.webp`, `badge-shield.webp`, `badge-verified.webp`, `bg-desktop.jpg`, `bg-mobile.jpg`, `bg-tablet.jpg`, `pay-apple-pay.webp`, `pay-bank.webp`, `pay-bitcoin.webp`, `pay-google-pay.webp`, `pay-mastercard.webp`, `pay-visa.webp`, `social-facebook.webp`, `social-instagram.webp`, `social-tiktok.webp`, `social-x.webp`, `ui-chat-white.webp`, `ui-headset-white.webp`, `ui-mail-white.webp`, `ui-shield-white.webp`.
- `public/lobby/hero/`: `happy-hour.webp`, `spin-wheel.webp`, `tournament.webp`, `treasure-awaits.webp`.
- `public/lobby/promos/`: `daily-treasure.webp`, `refer-friend.webp`, `vip-club.webp`.
- `public/lobby/spotlight/`: `volcano.webp`, `zeus.webp`.
- `public/lobby/sprites/`: `cards.webp`, `icons.webp`, `top10.webp`.
- `public/lobby/ui/`: `bottom-nav.webp`, `lamp.webp`.
- `public/lobby/ui/nav/`: `arcade-g.webp`, `arcade-p.webp`, `casino-g.webp`, `casino-p.webp`, `menu-g.webp`, `menu-p.webp`, `redeem-g.webp`, `redeem-p.webp`, `store-g.webp`, `store-p.webp`.

### `public/images/arcade/`

`blue-dragon-777.png`, `cash-machine-slot.png`, `coin-gc.png`, `coin-sc.png`, `dice-deluxe.png`, `dragon-tiger.png`, `fish-hunter.png`, `genie-celebrate.png`, `genie-point.png`, `genie-think.png`, `genie-welcome.png`, `golden-queen.png`, `lucky-fortune.png`, `olympus-strike.png`, `pirate-treasure.png`, `roulette-royale.png`, `sweet-bonanza.png`, `wild-west-slots.png`.

Use the source references in `src/components/**` to determine each asset's role and rendering behavior. Similar or duplicate-looking assets exist across `assets/` and `lobby/`; do not replace one path with another based on filename alone.

## Fonts

The app loads these Google Fonts in [`src/app/layout.js`](../../src/app/layout.js) through a stylesheet link and preconnect:

- Bricolage Grotesque: variable optical size, width, and weight.
- Figtree: weights 400–800.
- Instrument Serif: regular and italic.
- Montserrat: weights 600, 700, 800, 900.
- Russo One.

These are not bundled as local font files in the public asset inventory. Existing CSS declares page-family fallback stacks; see [Design System](DESIGN_SYSTEM.md#typography).

## Icons

No icon package is declared in `package.json`. Icons are implemented as inline SVG paths or symbols. The landing symbol sprite is [`IconSprite.jsx`](../../src/components/landing-page/components/IconSprite.jsx); page families also contain local SVG components, for example [`ArcadeIcon.jsx`](../../src/components/arcade/components/ArcadeIcon.jsx), [`Icon.jsx`](../../src/components/account-page/Icon.jsx), and `redeem-page/components/RedeemIcon.jsx`.

## Audio and other generated media

`landing-page/PageSound/page-audio.js` synthesizes page sounds with the Web Audio API; it does not fetch audio files. The mascot renders motion/effects through its canvas/DOM engine. Decorative lobby canvas effects are generated by `lobby-page/effects/scrollFx.js`.

## Asset handling notes

- Assets are referenced from public-root URLs (for example `/assets/...`, `/lobby/...`, `/images/arcade/...`).
- Some source uses raw `<img>` elements with `loading="lazy"` and `decoding="async"`; not every image uses Next `<Image>`.
- Do not infer alt text, image dimensions, licensing, or responsive crop rules from filenames. Verify the consuming component/CSS and the actual image before changing an asset.
- No screenshot files are part of this package, per request.
