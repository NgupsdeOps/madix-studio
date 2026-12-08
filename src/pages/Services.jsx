import { Link } from 'react-router-dom';
import { usePageSEO } from '../hooks/usePageSEO';

// Inside Services() component:
usePageSEO({
  title: 'Web Development, Custom Apps & AI Automation Services',
  description:
    'Explore fixed-scope SME websites from R3,500, full-stack React & MySQL applications, and custom AI chatbots built in Johannesburg South.',
  path: '/services',
});

const SERVICES_LIST = [
  {
    id: 'business-websites',
    category: 'Web Design & Build',
    priceGuide: 'From R3,500',
    timeline: '5–10 business days',
    summary:
      'Fast, mobile-responsive websites for South African SMEs and start-ups built for clear positioning, enquiries, and search visibility.',
    deliverables: [
      'Custom responsive layout tailored to your brand and offer',
      'Clear service pages, lead/enquiry forms, and fast load times',
      'Semantic structure and metadata for Google search and AI answers',
      'Direct handover walkthrough so you know how your site runs',
    ],
  },
  {
    id: 'fullstack-webapps',
    category: 'Full-Stack Web Apps',
    priceGuide: 'From R12,000',
    timeline: '3–6 weeks',
    summary:
      'Custom web applications with interactive workflows, database persistence, and automated notifications.',
    deliverables: [
      'React frontend paired with Node.js / Express backend APIs',
      'Structured MySQL database storage (such as TiDB Cloud)',
      'Automated email notifications and booking/quote workflows',
      'Deployed on reliable cloud hosting with clean source handover',
    ],
  },
  {
    id: 'ai-chatbots-workflows',
    category: 'AI Chatbots & Workflows',
    priceGuide: 'Scoped per workflow',
    timeline: '1–3 weeks',
    summary:
      'Practical AI chatbots and internal productivity tools that answer routine questions, capture structured leads, and support daily operations.',
    deliverables: [
      'Website assistant grounded in your services, FAQs, and business rules',
      'Structured lead capture and clear handoff to forms, email, or your team',
      'Custom AI-assisted web tools or internal workflow helpers',
      'Practical guardrails so uncertain queries route cleanly to humans',
    ],
  },
  {
    id: 'redesign-maintenance',
    category: 'Redesigns & Maintenance',
    priceGuide: 'Fixed scope or retainer',
    timeline: 'Ongoing / flexible',
    summary:
      'Modernising slow or outdated sites, fixing layout or form issues, and providing ongoing updates after launch.',
    deliverables: [
      'UI/UX cleanup, mobile responsiveness fixes, and performance tuning',
      'Form, routing, and deployment troubleshooting',
      'Content updates, new sections, and feature additions as you grow',
      'Direct communication with the developer who built the system',
    ],
  },
];

export default function Services() {
  const safeServices = Array.isArray(SERVICES_LIST) ? SERVICES_LIST : [];

  return (
    <main className="services-page">
      <section className="blog-hero">
        <div className="container">
          <p className="eyebrow">SERVICES · MADIX STUDIO</p>
          <h1>Websites, web apps &amp; practical AI tools.</h1>
          <p className="blog-hero-subtitle">
            Fixed-scope builds and clear technical workflows for South African
            SMEs and start-ups—engineered to be fast, maintainable, and easy
            for customers to use.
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
          <div className="pillars-grid">
            {safeServices.map((service) => (
              <article key={service.id} className="pillar-card quote-tier-card">
                <div>
                  <div className="blog-card-top">
                    <span className="blog-pill">{service.priceGuide}</span>
                    <span className="blog-meta">{service.timeline}</span>
                  </div>
                  <h3>{service.category}</h3>
                  <p>{service.summary}</p>
                  <ul className="portfolio-highlights-list">
                    {service.deliverables.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>

                <div className="hero-actions">
                  <Link to="/get-quote" className="btn btn-secondary">
                    Request Quote →
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}