'use client';

import '@/components/stores-page/styles/stores.css';
import { useEffect, useMemo, useState } from 'react';
import PageShell, { scrollToId, useReveal } from '@/components/site/PageShell.jsx';
import NoPurchase from '@/components/site/NoPurchase.jsx';
import StoresHero from '@/components/stores-page/sections/StoresHero.jsx';
import PackageSection from '@/components/stores-page/sections/PackageSection.jsx';
import StoreDisclaimer from '@/components/stores-page/sections/StoreDisclaimer.jsx';
import { fetchStorePackages, groupPackages } from '@/components/stores-page/lib/packages.js';

const EMPTY = { special: [], standard: [], mega: [] };

/* /stores — guest view of the coin store. Packages come from the package API and are grouped like the live store:
   Special Offers (welcome packages), Standard Packages and Mega Packages. Buying needs an account, so every action
   leads to sign-up (returning to /stores); there is no payment flow on this page. */
export default function StoresShell() {
  const [status, setStatus] = useState('loading');
  const [groups, setGroups] = useState(EMPTY);
  const [welcomeExpiresAt, setWelcomeExpiresAt] = useState(null);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    const ctrl = new AbortController();
    setStatus('loading');
    fetchStorePackages({ signal: ctrl.signal })
      .then(({ rows, welcomeExpiresAt: exp }) => {
        setGroups(groupPackages(rows));
        setWelcomeExpiresAt(exp);
        setStatus('ready');
      })
      .catch((err) => {
        if (err?.name === 'AbortError') return;
        setGroups(EMPTY);
        setStatus('error');
      });
    return () => ctrl.abort();
  }, [attempt]);

  useReveal(status);

  // Deep links such as /stores#special-offers (landing "Claim Now") land on the section once packages are in.
  useEffect(() => {
    if (status !== 'ready') return undefined;
    const id = window.location.hash.slice(1);
    if (!id || !document.getElementById(id)) return undefined;
    const t = window.setTimeout(() => scrollToId(id), 120);
    return () => window.clearTimeout(t);
  }, [status]);

  const loading = status === 'loading';
  const showSpecial = loading || groups.special.length > 0;
  const showMega = loading || groups.mega.length > 0;

  const jumps = useMemo(() => {
    if (status !== 'ready') return [];
    return [
      groups.special.length && { id: 'special-offers', label: 'Special Offers' },
      groups.standard.length && { id: 'standard-packages', label: 'Standard' },
      groups.mega.length && { id: 'mega-packages', label: 'Mega' },
    ].filter(Boolean);
  }, [status, groups]);

  return (
    <PageShell current="/stores" className="st">
      <div className="ar-wrap">
        <StoresHero sections={jumps} onJump={scrollToId} />
      </div>

      <div className="ar-wrap ar-body st-body">
        {loading ? <p className="st-loading" role="status"><span className="st-spin" aria-hidden="true" />Loading packages…</p> : null}

        {status === 'error' ? (
          <div className="st-state st-err" role="alert">
            <img src="/assets/prop-magic-lamp.webp" alt="" width="96" height="96" />
            <p className="st-state-t">Could not load packages</p>
            <p className="st-state-s">Please check your connection and try again.</p>
            <button type="button" className="btn sm" onClick={() => setAttempt((n) => n + 1)}>Retry loading packages</button>
          </div>
        ) : (
          <>
            {showSpecial ? (
              <PackageSection
                id="special-offers"
                variant="special"
                title="Special Offers"
                subtitle="New players can claim one welcome package — choose the offer that fits you best."
                icon="/assets/prop-gift-box.webp"
                items={groups.special}
                loading={loading}
                skeletons={3}
                welcomeExpiresAt={welcomeExpiresAt}
              />
            ) : null}
            <PackageSection
              id="standard-packages"
              variant="standard"
              title="Standard Packages"
              icon="/assets/store/coin-gc.webp"
              items={groups.standard}
              loading={loading}
              skeletons={4}
              empty="No standard packages available."
            />
            {showMega ? (
              <PackageSection
                id="mega-packages"
                variant="mega"
                title="Mega Packages"
                icon="/assets/ui-crown.webp"
                items={groups.mega}
                loading={loading}
                skeletons={3}
              />
            ) : null}
          </>
        )}

        <div className="st-foot ar-rv">
          <StoreDisclaimer />
          <NoPurchase />
        </div>
      </div>
    </PageShell>
  );
}
