import { Link, useParams } from 'react-router-dom';
import { BLOG_POSTS } from '../data/blogPosts';

export default function BlogPost() {
  const { slug } = useParams();
  const post = BLOG_POSTS.find((item) => item.slug === slug);

  if (!post) {
    return (
      <main className="section">
        <div className="container">
          <h1>Article not found</h1>
          <p>The guide you are looking for isn&apos;t available.</p>
          <Link to="/blog">Back to Blog</Link>
        </div>
      </main>
    );
  }

  return (
    <main className="section">
      <div className="container">
        <Link to="/blog">← Back to Blog</Link>
        <p style={{ marginTop: '1rem' }}>
          {post.category} · {post.readTime} · {post.date}
        </p>
        <h1>{post.title}</h1>
        <p>{post.excerpt}</p>

        {post.sections.map((section) => (
          <section key={section.heading} style={{ marginTop: '2rem' }}>
            <h2>{section.heading}</h2>
            <p>{section.body}</p>
          </section>
        ))}

        <div style={{ marginTop: '2.5rem' }}>
          <h2>Planning a project like this?</h2>
          <p>Share your scope for a clear quote or send a direct message.</p>
          <Link to="/get-quote">Get a Quote</Link> · <Link to="/contact">Contact Us</Link>
        </div>
      </div>
    </main>
  );
}