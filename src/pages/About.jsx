import { Link } from 'react-router-dom';

const STUDIO_PRINCIPLES = [
  {
    title: 'Direct Founder Engineering',
    description:
      'You work directly with the developer designing, building, and deploying your system—no middlemen, no lost-in-translation handoffs.',
  },
  {
    title: 'Fixed-Scope Clarity First',
    description:
      'Every build starts with a written scope, clear deliverables, and transparent ZAR pricing before a single line of production code is billed.',
  },
  {
    title: 'Built for Real Operations',
    description:
      'Whether it is a venue booking workflow, a service showcase, or a custom web application, we focus on fast load times, mobile usability, and reliable forms.',
  },
  {
    title: 'Clean Handover & Ownership',
    description:
      'Once final payment is settled, you own your custom codebase, domain setup, and deployment walkthrough so you are never locked in.',
  },
];

const WORKFLOW_STEPS = [
  {
    step: '01 · Discovery & Scope',
    title: 'Understand the business problem',
    body: 'We review what your customers need to do on your site—book a service, request a quote, or browse your offer—and turn that into a clear, fixed-scope plan.',
  },
  {
    step: '02 · Design & Engineering',
    title: 'Build fast, responsive systems',
    body: 'Using modern full-stack tools (React, Vite, Node.js, MySQL databases, and automated email workflows), we build and test every page across desktop and mobile.',
  },
  {
    step: '03 · Launch & Support',
    title: 'Deploy and hand over cleanly',
    body: 'We deploy to reliable cloud hosting, verify forms and SEO structure, walk you through how everything works, and stay available for updates as you grow.',
  },
];

export default function About() {
  return (
    <main className="about-page">
      <section className="blog-hero">
        <div className="container">
          <p className="eyebrow">ABOUT MADIX STUDIO · JOHANNESBURG SOUTH</p>
          <h1>Practical web engineering for South African SMEs &amp; start-ups.</h1>
          <p className="blog-hero-subtitle">
            Based in Kibler Park, Johannesburg South, MADIX Studio designs,
            builds, and deploys custom websites, full-stack web applications,
            and practical AI assistants built to make every visit count.
          </p>
          <div className="hero-actions">
            <Link to="/get-quote" className="btn btn-primary">
              Get a Fixed-Scope Quote
            </Link>
            <Link to="/portfolio" className="btn btn-secondary">
              See Live Work
            </Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-header-row">
            <div>
              <p className="eyebrow">WHY WE BUILD THIS WAY</p>
              <h2>Websites should work as hard as the business behind them.</h2>
            </div>
          </div>

          <div className="pillars-grid">
            {STUDIO_PRINCIPLES.map((item) => (
              <article key={item.title} className="pillar-card">
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <p className="eyebrow">HOW WE WORK</p>
          <h2>A straightforward three-step build process.</h2>

          <div className="story-steps">
            {WORKFLOW_STEPS.map((item) => (
              <div key={item.step} className="story-card">
                <span>{item.step}</span>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="blog-cta-box">
            <div className="section-header-row">
              <div>
                <p className="eyebrow">STUDIO DETAILS &amp; STACK</p>
                <h2>Built on proven, modern web infrastructure.</h2>
                <p>
                  We build with React, Vite, Node.js, Express, MySQL / TiDB
                  Cloud, Resend email automation, and Vercel/Render cloud
                  deployments—tailored to what your business actually needs.
                </p>
                <p>
                  <strong>Studio Location:</strong> Johannesburg South · <strong>Email:</strong>{' '}
                  madixstudio@gmail.com
                </p>
              </div>
              <div className="hero-actions">
                <Link to="/contact" className="btn btn-primary">
                  Talk to Us
                </Link>
                <Link to="/services" className="btn btn-secondary">
                  Explore Services
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}