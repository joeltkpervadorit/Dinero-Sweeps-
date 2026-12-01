/* "No Purchase Necessary" notice (content document, start page section 10). Stacks and centres on phones. */
export default function NoPurchase() {
  return (
    <aside
      aria-label="No purchase necessary"
      className="mx-auto my-6 flex w-full max-w-[880px] flex-col items-center gap-3 rounded-[18px] bg-white/[.03] px-4 py-5 text-center ring-1 ring-inset ring-white/10 sm:flex-row sm:gap-4 sm:px-6 sm:text-left"
    >
      <img src="/assets/badge-18plus.webp" alt="" width="44" height="44" className="block h-11 w-11 max-w-full flex-none" />
      <div className="min-w-0">
        <h2 className="m-0 text-balance text-[17px] font-extrabold leading-[1.2] tracking-[-0.01em] text-white sm:text-lg">No Purchase Necessary to Play or Win!</h2>
        <p className="m-0 mt-1 text-[13px] leading-[1.5] text-[#c9bfe6]">Void where prohibited. Must be 18+ and physically located in an eligible region. See Terms &amp; Conditions for details.</p>
      </div>
    </aside>
  );
}
