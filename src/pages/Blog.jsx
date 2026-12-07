import { useState } from 'react';
import { Link } from 'react-router-dom';
import { BLOG_POSTS } from '../data/blogPosts';

export default function Blog() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const categories = ['All', ...new Set(BLOG_POSTS.map((post) => post.category))];

  const visiblePosts =
    selectedCategory === 'All'
      ? BLOG_POSTS
      : BLOG_POSTS.filter((post) => post.category === selectedCategory);

  return (
    <main className="section">
      <div className="container">
        <p className="eyebrow">MADIX STUDIO JOURNAL</p>
        <h1>Guides, Build Notes &amp; Practical Advice</h1>
        <p>
          Plain-English articles on scoping websites, realistic timelines, ZAR
          checkouts, and building for search and AI visibility.
        </p>

        <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap', marginBlock: '1.5rem' }}>
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => setSelectedCategory(category)}
              aria-pressed={selectedCategory === category}
            >
              {category}
            </button>
          ))}
        </div>

        <div style={{ display: 'grid', gap: '1.5rem' }}>
          {visiblePosts.map((post) => (
            <article key={post.slug}>
              <p>
                {post.category} · {post.readTime} · {post.date}
              </p>
              <h2>
                <Link to={`/blog/${post.slug}`}>{post.title}</Link>
              </h2>
              <p>{post.excerpt}</p>
              <Link to={`/blog/${post.slug}`}>Read article →</Link>
            </article>
          ))}
        </div>
      </div>
    </main>
  );
}