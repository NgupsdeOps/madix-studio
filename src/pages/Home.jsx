import React from 'react';
import { ArrowRight, CheckCircle2, Globe, ShoppingBag, UserCheck, RefreshCw, Layers, Cpu, ShieldCheck, Zap } from 'lucide-react';
import Button from '../components/Button';

export default function Home() {
  const services = [
    {
      icon: Globe,
      title: 'Business Websites',
      description: 'Professional websites designed to establish a strong online presence for businesses of all sizes.',
      features: ['Homepage & About Pages', 'Contact Forms & WhatsApp', 'Responsive & SEO-Friendly'],
    },
    {
      icon: ShoppingBag,
      title: 'E-commerce Websites',
      description: 'Modern online stores designed to showcase products and provide convenient shopping experiences.',
      features: ['Product Catalogues', 'Secure Checkout & Payments', 'Order & Customer Management'],
    },
    {
      icon: UserCheck,
      title: 'Portfolio Websites',
      description: 'Professional portfolio websites that help individuals showcase their work, experience and skills.',
      features: ['Project Gallery', 'Skills & Experience', 'CV Downloads & Contact'],
    },
    {
      icon: RefreshCw,
      title: 'Website Redesign',
      description: 'Transform outdated websites into modern, professional and user-friendly digital experiences.',
      features: ['Modern Layouts & UI', 'Mobile Responsiveness', 'Performance & SEO Boost'],
    },
  ];

  const portfolioProjects = [
    {
      title: 'Apex Financial Solutions',
      category: 'Business Website',
      description: 'A sophisticated corporate web presence with clean typographic hierarchy and high conversion flows.',
      tag: 'Concept Project',
    },
    {
      title: 'Vogue Luxe Boutique',
      category: 'E-commerce',
      description: 'An immersive digital storefront featuring fluid product catalogues and streamlined checkout design.',
      tag: 'Concept Project',
    },
    {
      title: 'Dr. K. Mokoena Practice',
      category: 'Business Website',
      description: 'A professional medical practice website built for patient trust, clarity and mobile booking accessibility.',
      tag: 'Concept Project',
    },
  ];

  const workSteps = [
    { number: '01', title: 'Discover', desc: 'Understand your business, target audience, and project requirements.' },
    { number: '02', title: 'Plan', desc: 'Establish the architectural structure, user flows, and design direction.' },
    { number: '03', title: 'Design & Develop', desc: 'Build your modern, responsive website using clean code and cutting-edge tech.' },
    { number: '04', title: 'Review & Launch', desc: 'Rigorous testing, optimization, and preparing your website for live deployment.' },
  ];

  return (
    <div style={{ backgroundColor: 'var(--color-bg-primary)' }}>
      {/* SECTION 1 & 2: HERO */}
      <section
        className="section bg-tech-grid"
        style={{
          minHeight: '88vh',
          display: 'flex',
          alignItem: 'center',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        <div className="container" style={{ position: 'relative', zIndex: 2, width: '100%' }}>
          <span className="eyebrow">Digital Design &amp; Development Studio</span>
          
          <h1
            style={{
              fontSize: 'var(--text-hero)',
              marginBottom: '1.5rem',
              maxWidth: '18ch',
              textTransform: 'uppercase',
            }}
          >
            Your Ideas. <br />
            <span className="text-accent">Our Digital Expertise.</span>
          </h1>

          <p
            className="text-muted"
            style={{
              fontSize: 'var(--text-lg)',
              maxWidth: '56ch',
              marginBottom: '2.5rem',
              lineHeight: 1.7,
            }}
          >
            We design and develop modern websites that help South African and international businesses stand out, connect with customers and grow online.
          </p>

          <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
            <Button to="/get-quote" variant="primary" size="lg" icon={ArrowRight}>
              Start a Project
            </Button>
            <Button to="/portfolio" variant="outline" size="lg">
              Explore Our Work
            </Button>
          </div>

          {/* Quick Trust Bar */}
          <div
            style={{
              display: 'flex',
              gap: '3rem',
              marginTop: '5rem',
              paddingTop: '2rem',
              borderTop: '1px solid var(--border-subtle)',
              flexWrap: 'wrap',
            }}
          >
            <div>
              <p style={{ fontFamily: 'var(--font-heading)', fontSize: '1.75rem', fontWeight: 700, color: 'var(--color-accent)' }}>100%</p>
              <p className="text-muted" style={{ fontSize: 'var(--text-xs)', textTransform: 'uppercase', letterSpacing: '0.08em' }}>Custom Responsive Code</p>
            </div>
            <div>
              <p style={{ fontFamily: 'var(--font-heading)', fontSize: '1.75rem', fontWeight: 700, color: 'var(--color-text-primary)' }}>SA &amp; Global</p>
              <p className="text-muted" style={{ fontSize: 'var(--text-xs)', textTransform: 'uppercase', letterSpacing: '0.08em' }}>Client Base</p>
            </div>
            <div>
              <p style={{ fontFamily: 'var(--font-heading)', fontSize: '1.75rem', fontWeight: 700, color: 'var(--color-accent)' }}>Build. Grow.</p>
              <p className="text-muted" style={{ fontSize: 'var(--text-xs)', textTransform: 'uppercase', letterSpacing: '0.08em' }}>Results-Driven Focus</p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: INTRODUCTION */}
      <section className="section" style={{ backgroundColor: 'var(--color-bg-secondary)', borderTop: '1px solid var(--border-subtle)', borderBottom: '1px solid var(--border-subtle)' }}>
        <div className="container">
          <div style={{ maxWidth: '780px' }}>
            <span className="eyebrow">Studio Philosophy</span>
            <h2 style={{ fontSize: 'var(--text-3xl)', marginBottom: '1.5rem' }}>
              Digital experiences built with purpose.
            </h2>
            <p className="text-muted" style={{ fontSize: 'var(--text-lg)', lineHeight: 1.8, marginBottom: '1.25rem' }}>
              At MADIX Studio, we believe a website should do more than simply look good. It should communicate your brand, connect with your audience and make it easier for people to take action.
            </p>
            <p className="text-muted" style={{ fontSize: 'var(--text-lg)', lineHeight: 1.8 }}>
              We bring design and technology together to create digital experiences built around your business goals. No generic templates—just thoughtful, high-performance web engineering.
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 4: SERVICES */}
      <section className="section">
        <div className="container">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '4rem', flexWrap: 'wrap', gap: '1.5rem' }}>
            <div>
              <span className="eyebrow">Core Expertise</span>
              <h2 style={{ fontSize: 'var(--text-3xl)' }}>Websites designed for growth.</h2>
            </div>
            <Button to="/services" variant="outline" size="sm">
              View All Services →
            </Button>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
              gap: '2rem',
            }}
          >
            {services.map((srv, idx) => {
              const IconComp = srv.icon;
              return (
                <div
                  key={idx}
                  style={{
                    backgroundColor: 'var(--color-bg-secondary)',
                    border: '1px solid var(--border-subtle)',
                    borderRadius: 'var(--radius-md)',
                    padding: '2.5rem 2rem',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    transition: 'transform var(--transition-fast), border-color var(--transition-fast)',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = 'translateY(-4px)';
                    e.currentTarget.style.borderColor = 'var(--border-accent)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = 'translateY(0)';
                    e.currentTarget.style.borderColor = 'var(--border-subtle)';
                  }}
                >
                  <div>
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
                        marginBottom: '1.5rem',
                      }}
                    >
                      <IconComp size={24} />
                    </div>
                    <h3 style={{ fontSize: '1.25rem', marginBottom: '1rem' }}>{srv.title}</h3>
                    <p className="text-muted" style={{ fontSize: 'var(--text-sm)', lineHeight: 1.7, marginBottom: '1.5rem' }}>
                      {srv.description}
                    </p>
                    <ul style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', marginBottom: '2rem' }}>
                      {srv.features.map((feat, fIdx) => (
                        <li key={fIdx} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: 'var(--text-xs)' }} className="text-muted">
                          <CheckCircle2 size={14} className="text-accent" />
                          {feat}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <Button to="/get-quote" variant="outline" size="sm" style={{ width: '100%' }}>
                    Request Service
                  </Button>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 5: WHY MADIX STUDIO? */}
      <section className="section bg-tech-grid" style={{ backgroundColor: 'var(--color-bg-secondary)', borderTop: '1px solid var(--border-subtle)', borderBottom: '1px solid var(--border-subtle)' }}>
        <div className="container">
          <div style={{ maxWidth: '650px', marginBottom: '4rem' }}>
            <span className="eyebrow">The Studio Advantage</span>
            <h2 style={{ fontSize: 'var(--text-3xl)' }}>
              Built around your business. Designed for your audience.
            </h2>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
              gap: '2rem',
            }}
          >
            {[
              { title: 'Purpose-Driven Design', desc: 'Every layout decision is made to support your brand messaging and conversion goals.' },
              { title: 'Responsive Development', desc: 'Flawless performance across all devices—mobile phones, tablets, laptops, and desktops.' },
              { title: 'Modern Visual Experiences', desc: 'Clean typography, sophisticated contrast, and futuristic styling that elevate your brand.' },
              { title: 'Direct Communication', desc: 'Work directly with the developer and designer building your digital asset.' },
            ].map((item, idx) => (
              <div
                key={idx}
                style={{
                  backgroundColor: 'var(--color-bg-primary)',
                  padding: '2rem',
                  borderRadius: 'var(--radius-md)',
                  border: '1px solid var(--border-subtle)',
                }}
              >
                <div style={{ color: 'var(--color-accent)', fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: '1.25rem', marginBottom: '0.75rem' }}>
                  0{idx + 1}.
                </div>
                <h3 style={{ fontSize: '1.1rem', marginBottom: '0.75rem' }}>{item.title}</h3>
                <p className="text-muted" style={{ fontSize: 'var(--text-sm)', lineHeight: 1.6 }}>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 6: SELECTED WORK (PORTFOLIO PREVIEW) */}
      <section className="section">
        <div className="container">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '4rem', flexWrap: 'wrap', gap: '1.5rem' }}>
            <div>
              <span className="eyebrow">Selected Work</span>
              <h2 style={{ fontSize: 'var(--text-3xl)' }}>Demonstration projects.</h2>
            </div>
            <Button to="/portfolio" variant="outline" size="sm">
              View All Portfolio →
            </Button>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
              gap: '2rem',
            }}
          >
            {portfolioProjects.map((proj, idx) => (
              <div
                key={idx}
                style={{
                  backgroundColor: 'var(--color-bg-secondary)',
                  border: '1px solid var(--border-subtle)',
                  borderRadius: 'var(--radius-md)',
                  overflow: 'hidden',
                  display: 'flex',
                  flexDirection: 'column',
                }}
              >
                {/* Visual placeholder box */}
                <div
                  style={{
                    height: '220px',
                    backgroundColor: '#191919',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    borderBottom: '1px solid var(--border-subtle)',
                    position: 'relative',
                  }}
                >
                  <span
                    style={{
                      position: 'absolute',
                      top: '1rem',
                      right: '1rem',
                      backgroundColor: 'rgba(183, 243, 74, 0.15)',
                      color: 'var(--color-accent)',
                      fontSize: 'var(--text-xs)',
                      fontFamily: 'var(--font-heading)',
                      fontWeight: 600,
                      padding: '0.35rem 0.75rem',
                      borderRadius: 'var(--radius-sm)',
                      textTransform: 'uppercase',
                      letterSpacing: '0.08em',
                    }}
                  >
                    {proj.tag}
                  </span>
                  <Layers size={40} className="text-muted" style={{ opacity: 0.4 }} />
                </div>

                <div style={{ padding: '2rem', display: 'flex', flexDirection: 'column', flex: 1, justifyContent: 'space-between' }}>
                  <div>
                    <span style={{ fontSize: 'var(--text-xs)', textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--color-accent)', display: 'block', marginBottom: '0.5rem' }}>
                      {proj.category}
                    </span>
                    <h3 style={{ fontSize: '1.35rem', marginBottom: '0.75rem' }}>{proj.title}</h3>
                    <p className="text-muted" style={{ fontSize: 'var(--text-sm)', lineHeight: 1.6, marginBottom: '1.5rem' }}>
                      {proj.description}
                    </p>
                  </div>
                  <Button to="/portfolio" variant="outline" size="sm">
                    View Case Study
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 7: HOW WE WORK */}
      <section className="section" style={{ backgroundColor: 'var(--color-bg-secondary)', borderTop: '1px solid var(--border-subtle)' }}>
        <div className="container">
          <div style={{ maxWidth: '650px', marginBottom: '4rem' }}>
            <span className="eyebrow">Studio Workflow</span>
            <h2 style={{ fontSize: 'var(--text-3xl)' }}>How we bring your project to life.</h2>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
              gap: '2rem',
            }}
          >
            {workSteps.map((step, idx) => (
              <div
                key={idx}
                style={{
                  backgroundColor: 'var(--color-bg-primary)',
                  padding: '2.5rem 2rem',
                  borderRadius: 'var(--radius-md)',
                  border: '1px solid var(--border-subtle)',
                  position: 'relative',
                }}
              >
                <div
                  style={{
                    fontFamily: 'var(--font-heading)',
                    fontSize: '2.5rem',
                    fontWeight: 700,
                    color: 'var(--color-accent)',
                    opacity: 0.8,
                    marginBottom: '1rem',
                  }}
                >
                  {step.number}
                </div>
                <h3 style={{ fontSize: '1.15rem', marginBottom: '0.75rem' }}>{step.title}</h3>
                <p className="text-muted" style={{ fontSize: 'var(--text-sm)', lineHeight: 1.6 }}>{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 8: FINAL CTA */}
      <section
        className="section"
        style={{
          textAlign: 'center',
          position: 'relative',
          overflow: 'hidden',
          backgroundColor: 'var(--color-bg-primary)',
          borderTop: '1px solid var(--border-subtle)',
        }}
      >
        <div className="container" style={{ maxWidth: '720px' }}>
          <span className="eyebrow">Ready for Launch</span>
          <h2 style={{ fontSize: 'var(--text-3xl)', marginBottom: '1.25rem' }}>
            Ready to build something different?
          </h2>
          <p className="text-muted" style={{ fontSize: 'var(--text-lg)', marginBottom: '2.5rem', lineHeight: 1.7 }}>
            Let's turn your idea into a digital experience that represents your business and drives real results.
          </p>
          <Button to="/get-quote" variant="primary" size="lg" icon={ArrowRight}>
            Let's Start Your Project
          </Button>
        </div>
      </section>
    </div>
  );
}