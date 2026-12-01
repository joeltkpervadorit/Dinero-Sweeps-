/* Blog data for /blog — same endpoint and response shape as the live Dinero Sweeps frontend
   (user/frontend src/lib/api/blog.js + lib/blog/utils.js): GET /api/v1/get-blog-info → data.blogDetails[]. */

const API_BASE = process.env.NEXT_PUBLIC_API_URL || process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:8080';
const INVALID_SLUG = /^\$+$/;

export const ALL = 'All';

export async function fetchBlogList({ signal } = {}) {
  const res = await fetch(`${API_BASE}/api/v1/get-blog-info`, {
    method: 'GET',
    headers: { 'Content-Type': 'application/json' },
    credentials: 'include',
    cache: 'no-store',
    signal,
  });
  const json = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(json?.errors?.[0]?.message || 'Failed to load blog posts');
  const rows = json?.data?.blogDetails;
  return Array.isArray(rows) ? rows.map(normalizePost).filter(Boolean) : [];
}

/* Title / metaDescription are stored per language ({ EN: '…' }), sometimes as a JSON string. */
function pickText(value) {
  if (!value) return '';
  let v = value;
  if (typeof v === 'string') {
    if (!v.trim().startsWith('{')) return v.trim();
    try { v = JSON.parse(v); } catch { return v.trim(); }
  }
  if (typeof v !== 'object') return String(v);
  return String(v.EN || v.en || Object.values(v)[0] || '').trim();
}

function normalizePost(post) {
  if (!post?.slug || INVALID_SLUG.test(String(post.slug))) return null;
  const date = post.createdAt ? new Date(post.createdAt) : null;
  const valid = date && !Number.isNaN(date.getTime());
  return {
    id: post.blogPostId ?? post.slug,
    slug: String(post.slug),
    title: pickText(post.title) || 'Untitled',
    category: post.category?.trim() || '',
    image: post.titleImage || '',
    excerpt: pickText(post.metaDescription),
    iso: valid ? date.toISOString() : '',
    date: valid ? date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) : '',
  };
}

/* ['All', ...sorted categories] with post counts. */
export function buildCategories(posts) {
  const counts = new Map();
  posts.forEach((p) => { if (p.category) counts.set(p.category, (counts.get(p.category) || 0) + 1); });
  return [
    { name: ALL, count: posts.length },
    ...Array.from(counts.keys()).sort((a, b) => a.localeCompare(b)).map((name) => ({ name, count: counts.get(name) })),
  ];
}

export function filterPosts(posts, category) {
  return category && category !== ALL ? posts.filter((p) => p.category === category) : posts;
}

/* Page numbers with ellipses, e.g. [1, '…', 4, 5, 6, '…', 12]. */
export function pageList(current, total) {
  if (total <= 5) return Array.from({ length: total }, (_, i) => i + 1);
  const set = new Set([1, total, current, current - 1, current + 1].filter((n) => n >= 1 && n <= total));
  const nums = Array.from(set).sort((a, b) => a - b);
  const out = [];
  nums.forEach((n, i) => {
    if (i && n - nums[i - 1] > 1) out.push(`gap-${n}`);
    out.push(n);
  });
  return out;
}
