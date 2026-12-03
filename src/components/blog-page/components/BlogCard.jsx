'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import ArcadeIcon from '@/components/arcade/components/ArcadeIcon.jsx';

/* Article card: cover image (fades in, branded fallback when missing/broken), category, title, optional
   excerpt (metaDescription from the API), date and the "Read" cue. The title link is stretched over the whole
   card so the entire card is one tap target. `lead` renders the large cover-story variant. */
export default function BlogCard({ post, lead = false, index = 0 }) {
  const img = useRef(null);
  const [state, setState] = useState(post.image ? 'loading' : 'none');

  useEffect(() => {
    // Cached images can finish before React attaches onLoad.
    if (img.current?.complete && img.current.naturalWidth) setState('ready');
  }, []);

  const Heading = lead ? 'h2' : 'h3';
  return (
    <article className={`bl-card${lead ? ' bl-lead' : ''}`} style={{ '--d': `${Math.min(index, 8) * 60}ms` }}>
      <div className={`bl-media is-${state}`}>
        {state !== 'none' && state !== 'error' ? (
          <img
            ref={img}
            src={post.image}
            alt=""
            width="1200"
            height="675"
            loading={lead || index < 2 ? 'eager' : 'lazy'}
            decoding="async"
            onLoad={() => setState('ready')}
            onError={() => setState('error')}
          />
        ) : (
          <span className="bl-ph" aria-hidden="true"><img src="/assets/logo-neon.png" alt="" width="460" height="316" /></span>
        )}
        {lead ? <span className="bl-flag">Latest</span> : null}
      </div>
      <div className="bl-body">
        <div className="bl-meta">
          {post.category ? <span className="bl-cat">{post.category}</span> : null}
          {post.date ? <time dateTime={post.iso}>{post.date}</time> : null}
        </div>
        <Heading className="bl-t">
          <Link href={`/blog/${encodeURIComponent(post.slug)}`} prefetch={false} className="bl-lnk">{post.title}</Link>
        </Heading>
        {post.excerpt ? <p className="bl-ex">{post.excerpt}</p> : null}
        <span className="bl-read" aria-hidden="true">Read <ArcadeIcon name="arrow" /></span>
      </div>
    </article>
  );
}

export function BlogCardSkeleton({ lead = false }) {
  return (
    <div className={`bl-card bl-sk${lead ? ' bl-lead' : ''}`} aria-hidden="true">
      <div className="bl-media"><i /></div>
      <div className="bl-body">
        <i className="bl-sk-l s" />
        <i className="bl-sk-l" />
        <i className="bl-sk-l m" />
      </div>
    </div>
  );
}
