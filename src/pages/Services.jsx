import React from 'react';
import {
  Globe,
  ShoppingBag,
  UserCheck,
  RefreshCw,
  CheckCircle2,
  ArrowRight,
  Users,
  Sparkles,
  Info,
} from 'lucide-react';
import Button from '../components/Button';

export default function Services() {
  const serviceCatalog = [
    {
      id: 'business-websites',
      number: '01',
      icon: Globe,
      title: 'Business Websites',
      description:
        'Professional, custom-built websites designed to establish credibility, communicate your value clearly, and convert visitors into paying clients.',
      audience: 'Start-ups, SMEs, service providers, consultancies, and growing companies.',
      features: [
        'Custom Homepage & Company Story',
        'Dedicated Services & Solutions Pages',
        'Interactive Contact & Enquiry Forms',
        'Direct WhatsApp Business Integration',
        'Mobile-First Responsive Architecture',
        'Search Engine Friendly (SEO) Structure',
      ],
      benefits: [
        'Builds immediate trust with prospective local and international clients',
        'Gives your business a 24/7 digital storefront that generates enquiries',
        'Clean, scalable foundation that grows alongside your company',
      ],
    },
    {
      id: 'ecommerce-websites',
      number: '02',
      icon: ShoppingBag,
      title: 'E-commerce Websites',
      description:
        'Modern online stores engineered to showcase your products cleanly, simplify browsing, and deliver a smooth, trustworthy checkout experience.',
      audience: 'Retail brands, independent merchants, product creators, and wholesalers.',
      features: [
        'Structured Product Catalogues & Filtering',
        'Organised Product Categories & Variants',
        'Persistent Shopping Cart Experience',
        'Streamlined Checkout Flow',
        'Secure Payment Gateway Readiness (e.g., Paystack)',
        'Order Management & Customer Account Structure',
      ],
      benefits: [
        'Sell products directly to customers across South Africa and beyond',
        'Reduces friction at checkout to help maximise completed orders',
        'Provides clear inventory and order visibility as your store scales',
      ],
    },
    {
      id: 'portfolio-websites',
      number: '03',
      icon: UserCheck,
      title: 'Portfolio Websites',
      description:
        'Bespoke personal and creative portfolio platforms that present your work, credentials, and capabilities with unmistakable polish.',
      audience: 'Creatives, developers, consultants, architects, freelancers, and executives.',
      features: [
        'Memorable Personal Brand Introduction',
        'Filterable Project & Case Study Gallery',
        'Skills, Experience & Career Timeline',
        'One-Click CV / Resume Download',
        'Direct Contact & Booking Enquiry Form',
        'Integrated Social & Professional Links',
      ],
      benefits: [
        'Sets you apart from competitors relying on standard social profiles',
        'Presents your best work in a distraction-free, high-impact environment',
        'Makes it effortless for recruiters and clients to reach out',
      ],
    },
    {
      id: 'website-redesign',
      number: '04',
      icon: RefreshCw,
      title: 'Website Redesign',
      description:
        'Transform outdated, slow, or underperforming websites into modern, fast, and user-friendly digital experiences aligned with your current brand.',
      audience: 'Established businesses whose existing website no longer reflects their standard.',
      features: [
        'Modern Visual Overhaul & UI/UX Refinement',
        'Simplified, Intuitive Site Navigation',
        'Full Mobile & Tablet Responsiveness',
        'Updated Brand Colours & Typography Alignment',
        'Frontend Speed & Performance Optimisation',
        'Clearer Content Hierarchy & Calls to Action',
      ],
      benefits: [
        'Eliminates poor first impressions caused by dated layouts or broken mobile views',
        'Improves visitor engagement and makes key information easy to find',
        'Modernises your technical stack for better speed and maintainability',
      ],
    },

{
  title: 'AI Chatbots & Workflow Assistants',
  priceGuide: 'Scoped per workflow',
  summary:
    'Practical AI chatbots and internal productivity tools that handle routine questions, capture structured leads, and save team time.',
  deliverables: [
    'Website chat assistant trained on your services, FAQs, and booking rules',
    'Lead capture and handoff to your contact form, email, or team',
    'Custom AI-assisted web tools or internal workflow helpers',
    'Clear guardrails and fallback to human support when needed',
  ],
}

  ];

  return (
    <div style={{ backgroundColor: 'var(--color-bg-primary)' }}>
      {/* HERO SECTION */}
      <section
        className="section bg-tech-grid"
        style={{
          borderBottom: '1px solid var(--border-subtle)',
          paddingBlock: 'clamp(4rem, 8vw, 6.5rem)',
        }}
      >
        <div className="container">
          <span className="eyebrow">Services &amp; Capabilities</span>
          <h1
            style={{
              fontSize: 'var(--text-hero)',
              maxWidth: '18ch',
              marginBottom: '1.5rem',
              textTransform: 'uppercase',
            }}
          >
            Digital solutions <span className="text-accent">engineered to perform.</span>
          </h1>
          <p
            className="text-muted"
            style={{
              fontSize: 'var(--text-lg)',
              maxWidth: '62ch',
              lineHeight: 1.75,
            }}
          >
            From foundational business websites to full e-commerce platforms and strategic redesigns, every solution is custom-crafted around your objectives.
          </p>
        </div>
      </section>

      {/* TRANSPARENT SCOPING & PRICING NOTICE */}
      <section style={{ paddingTop: '3rem' }}>
        <div className="container">
          <div
            style={{
              backgroundColor: 'var(--color-bg-secondary)',
              border: '1px solid var(--border-accent)',
              borderRadius: 'var(--radius-md)',
              padding: '1.5rem 2rem',
              display: 'flex',
              alignItems: 'flex-start',
              gap: '1rem',
            }}
          >
            <Info size={22} className="text-accent" style={{ flexShrink: 0, marginTop: '2px' }} />
            <div>
              <h2 style={{ fontSize: '1rem', marginBottom: '0.35rem' }}>
                Custom Project Scoping &amp; Quotations
              </h2>
              <p className="text-muted" style={{ fontSize: 'var(--text-sm)', lineHeight: 1.65 }}>
                Every project has unique goals, page counts, and functional needs. Final functionality and pricing depend on your exact project requirements—request a tailored quote so we can recommend the right solution for your budget.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* DEDICATED SERVICE SECTIONS */}
      <section className="section">
        <div className="container" style={{ display: 'flex', flexDirection: 'column', gap: '4rem' }}>
          {serviceCatalog.map((service) => {
            const IconComp = service.icon;
            return (
              <article
                key={service.id}
                id={service.id}
                style={{
                  backgroundColor: 'var(--color-bg-secondary)',
                  border: '1px solid var(--border-subtle)',
                  borderRadius: 'var(--radius-md)',
                  padding: 'clamp(2rem, 4vw, 3.5rem)',
                }}
              >
                {/* Top Header Row */}
                <div
                  style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    justifyContent: 'space-between',
                    alignItems: 'flex-start',
                    gap: '1.5rem',
                    paddingBottom: '2rem',
                    marginBottom: '2.5rem',
                    borderBottom: '1px solid var(--border-subtle)',
                  }}
                >
                  <div style={{ maxWidth: '650px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
                      <div
                        style={{
                          width: '48px',
                          height: '48px',
                          backgroundColor: 'var(--color-bg-primary)',
                          border: '1px solid var(--border-subtle)',
                          borderRadius: 'var(--radius-sm)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          color: 'var(--color-accent)',
                        }}
                      >
                        <IconComp size={24} />
                      </div>
                      <span
                        style={{
                          fontFamily: 'var(--font-heading)',
                          fontSize: 'var(--text-sm)',
                          fontWeight: 700,
                          color: 'var(--color-accent)',
                          letterSpacing: '0.12em',
                        }}
                      >
                        SERVICE {service.number}
                      </span>
                    </div>

                    <h2 style={{ fontSize: 'var(--text-2xl)', marginBottom: '1rem' }}>
                      {service.title}
                    </h2>
                    <p className="text-muted" style={{ fontSize: 'var(--text-base)', lineHeight: 1.75 }}>
                      {service.description}
                    </p>
                  </div>

                  <Button to="/get-quote" variant="primary" size="md" icon={ArrowRight}>
                    Request a Quote
                  </Button>
                </div>

                {/* Details Grid: Target Audience, Features, Benefits */}
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
                    gap: '2.5rem',
                  }}
                >
                  {/* Column 1: Ideal For */}
                  <div
                    style={{
                      backgroundColor: 'var(--color-bg-primary)',
                      padding: '1.75rem',
                      borderRadius: 'var(--radius-sm)',
                      border: '1px solid var(--border-subtle)',
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '0.85rem' }}>
                      <Users size={18} className="text-accent" />
                      <h3 style={{ fontSize: '1rem', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                        Ideal For
                      </h3>
                    </div>
                    <p className="text-muted" style={{ fontSize: 'var(--text-sm)', lineHeight: 1.7 }}>
                      {service.audience}
                    </p>
                  </div>

                  {/* Column 2: Key Features */}
                  <div>
                    <h3
                      style={{
                        fontSize: '1rem',
                        textTransform: 'uppercase',
                        letterSpacing: '0.06em',
                        marginBottom: '1.15rem',
                        color: 'var(--color-text-primary)',
                      }}
                    >
                      Key Capabilities
                    </h3>
                    <ul style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
                      {service.features.map((feature, idx) => (
                        <li
                          key={idx}
                          style={{
                            display: 'flex',
                            alignItems: 'flex-start',
                            gap: '0.6rem',
                            fontSize: 'var(--text-sm)',
                          }}
                          className="text-muted"
                        >
                          <CheckCircle2
                            size={16}
                            className="text-accent"
                            style={{ marginTop: '3px', flexShrink: 0 }}
                          />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Column 3: Business Benefits */}
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '1.15rem' }}>
                      <Sparkles size={18} className="text-accent" />
                      <h3
                        style={{
                          fontSize: '1rem',
                          textTransform: 'uppercase',
                          letterSpacing: '0.06em',
                          color: 'var(--color-text-primary)',
                        }}
                      >
                        Business Value
                      </h3>
                    </div>
                    <ul style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
                      {service.benefits.map((benefit, idx) => (
                        <li
                          key={idx}
                          style={{
                            fontSize: 'var(--text-sm)',
                            lineHeight: 1.6,
                            paddingLeft: '0.9rem',
                            borderLeft: '2px solid var(--border-accent)',
                          }}
                          className="text-muted"
                        >
                          {benefit}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* BOTTOM CTA */}
      <section
        className="section bg-tech-grid"
        style={{
          borderTop: '1px solid var(--border-subtle)',
          textAlign: 'center',
        }}
      >
        <div className="container" style={{ maxWidth: '720px' }}>
          <span className="eyebrow">Not Sure Which Option Fits?</span>
          <h2 style={{ fontSize: 'var(--text-3xl)', marginBottom: '1.25rem' }}>
            Let's scope your project together.
          </h2>
          <p className="text-muted" style={{ fontSize: 'var(--text-lg)', marginBottom: '2.5rem', lineHeight: 1.7 }}>
            Use our interactive quote builder to outline what you need, or message us directly for guidance.
          </p>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', flexWrap: 'wrap' }}>
            <Button to="/get-quote" variant="primary" size="lg" icon={ArrowRight}>
              Start Project Quote
            </Button>
            <Button to="/contact" variant="outline" size="lg">
              Ask a Question
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}