import { useState } from 'react';
import { Link } from 'react-router-dom';
import { BLOG_POSTS } from '../data/blogPosts';

const STUDIO_HIGHLIGHTS = [
  {
    stat: 'From R3,500',
    label: 'Transparent, fixed-scope quotes before any build starts',
  },
  {
    stat: 'Full-Stack',
    label: 'React, Node.js, MySQL databases & Paystack ZAR payments',
  },
  {
    stat: 'SEO & AEO',
    label: 'Structured for Google search and AI answer engines',
  },
  {
    stat: 'Handover Ready',
    label: 'Direct founder support and walkthroughs so you own your site',
  },
];

const CORE_PILLARS = [
  {
    title: 'Custom Websites & Web Apps',
    description:
      'Fast, mobile-first React websites and custom web applications tailored to convert visitors into enquiries and bookings.',
    link: '/services',
    linkText: 'Explore web builds →',
  },
  {
    title: 'Hosting, Databases & Care',
    description:
      'Cloud deployment, SSL security, database persistence, and ongoing maintenance handled by the developer who built your site.',
    link: '/services',
    linkText: 'View care & hosting →',
  },
  {
    title: 'Built to Be Found (SEO & AI)',
    description:
      'Semantic HTML, clean metadata, fast load times, and structured answers so customers find you on Google and AI tools.',
    link: '/blog/seo-and-answer-engine-visibility-for-local-businesses',
    linkText: 'How we structure for search →',
  },
  {
    title: 'Payments & Integrations',
    description:
      'Seamless Paystack ZAR checkouts, automated email notifications, and custom quote or booking workflows wired to your business.',
    link: '/get-quote',
    linkText: 'Scope an integration →',
  },
];

const WEEKLY_FAQS = [
  {
    question: 'What does MADIX Studio do?',
    answer:
      'We are a Johannesburg South web development studio. We design, engineer, and deploy custom websites and web applications for SMEs and start-ups—complete with databases, email workflows, and Paystack ZAR payment integration.',
  },
  {
    question: 'How much does a website cost?',
    answer:
      'Custom website builds start from R3,500 and scale depending on page count, custom functionality, payment integrations, and content preparation. After a quick scope review, we send a clear written quote before work begins.',
  },
  {
    question: 'How long does a new website take?',
    answer:
      'Timelines depend on project scope and how quickly content and feedback come through. A focused business website moves faster than a multi-page application with custom checkout or booking logic, and we agree on milestones upfront.',
  },
  {
    question: 'Can you redesign my existing site without losing search value?',
    answer:
      'Yes. We preserve key URL structures, page titles, and metadata, and configure clean routing and redirects so your existing search presence carries over smoothly.',
  },
  {
    question: 'Will my website show up in Google and AI answers?',
    answer:
      'We build every site with clean semantic markup, fast performance, clear service descriptions, and direct FAQ answers so both search engines and AI tools can accurately index and reference your business.',
  },
  {
    question: 'Do you work with clients outside Johannesburg?',
    answer:
      'Yes. While we are based in Kibler Park, Johannesburg South, we work remotely with businesses and founders across South Africa.',
  },
];

export default function Home() {
  const [openFaqIndex, setOpenFaqIndex] = useState(0);
  const featuredPosts = BLOG_POSTS.slice(0, 3);

  return (
    <main>
      <section className="hero-section">
        <div className="container">
          <p className="eyebrow">WEB DEVELOPMENT STUDIO · JOHANNESBURG SOUTH</p>
          <h1>Most websites just sit online. Ours are built to make every visit count.</h1>
          <p className="hero-subtitle">
            We design, engineer, and deploy fast custom websites and web applications
            for South African SMEs and start-ups—built to be found on Google and looked
            after by the person who built them.
          </p>
          <div className="hero-actions">
            <Link to="/get-quote" className="btn btn-primary">
              Get a Quote
            </Link>
            <Link to="/portfolio" className="btn btn-secondary">
              See Our Work
            </Link>
          </div>
        </div>
      </section>

      <section className="highlights-strip" aria-label="Studio highlights">
        <div className="container highlights-grid">
          {STUDIO_HIGHLIGHTS.map((item) => (
            <div key={item.stat} className="highlight-card">
              <strong>{item.stat}</strong>
              <p>{item.label}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section featured-story">
        <div className="container">
          <p className="eyebrow">FEATURED STORY</p>
          <h2>Whole stories, not just screenshots.</h2>
          <p>
            Every project in our portfolio solves a specific operational or growth
            problem—from online booking workflows to automated customer notifications.
          </p>

          <div className="story-card">
            <div className="story-steps">
              <div>
                <span>01 · The Challenge</span>
                <h3>Turning manual enquiries into structured online bookings</h3>
                <p>
                  Local service and venue businesses lose leads when customers have to
                  chase quotes over scattered messages without clear service details.
                </p>
              </div>
              <div>
                <span>02 · What We Built</span>
                <h3>Fast React frontends backed by live databases &amp; email alerts</h3>
                <p>
                  Structured service pages, instant quote/booking forms saved to cloud
                  MySQL, and automated email notifications straight to the owner&apos;s inbox.
                </p>
              </div>
              <div>
                <span>03 · Ready to Scale</span>
                <h3>Built for new portfolio additions and ZAR checkout flows</h3>
                <p>
                  Modular architecture ready for Paystack payments, case study expansions,
                  and ongoing content updates without rebuilding from scratch.
                </p>
              </div>
            </div>

            <div style={{ marginTop: '1.5rem' }}>
              <Link to="/portfolio" className="btn btn-secondary">
                See All Portfolio Case Studies →
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section what-we-do">
        <div className="container">
          <p className="eyebrow">WHAT WE DO</p>
          <h2>Everything your site needs to launch, rank, and convert.</h2>

          <div className="pillars-grid">
            {CORE_PILLARS.map((pillar) => (
              <article key={pillar.title} className="pillar-card">
                <h3>{pillar.title}</h3>
                <p>{pillar.description}</p>
                <Link to={pillar.link}>{pillar.linkText}</Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section faq-section">
        <div className="container">
          <p className="eyebrow">FAQ</p>
          <h2>Questions we hear every week</h2>
          <p>
            Something else on your mind?{' '}
            <Link to="/contact">Send us a message</Link> or email{' '}
            <a href="mailto:madixstudio@gmail.com">madixstudio@gmail.com</a>.
          </p>

          <div className="faq-list">
            {WEEKLY_FAQS.map((faq, index) => {
              const isOpen = openFaqIndex === index;
              return (
                <div key={faq.question} className="faq-item">
                  <button
                    type="button"
                    className="faq-question"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqIndex(isOpen ? -1 : index)}
                  >
                    <span>{faq.question}</span>
                    <span>{isOpen ? '−' : '+'}</span>
                  </button>
                  {isOpen && <p className="faq-answer">{faq.answer}</p>}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section blog-preview">
        <div className="container">
          <div className="section-header-row">
            <div>
              <p className="eyebrow">FROM THE BLOG</p>
              <h2>Practical guides for business owners</h2>
            </div>
            <Link to="/blog" className="btn btn-secondary">
              All Articles →
            </Link>
          </div>

          <div className="blog-grid">
            {featuredPosts.map((post) => (
              <article key={post.slug} className="blog-card">
                <p className="blog-meta">
                  {post.category} · {post.date} · {post.readTime}
                </p>
                <h3>
                  <Link to={`/blog/${post.slug}`}>{post.title}</Link>
                </h3>
                <p>{post.excerpt}</p>
                <Link to={`/blog/${post.slug}`}>Read article →</Link>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}