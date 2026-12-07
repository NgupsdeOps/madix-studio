import { Link, useParams } from 'react-router-dom';
import { BLOG_POSTS } from '../data/blogPosts';

export default function BlogPost() {
  const { slug } = useParams();
  const postIndex = BLOG_POSTS.findIndex((item) => item.slug === slug);
  const post = postIndex >= 0 ? BLOG_POSTS[postIndex] : null;

  if (!post) {
    return (
      <main className="section blog-article-page">
        <div className="container">
          <div className="blog-empty-state">
            <p className="eyebrow">404 · ARTICLE NOT FOUND</p>
            <h1>That guide isn&apos;t available.</h1>
            <p>
              The article link may have moved or been updated. Head back to the
              journal to browse all available guides.
            </p>
            <Link to="/blog" className="btn btn-primary">
              ← Back to Blog
            </Link>
          </div>
        </div>
      </main>
    );
  }

  const relatedPosts = BLOG_POSTS.filter((item) => item.slug !== post.slug).slice(0, 2);

  return (
    <main className="blog-article-page">
      <article className="section">
        <div className="container blog-article-container">
          <div className="blog-breadcrumb">
            <Link to="/blog" className="blog-back-link">
              ← Back to all articles
            </Link>
          </div>

          <header className="blog-article-header">
            <div className="blog-card-top">
              <span className="blog-pill">{post.category}</span>
              <span className="blog-meta">
                {post.date} · {post.readTime}
              </span>
            </div>
            <h1>{post.title}</h1>
            <p className="blog-article-lead">{post.excerpt}</p>
          </header>

          {post.sections?.length > 0 && (
            <nav className="blog-toc-card" aria-label="In this article">
              <span className="blog-toc-label">In this guide</span>
              <ul className="blog-toc-list">
                {post.sections.map((section, idx) => (
                  <li key={section.heading}>
                    <a href={`#section-${idx + 1}`}>
                      0{idx + 1}. {section.heading}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          )}

          <div className="blog-article-body">
            {post.sections?.map((section, idx) => (
              <section
                key={section.heading}
                id={`section-${idx + 1}`}
                className="blog-article-section"
              >
                <h2>
                  <span className="blog-step-num">0{idx + 1}</span>
                  {section.heading}
                </h2>
                <p>{section.body}</p>
              </section>
            ))}
          </div>

          <aside className="blog-cta-box">
            <div>
              <p className="eyebrow">NEED HELP APPLYING THIS?</p>
              <h2>Planning a website or web app for your business?</h2>
              <p>
                Get a clear, fixed-scope quote tailored to your goals, timeline,
                and budget—starting from R3,500.
              </p>
            </div>
            <div className="hero-actions">
              <Link to="/get-quote" className="btn btn-primary">
                Get a Quote
              </Link>
              <Link to="/contact" className="btn btn-secondary">
                Contact Us
              </Link>
            </div>
          </aside>

          {relatedPosts.length > 0 && (
            <section className="blog-related-section" aria-label="More from MADIX Studio">
              <h2>More from the journal</h2>
              <div className="blog-grid blog-grid-polished">
                {relatedPosts.map((item) => (
                  <article key={item.slug} className="blog-card blog-card-polished">
                    <div className="blog-card-top">
                      <span className="blog-pill">{item.category}</span>
                      <span className="blog-meta">{item.readTime}</span>
                    </div>
                    <h3>
                      <Link to={`/blog/${item.slug}`}>{item.title}</Link>
                    </h3>
                    <p>{item.excerpt}</p>
                    <Link to={`/blog/${item.slug}`} className="blog-read-link">
                      Read article →
                    </Link>
                  </article>
                ))}
              </div>
            </section>
          )}
        </div>
      </article>
    </main>
  );
}