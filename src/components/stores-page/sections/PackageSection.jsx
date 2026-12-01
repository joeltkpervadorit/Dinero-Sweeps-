import PackageCard, { PackageCardSkeleton } from '@/components/stores-page/components/PackageCard.jsx';

/* One store section: heading (+ optional subtitle and count), skeletons while loading, the package grid, or an
   empty state when the API returned nothing for this group. */
export default function PackageSection({ id, title, subtitle, icon, variant, items, loading, skeletons = 3, empty, welcomeExpiresAt }) {
  const headId = `${id}-h`;
  return (
    <section className={`st-sec st-sec-${variant}`} id={id} aria-labelledby={headId} aria-busy={loading}>
      <header className="st-sh">
        <span className="st-sh-i" aria-hidden="true"><img src={icon} alt="" width="28" height="28" /></span>
        <div className="st-sh-c">
          <h2 className="st-sh-t" id={headId}>
            {title}
            {!loading && items.length ? <small>{items.length} {items.length === 1 ? 'package' : 'packages'}</small> : null}
          </h2>
          {subtitle ? <p className="st-sh-s">{subtitle}</p> : null}
        </div>
      </header>

      {loading ? (
        <div className={`st-grid st-grid-${variant}`}>
          {Array.from({ length: skeletons }, (_, i) => <PackageCardSkeleton key={i} variant={variant} />)}
        </div>
      ) : items.length ? (
        <div className={`st-grid st-grid-${variant}`}>
          {items.map((pkg, i) => (
            <PackageCard key={`${variant}-${pkg.id}`} pkg={pkg} variant={variant} index={i} welcomeExpiresAt={welcomeExpiresAt} />
          ))}
        </div>
      ) : (
        <div className="st-state" role="status">
          <img src="/assets/prop-treasure-chest.webp" alt="" width="96" height="96" />
          <p className="st-state-t">{empty}</p>
        </div>
      )}
    </section>
  );
}
