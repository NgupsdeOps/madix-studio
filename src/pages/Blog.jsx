import { useState } from 'react';
import { Link } from 'react-router-dom';
import { BLOG_POSTS } from '../data/blogPosts';

export default function Blog() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const categories = ['All', ...new Set(BLOG_POSTS.map((post) => post.category))];

  const filteredPosts =
    selectedCategory === 'All'
      ? BLOG_POSTS
      : BLOG_POSTS.filter((post) => post.category === selectedCategory);

  const featuredPost = filteredPosts[0] || null;
  const remainingPosts = filteredPosts.slice(1);

  return (
    <main className="blog-page">
      <section className="blog-hero">
        <div className="container">
          <p className="eyebrow">MADIX STUDIO JOURNAL</p>
          <h1>Guides, build notes &amp; practical advice.</h1>
          <p className="blog-hero-subtitle">
            Plain-English articles on website pricing, realistic build timelines,
            Paystack ZAR workflows, and structuring sites for Google and AI answers.
          </p>

          <div className="blog-filter-bar" role="group" aria-label="Filter articles by topic">
            {categories.map((category) => {
              const isActive = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  className={`blog-filter-btn ${isActive ? 'is-active' : ''}`}
                  aria-pressed={isActive}
                  onClick={() => setSelectedCategory(category)}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section blog-content-section">
        <div className="container">
          {!featuredPost ? (
            <div className="blog-empty-state">
              <h2>No articles in this category yet</h2>
              <p>Try switching back to All to browse every published guide.</p>
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => setSelectedCategory('All')}
              >
                Show All Articles
              </button>
            </div>
          ) : (
            <>
              <article className="blog-featured-card">
                <div className="blog-featured-body">
                  <div className="blog-card-top">
                    <span className="blog-badge">Featured Guide</span>
                    <span className="blog-meta">
                      {featuredPost.category} · {featuredPost.date} · {featuredPost.readTime}
                    </span>
                  </div>
                  <h2>
                    <Link to={`/blog/${featuredPost.slug}`}>{featuredPost.title}</Link>
                  </h2>
                  <p className="blog-featured-excerpt">{featuredPost.excerpt}</p>
                  <Link to={`/blog/${featuredPost.slug}`} className="btn btn-primary">
                    Read Full Guide →
                  </Link>
                </div>
              </article>

              {remainingPosts.length > 0 && (
                <div className="blog-grid blog-grid-polished">
                  {remainingPosts.map((post) => (
                    <article key={post.slug} className="blog-card blog-card-polished">
                      <div className="blog-card-top">
                        <span className="blog-pill">{post.category}</span>
                        <span className="blog-meta">{post.readTime}</span>
                      </div>
                      <h3>
                        <Link to={`/blog/${post.slug}`}>{post.title}</Link>
                      </h3>
                      <p>{post.excerpt}</p>
                      <div className="blog-card-footer">
                        <span className="blog-date">{post.date}</span>
                        <Link to={`/blog/${post.slug}`} className="blog-read-link">
                          Read article →
                        </Link>
                      </div>
                    </article>
                  ))}
                </div>
              )}
            </>
          )}
        </div>
      </section>
    </main>
  );
}