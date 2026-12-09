# Responsive Design

## Viewport and container model

The root viewport is `width=device-width`, `initialScale: 1`, `viewportFit: cover`. Most major page layouts are container-query based: `.ds` declares `container: page / inline-size`. The landing experience uses mobile-first CSS with `page >=600px` and `page >=1000px` as common tablet/desktop transitions, plus an explicit mobile layer at `page <=999px`.

The values below are actual source breakpoints. A project-wide “tablet” width is not declared; features combine these thresholds and media queries.

## Breakpoint inventory

| Area | Source | Exact responsive conditions |
| --- | --- | --- |
| Landing design | [`landing-page.css`](../../src/components/landing-page/styles/landing-page.css), [`landing-page-mobile.css`](../../src/components/landing-page/styles/landing-page-mobile.css) | Named container: 600px, 1000px; mobile overrides through 999px. Other sections use 640, 700, 900px. |
| Inner-page shell/arcade | [`arcade.css`](../../src/components/arcade/styles/arcade.css) | Container <=599px, >=600px, >=1000px; `--hdh` 58→72px, `--arc` 12→16px. |
| Arcade orbit artwork | [`arcade-motion.css`](../../src/components/arcade/styles/arcade-motion.css) | Viewport >=768px and >=1024px. |
| Lobby | [`lobby-page/styles/base.css`](../../src/components/lobby-page/styles/base.css), [`home.css`](../../src/components/lobby-page/styles/home.css), [`footer.css`](../../src/components/lobby-page/styles/footer.css) | Named container >=640px, >=700px, >=1000px; viewport max-width 379px/420px, min-width 560px/760px; footer <=639px. |
| About | [`about.css`](../../src/components/about-page/styles/about.css) | Named container >=600px and >=1000px. |
| Blog | [`blog.css`](../../src/components/blog-page/styles/blog.css) | Named container >=400px, >=600px, >=1000px; hover-capable media and reduced-motion override. |
| Account | [`account.css`](../../src/components/account-page/styles/account.css) | Viewport >=640px, >=760px, >=900px; max-width 420px; motion override. Sidebar is rendered at 900px and above. |
| Platforms | [`platforms.css`](../../src/components/platforms-page/styles/platforms.css), [`platforms-list.css`](../../src/components/platforms-page/styles/platforms-list.css) | Includes mobile-first grid and feature styles; inspect these files for exact page-specific rules. |
| Redeem | [`redeem.css`](../../src/components/redeem-page/styles/redeem.css) | Named container >=400px, >=600px, >=1000px. |
| Referral | [`referral.css`](../../src/components/referral-page/styles/referral.css) | Viewport max-width 420px and min-width 760px. |
| Rips | [`rips.css`](../../src/components/rips-page/rips.css) | Named container >=600px. |
| Stores | [`stores.css`](../../src/components/stores-page/styles/stores.css) | Named container >=400px, >=600px, >=1000px; hover and reduced-motion media. |
| VIP | [`vip.css`](../../src/components/vip-page/styles/vip.css) | Viewport >=760px (3-column tiers/earn cards) and >=1080px (6-column tiers). |
| Shared navigation | [`site-nav-header.css`](../../src/components/site/site-nav-header.css), [`main-tabs.css`](../../src/components/site/main-tabs.css), [`notifications.css`](../../src/components/site/notifications.css) | Header hides SC balance at <=380px; main-tabs changes at <=350px and >=1000px; notification menu switches at <=560px. |

## Shared inner-page layout metrics

From `arcade.css`:

| Element/property | Under 1000px container | At/above 1000px |
| --- | ---: | ---: |
| Header offset `--hdh` | 58px | 72px |
| Radius token `--arc` | 12px | 16px |
| Main top padding | 14px | 24px |
| Wrapper width cap | 1240px | 1240px |
| Wrapper inline padding | 16px | 16px |
| Body section gap | 40px (48px at >=600px) | 64px |
| Body top/bottom padding | 26px / 40px | 36px / 56px |

## Feature layouts

- **Account:** one-column panel composition at narrow widths; desktop grid uses a 250px sidebar plus `1fr` panel at the 900px breakpoint. Mobile tab selection is a dropdown; tab selection scrolls the panel into view when viewport width is below 900px.
- **Redeem:** phone order is balance → main form → info. At the wide container breakpoint, `minmax(0,380px) minmax(0,1fr)` columns use areas `"bal main"` and `"info main"` with `20px 28px` gaps.
- **Referral:** hero stacks on narrow widths and becomes a two-column `1.05fr 1fr` grid at >=760px; <=420px has compact overrides.
- **VIP:** tier cards start at two columns, change to three at 760px and six at 1080px. XP earning cards become three columns at 760px.
- **Platforms:** current `.pl-list` has two columns with 10px gap and 12px horizontal padding; card sizing is defined in `platforms-list.css`.
- **Arcade hero:** orbit stage is 290px high at mobile and 450px at the `md` utility breakpoint; game orbit values use 768/1024px viewport media rules.
- **Lobby footer:** at 640px it changes to two columns; at 1000px it becomes a four-column layout and switches to desktop background art.

## Device-specific interaction

- Horizontal game rails support touch/swipe; their arrows use smooth scrolling unless reduced motion is enabled.
- The member bottom navigation is touch-oriented and remains over the page content.
- Hover effects are gated with hover-capability media in feature CSS; touch users should retain equivalent actions through click/tap.
- Reduced-motion styles disable or simplify animation across landing, arcade, account, blog, about, referral, stores, VIP, and Rips.
- Footer and mascot controls account for safe-area spacing using `env(safe-area-inset-bottom)`.

## Measurement limits

Screenshots were skipped at the user's request. Exact breakpoints and values above come from source declarations; no pixel measurements from screenshots are included. For unlisted element-level spacing, font size, and shadow rules, the linked CSS file is the authoritative reference. No distinct design-token configuration for a separate tablet device class exists.
