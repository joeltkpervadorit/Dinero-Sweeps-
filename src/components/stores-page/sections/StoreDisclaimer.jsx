/* Store disclaimer — wording copied verbatim from the live /stores page (components/pages/StoresPage.jsx,
   content document "PAGE 10: STORES → Disclaimer").
   LEGAL-VERIFY: the copy names the legacy brand "Orionstarsweeps". It is kept unchanged on purpose; legal must confirm
   the Dinero Sweeps wording (and where "Sweepstakes Rules" / "Terms of Service" should link) before launch. */
export default function StoreDisclaimer() {
  return (
    <aside className="st-legal" aria-label="Sweepstakes disclaimer">
      <img src="/assets/badge-shield.webp" alt="" width="40" height="40" />
      <p>
        At Orionstarsweeps it is ALWAYS FREE to enter or win our Sweepstakes games. No Purchase
        Necessary. Void where prohibited by law. Find out more in our Sweepstakes Rules. Terms of
        Service apply.
      </p>
    </aside>
  );
}
