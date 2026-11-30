/* "No Purchase Necessary" notice (content document, start page section 10). */
export default function NoPurchase() {
  return (
    <aside className="ar-np" aria-label="No purchase necessary">
      <img src="/assets/badge-18plus.webp" alt="" width="44" height="44" />
      <div>
        <h2>No Purchase Necessary to Play or Win!</h2>
        <p>Void where prohibited. Must be 18+ and physically located in an eligible region. See Terms &amp; Conditions for details.</p>
      </div>
    </aside>
  );
}
