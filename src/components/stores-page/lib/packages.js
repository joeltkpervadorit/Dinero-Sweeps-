/* Store packages for /stores — same endpoint, response shape and grouping rules as the live Dinero Sweeps frontend
   (user/frontend src/lib/api/packages.js, hooks/useStorePackages.js, components/Stores/PackageCard.jsx,
   lib/firstWelcomeOffer/helpers.js). GET /api/v1/package → data.packages.rows[] (+ welcomeOfferWindow for signed-in users).
   Prices, coin amounts and badges come only from the API; nothing here invents package data. */

const API_BASE = process.env.NEXT_PUBLIC_API_URL || process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:8080';

export const MEGA_GC_THRESHOLD = 100000;
const WELCOME_CLAIMED_KEY = 'firstWelcomeOfferClaimed';
const WELCOME_TIERS = ['Starter', 'Popular', 'Value']; // live store's welcome-offer tier labels, by price order

export async function fetchStorePackages({ signal } = {}) {
  const url = new URL('/api/v1/package', API_BASE);
  url.searchParams.set('limit', '50');
  url.searchParams.set('pageNo', '1');
  const res = await fetch(url.toString(), {
    method: 'GET',
    headers: { 'Content-Type': 'application/json' },
    credentials: 'include',
    cache: 'no-store',
    signal,
  });
  const json = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(json?.errors?.[0]?.message || json?.message || 'Failed to load packages');
  const payload = json?.data ?? json;
  const rows = payload?.packages?.rows ?? payload?.packages ?? [];
  return {
    rows: Array.isArray(rows) ? rows : [],
    welcomeExpiresAt: resolveWelcomeExpiry(payload?.welcomeOfferWindow),
  };
}

function resolveWelcomeExpiry(win) {
  if (!win) return null;
  if (win.expiresAt) return win.expiresAt;
  const ms = Number(win.timeRemainingMs) || 0;
  return ms > 0 ? new Date(Date.now() + ms).toISOString() : null;
}

export function isWelcomeOffer(pkg) {
  if (!pkg) return false;
  const custom = pkg.customizationSettings || {};
  return custom.feature === 'first_welcome_offer'
    || custom.badgeType === 'first_welcome_offer'
    || String(pkg.label || '').toUpperCase().startsWith('1ST WELCOME');
}

export function hasClaimedWelcomeLocally() {
  try { return window.localStorage.getItem(WELCOME_CLAIMED_KEY) === '1'; } catch { return false; }
}

const num = (v) => { const n = Number(v); return Number.isFinite(n) ? n : 0; };
const price = (p) => num(p?.finalAmount ?? p?.amount);

function custom(p) {
  const c = p?.customizationSettings;
  if (c && typeof c === 'object') return c;
  try { return c ? JSON.parse(c) : {}; } catch { return {}; }
}

/* API row → the fields the card needs. */
function normalize(p) {
  const c = custom(p);
  const finalAmount = price(p);
  const baseAmount = num(p?.baseAmount ?? p?.amount);
  const discount = num(p?.discountApplied ?? p?.discountAmount);
  const discountActive = Boolean(p?.isDiscountActive) && discount > 0;
  const badgeLabel = p?.label ?? p?.badgeLabel ?? c.badgeLabel ?? '';
  const badgeType = String(p?.badgeType ?? c.badgeType ?? '').toLowerCase();
  return {
    id: p.id ?? p.packageId,
    gc: num(p?.gcCoin),
    sc: num(p?.scCoin),
    gcUnit: p?.gcUnit ?? c.gcUnit ?? 'GC',
    scUnit: p?.freeBonusUnit ?? c.freeBonusUnit ?? 'SC',
    price: finalAmount,
    basePrice: discountActive && baseAmount > finalAmount ? baseAmount : null,
    discountPct: discountActive && baseAmount > 0 ? Math.round((discount / baseAmount) * 100) : 0,
    label: String(badgeLabel || '').trim(),
    badgeType,
    image: p?.imageUrl || '',
    welcome: isWelcomeOffer(p),
    eligible: p?.isEligible !== false,
    limitReached: p?.eligibilityReason === 'max_purchase_limit_reached',
  };
}

function isMostPopular(pkg) {
  return pkg.badgeType === 'most_popular' || pkg.label.toUpperCase().includes('POPULAR');
}

/* Special (welcome offers), Standard (< 100K GC) and Mega (≥ 100K GC), each cheapest first.
   Best Value = the largest GC amount among Standard packages (live store rule). */
export function groupPackages(rows) {
  const claimed = hasClaimedWelcomeLocally();
  const list = rows
    .filter((p) => p && (p.id != null || p.packageId != null))
    .filter((p) => !(isWelcomeOffer(p) && (claimed || p.isEligible === false)))
    .sort((a, b) => price(a) - price(b))
    .map(normalize);

  const special = list.filter((p) => p.welcome).map((p, i) => ({
    ...p,
    tier: Math.min(i, WELCOME_TIERS.length - 1),
    tierLabel: WELCOME_TIERS[Math.min(i, WELCOME_TIERS.length - 1)],
    popular: i === 1,
  }));
  const standardRaw = list.filter((p) => !p.welcome && p.gc < MEGA_GC_THRESHOLD);
  const maxGc = standardRaw.reduce((m, p) => Math.max(m, p.gc), 0);
  const standard = standardRaw.map((p) => ({ ...p, bestValue: maxGc > 0 && p.gc === maxGc, popular: isMostPopular(p) }));
  const mega = list.filter((p) => !p.welcome && p.gc >= MEGA_GC_THRESHOLD).map((p) => ({
    ...p,
    popular: isMostPopular(p),
    ultimate: p.badgeType === 'ultimate' || p.label.toUpperCase() === 'ULTIMATE' || p.gc >= 500000,
  }));
  return { special, standard, mega };
}

/* 25000 → "25,000"; 250000 → "250K" (live store formats mega amounts in thousands). */
export function formatCoins(n, compact = false) {
  const v = num(n);
  if (compact && v >= 100000) return `${Math.round(v / 1000).toLocaleString('en-US')}K`;
  return v.toLocaleString('en-US', { maximumFractionDigits: 2 });
}

export const formatPrice = (v) => `$${num(v).toFixed(2)}`;
