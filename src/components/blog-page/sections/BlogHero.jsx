/* Blog masthead: content-document copy (label, title, subtitle) and a stats strip built only from
   the fetched posts (article count, topic count, newest post date). */
export default function BlogHero({ stats }) {
  return (
    <section className="bl-hero" aria-labelledby="bl-h1">
      <div className="bl-hero-c">
        <span className="kick">Blog</span>
        <h1 className="bl-h1" id="bl-h1">News, Guides <em>&amp; Updates</em></h1>
        <p className="ar-hero-s">Tips, news, and guides to help you get the most out of Dinero.</p>
        {stats ? (
          <dl className="bl-stats">
            <div><dt>Articles</dt><dd>{stats.posts}</dd></div>
            {stats.topics ? <div><dt>Topics</dt><dd>{stats.topics}</dd></div> : null}
            {stats.latest ? <div><dt>Latest</dt><dd className="bl-stats-d">{stats.latest}</dd></div> : null}
          </dl>
        ) : null}
      </div>
      <div className="bl-hero-art" aria-hidden="true">
        <i className="bl-hero-halo" />
        <img className="bl-lamp" src="/assets/prop-magic-lamp.webp" alt="" width="240" height="240" />
        <img className="bl-coin c1" src="/assets/prop-crown-coin.webp" alt="" width="64" height="64" />
        <img className="bl-coin c2" src="/assets/prop-pink-gem.webp" alt="" width="64" height="64" />
      </div>
    </section>
  );
}
