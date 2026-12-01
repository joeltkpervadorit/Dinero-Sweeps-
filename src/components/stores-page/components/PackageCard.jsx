'use client';

import { useEffect, useState } from 'react';
import ArcadeIcon from '@/components/arcade/components/ArcadeIcon.jsx';
import { authRoutes } from '@/components/site/platforms.js';
import { formatCoins, formatPrice } from '@/components/stores-page/lib/packages.js';

const SIGNUP = authRoutes('/stores').signup; // live store: guests are sent to sign-up and returned to /stores

/* One badge per card, in the live store's priority order; the discount pill sits beside it. */
function resolveBadge(pkg, variant) {
  if (pkg.limitReached) return { cls: 'lim', text: 'Limit reached' };
  if (variant === 'special') return { cls: pkg.popular ? 'pop' : `t${pkg.tier}`, text: pkg.popular ? 'Most Popular' : pkg.tierLabel, icon: pkg.popular ? '/assets/ui-flame.webp' : '/assets/ui-star.webp' };
  if (pkg.popular) return { cls: 'pop', text: 'Most Popular', icon: '/assets/ui-flame.webp' };
  if (variant === 'mega') return { cls: pkg.ultimate ? 'ult' : 'mega', text: pkg.label || (pkg.ultimate ? 'Ultimate' : 'Mega'), icon: '/assets/ui-crown.webp' };
  if (pkg.bestValue) return { cls: 'best', text: 'Best Value', icon: '/assets/ui-diamond.webp' };
  if (pkg.label) return { cls: 'lbl', text: pkg.label };
  return null;
}

function Countdown({ expiresAt }) {
  const [left, setLeft] = useState(null);
  useEffect(() => {
    const end = new Date(expiresAt).getTime();
    if (Number.isNaN(end)) return undefined;
    const tick = () => setLeft(Math.max(0, end - Date.now()));
    tick();
    const t = window.setInterval(tick, 1000);
    return () => window.clearInterval(t);
  }, [expiresAt]);
  if (left == null || left <= 0) return null;
  const s = Math.floor(left / 1000);
  const pad = (n) => String(n).padStart(2, '0');
  return (
    <p className="st-timer" role="timer">
      <i aria-hidden="true" />Ends in <b>{pad(Math.floor(s / 3600))}:{pad(Math.floor((s % 3600) / 60))}:{pad(s % 60)}</b>
    </p>
  );
}

/* Package card: badge, coin art, Gold Coins amount, free Sweepstakes Coins, price (with the pre-discount price struck
   through) and a full-width action. Variants: special (welcome offers), standard, mega. */
export default function PackageCard({ pkg, variant = 'standard', index = 0, welcomeExpiresAt = null }) {
  const badge = resolveBadge(pkg, variant);
  const compact = variant === 'mega';
  const gcText = formatCoins(pkg.gc, compact);
  const scText = formatCoins(pkg.sc);
  const priceText = formatPrice(pkg.price);
  const summary = `${formatCoins(pkg.gc)} ${pkg.gcUnit}${pkg.sc ? ` plus ${scText} free ${pkg.scUnit}` : ''} for ${priceText}`;
  const cls = [
    'st-card',
    `st-${variant}`,
    pkg.bestValue ? 'is-best' : '',
    pkg.popular ? 'is-pop' : '',
    pkg.ultimate ? 'is-ult' : '',
    variant === 'special' ? `tier-${pkg.tier}` : '',
    pkg.limitReached || !pkg.eligible ? 'is-off' : '',
  ].filter(Boolean).join(' ');

  return (
    <article className={cls} style={{ '--d': `${Math.min(index, 8) * 70}ms` }} aria-label={summary}>
      <i className="st-edge" aria-hidden="true" />
      {badge || pkg.discountPct > 0 ? (
        <div className="st-top">
          {badge ? (
            <span className={`st-badge ${badge.cls}`}>
              {badge.icon ? <img src={badge.icon} alt="" width="16" height="16" /> : null}
              {badge.text}
            </span>
          ) : null}
          {pkg.discountPct > 0 ? <span className="st-off">-{pkg.discountPct}%</span> : null}
        </div>
      ) : null}

      <div className="st-coin" aria-hidden="true">
        <i className="st-coin-glow" />
        <img className="st-coin-img" src={pkg.image || '/assets/store/coin-gc.webp'} alt="" width="96" height="96" loading={index < 3 ? 'eager' : 'lazy'} />
        {variant === 'special' ? <span className="st-tier">{pkg.tier + 1}</span> : null}
      </div>

      <div className="st-amt">
        <p className="st-gc"><b>{gcText}</b> <span>{pkg.gcUnit}</span></p>
        {pkg.sc > 0 ? (
          <p className="st-sc">
            <img src="/assets/store/coin-sc.webp" alt="" width="18" height="18" />
            <span>+ {scText} Free {pkg.scUnit}</span>
          </p>
        ) : null}
        {variant === 'special' && welcomeExpiresAt ? <Countdown expiresAt={welcomeExpiresAt} /> : null}
      </div>

      <div className="st-buy">
        <p className="st-price">
          <b>{priceText}</b>
          {pkg.basePrice ? <s aria-label={`was ${formatPrice(pkg.basePrice)}`}>{formatPrice(pkg.basePrice)}</s> : null}
        </p>
        {pkg.limitReached || !pkg.eligible ? (
          <span className="btn st-btn is-dis" aria-disabled="true">Unavailable</span>
        ) : (
          <a className="btn st-btn" href={SIGNUP} aria-label={`${variant === 'special' ? 'Claim' : 'Buy'} ${summary} — sign up or log in to continue`}>
            {variant === 'special' ? 'Claim offer' : 'Buy now'} <ArcadeIcon name="arrow" />
          </a>
        )}
      </div>
    </article>
  );
}

export function PackageCardSkeleton({ variant = 'standard' }) {
  return (
    <div className={`st-card st-${variant} st-sk`} aria-hidden="true">
      <div className="st-top"><i className="st-sk-l s" /></div>
      <div className="st-coin"><i className="st-sk-c" /></div>
      <div className="st-amt"><i className="st-sk-l" /><i className="st-sk-l m" /></div>
      <div className="st-buy"><i className="st-sk-l p" /><i className="st-sk-b" /></div>
    </div>
  );
}
