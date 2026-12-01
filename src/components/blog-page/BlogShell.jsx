'use client';

import '@/components/blog-page/styles/blog.css';
import { useCallback, useEffect, useMemo, useState } from 'react';
import PageShell, { useReveal } from '@/components/site/PageShell.jsx';
import NoPurchase from '@/components/site/NoPurchase.jsx';
import SectionHead from '@/components/arcade/components/SectionHead.jsx';
import BlogHero from '@/components/blog-page/sections/BlogHero.jsx';
import BlogFilters from '@/components/blog-page/sections/BlogFilters.jsx';
import BlogPagination from '@/components/blog-page/sections/BlogPagination.jsx';
import BlogCard, { BlogCardSkeleton } from '@/components/blog-page/components/BlogCard.jsx';
import { ALL, buildCategories, fetchBlogList, filterPosts } from '@/components/blog-page/lib/blog.js';

const PAGE_SIZE = 10; // a lead story + a 3×3 grid on desktop

/* Category + page live in the query string so a filtered view can be shared or reloaded. */
function readQuery() {
  const q = new URLSearchParams(window.location.search);
  return { category: q.get('category') || ALL, page: Math.max(1, parseInt(q.get('page'), 10) || 1) };
}
function writeQuery(category, page) {
  const q = new URLSearchParams(window.location.search);
  if (category && category !== ALL) q.set('category', category); else q.delete('category');
  if (page > 1) q.set('page', String(page)); else q.delete('page');
  const s = q.toString();
  window.history.replaceState(window.history.state, '', `${window.location.pathname}${s ? `?${s}` : ''}`);
}

function scrollToList() {
  const el = document.getElementById('bl-list');
  if (!el || el.getBoundingClientRect().top >= 0) return;
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
}

/* /blog — News, Guides & Updates. Posts come from the blog API; categories are derived from them. */
export default function BlogShell() {
  const [posts, setPosts] = useState([]);
  const [status, setStatus] = useState('loading');
  const [attempt, setAttempt] = useState(0);
  const [view, setView] = useState({ category: ALL, page: 1 });

  useEffect(() => { setView(readQuery()); }, []);

  useEffect(() => {
    const ctrl = new AbortController();
    setStatus('loading');
    fetchBlogList({ signal: ctrl.signal })
      .then((rows) => { setPosts(rows); setStatus('ready'); })
      .catch((err) => { if (err?.name !== 'AbortError') { setPosts([]); setStatus('error'); } });
    return () => ctrl.abort();
  }, [attempt]);

  const categories = useMemo(() => buildCategories(posts), [posts]);
  const known = categories.some((c) => c.name === view.category);
  const category = status === 'ready' && !known ? ALL : view.category;
  const filtered = useMemo(() => filterPosts(posts, category), [posts, category]);
  const pages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const page = Math.min(view.page, pages);
  const visible = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
  const [lead, ...rest] = visible;

  useEffect(() => { if (status === 'ready') writeQuery(category, page); }, [status, category, page]);
  useReveal(status);

  const selectCategory = useCallback((name) => {
    setView({ category: name, page: 1 });
    requestAnimationFrame(scrollToList);
  }, []);
  const goToPage = useCallback((n) => {
    setView((v) => ({ ...v, page: n }));
    requestAnimationFrame(() => {
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      document.getElementById('bl-list')?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
    });
  }, []);

  const stats = status === 'ready' && posts.length
    ? { posts: posts.length, topics: categories.length - 1, latest: posts[0]?.date }
    : null;

  const pillList = status === 'ready' ? categories : [{ name: ALL, count: null }];
  const heading = category === ALL ? 'All posts' : category;

  return (
    <PageShell current="/blog" className="bl">
      <div className="ar-wrap">
        <BlogHero stats={stats} />
      </div>

      {status === 'error' || (status === 'ready' && !posts.length) ? null : <BlogFilters categories={pillList} active={category} onSelect={selectCategory} />}

      <div className="ar-wrap ar-body bl-body-wrap">
        <section className="bl-list" id="bl-list" aria-labelledby="bl-list-h" aria-busy={status === 'loading'}>
          {status === 'ready' && filtered.length ? (
            <SectionHead id="bl-list-h" title={heading} meta={`${filtered.length} ${filtered.length === 1 ? 'post' : 'posts'}${pages > 1 ? ` · Page ${page} of ${pages}` : ''}`} />
          ) : <h2 className="sr" id="bl-list-h">{heading}</h2>}

          {status === 'loading' ? (
            <>
              <p className="bl-loading" role="status"><span className="bl-spin" aria-hidden="true" />Loading posts…</p>
              <div className="bl-grid">
                <BlogCardSkeleton lead />
                <BlogCardSkeleton />
                <BlogCardSkeleton />
                <BlogCardSkeleton />
              </div>
            </>
          ) : status === 'error' ? (
            <div className="bl-state" role="alert">
              <img src="/assets/prop-magic-lamp.webp" alt="" width="120" height="120" />
              <p className="bl-state-t">We couldn&rsquo;t load posts right now.</p>
              <button type="button" className="btn sm" onClick={() => setAttempt((n) => n + 1)}>Try again</button>
            </div>
          ) : !visible.length ? (
            <div className="bl-state" role="status">
              <img src="/assets/prop-treasure-chest.webp" alt="" width="120" height="120" />
              <p className="bl-state-t">No blog posts found.</p>
              {category !== ALL ? <button type="button" className="btn gh sm" onClick={() => selectCategory(ALL)}>Show all posts</button> : null}
            </div>
          ) : (
            <div className="bl-grid" key={`${category}-${page}`}>
              <BlogCard post={lead} lead />
              {rest.map((post, i) => <BlogCard key={post.id} post={post} index={i + 1} />)}
            </div>
          )}

          {status === 'ready' ? <BlogPagination page={page} total={pages} onPage={goToPage} /> : null}
        </section>

        <div className="ar-rv"><NoPurchase /></div>
      </div>
    </PageShell>
  );
}
