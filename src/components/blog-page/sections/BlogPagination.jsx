import ArcadeIcon from '@/components/arcade/components/ArcadeIcon.jsx';
import { pageList } from '@/components/blog-page/lib/blog.js';

/* Prev / numbered pages (with ellipses) / Next. Only rendered when there is more than one page. */
export default function BlogPagination({ page, total, onPage }) {
  if (total <= 1) return null;
  return (
    <nav className="bl-pg" aria-label="Blog pages">
      <button type="button" className="bl-pg-s" onClick={() => onPage(page - 1)} disabled={page <= 1} aria-label="Previous page">
        <ArcadeIcon name="chevL" /><span>Prev</span>
      </button>
      <ol className="bl-pg-n">
        {pageList(page, total).map((n) => (typeof n === 'number' ? (
          <li key={n}>
            <button type="button" className="bl-pg-b" onClick={() => onPage(n)} aria-current={n === page ? 'page' : undefined} aria-label={`Page ${n}`}>{n}</button>
          </li>
        ) : <li key={n} className="bl-pg-gap" aria-hidden="true">…</li>))}
      </ol>
      <button type="button" className="bl-pg-s" onClick={() => onPage(page + 1)} disabled={page >= total} aria-label="Next page">
        <span>Next</span><ArcadeIcon name="chevR" />
      </button>
    </nav>
  );
}
