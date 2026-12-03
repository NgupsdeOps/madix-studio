import React from 'react';
import { ArrowRight, Compass, Target, Eye, Sparkles, Shield, Users, TrendingUp, Award, Layers } from 'lucide-react';
import Button from '../components/Button';

export default function About() {
  const values = [
    {
      icon: Sparkles,
      title: 'Creativity',
      description: 'Crafting distinctive, original digital experiences tailored to your brand rather than relying on generic templates.',
    },
    {
      icon: Award,
      title: 'Quality',
      description: 'Writing clean, maintainable code and designing responsive interfaces built to perform reliably across every screen.',
    },
    {
      icon: Layers,
      title: 'Innovation',
      description: 'Combining modern frontend architecture with forward-thinking UI/UX design to keep your business ahead.',
    },
    {
      icon: Shield,
      title: 'Transparency',
      description: 'Clear communication, realistic timelines, and honest project scoping from initial discovery through to launch.',
    },
    {
      icon: Users,
      title: 'Collaboration',
      description: 'Working closely alongside you throughout the process so your vision and business goals guide every decision.',
    },
    {
      icon: TrendingUp,
      title: 'Continuous Improvement',
      description: 'Constantly refining our technical craft, design systems, and workflows to deliver stronger results.',
    },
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
          <span className="eyebrow">About MADIX Studio</span>
          <h1
            style={{
              fontSize: 'var(--text-hero)',
              maxWidth: '18ch',
              marginBottom: '1.5rem',
              textTransform: 'uppercase',
            }}
          >
            More than a website.{' '}
            <span className="text-accent">A better digital experience.</span>
          </h1>
          <p
            className="text-muted"
            style={{
              fontSize: 'var(--text-lg)',
              maxWidth: '60ch',
              lineHeight: 1.75,
            }}
          >
            MADIX Studio is a website design and development brand based in Johannesburg South, South Africa, focused on creating modern, functional and visually distinctive websites for businesses and individuals locally and internationally.
          </p>
        </div>
      </section>

      {/* OUR STORY SECTION */}
      <section className="section">
        <div className="container">
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
              gap: '4rem',
              alignItems: 'center',
            }}
          >
            <div>
              <span className="eyebrow">Our Story</span>
              <h2 style={{ fontSize: 'var(--text-3xl)', marginBottom: '1.5rem' }}>
                Built around ambition and digital craft.
              </h2>
              <p
                className="text-muted"
                style={{ fontSize: 'var(--text-base)', lineHeight: 1.8, marginBottom: '1.25rem' }}
              >
                MADIX Studio was built around a simple belief: every business deserves a digital presence that reflects its ambition. Too often, growing companies and independent professionals are held back by outdated, slow, or generic websites that fail to communicate their true value.
              </p>
              <p
                className="text-muted"
                style={{ fontSize: 'var(--text-base)', lineHeight: 1.8, marginBottom: '1.25rem' }}
              >
                We bring creativity and technology together to create websites that communicate clearly, deliver useful experiences and help brands establish themselves online with confidence.
              </p>
              <p
                style={{
                  fontFamily: 'var(--font-heading)',
                  fontSize: 'var(--text-lg)',
                  fontWeight: 600,
                  color: 'var(--color-text-primary)',
                  borderLeft: '3px solid var(--color-accent)',
                  paddingLeft: '1.25rem',
                  marginTop: '2rem',
                }}
              >
                "We don't just build websites. We build digital experiences that move businesses forward."
              </p>
            </div>

            {/* Architectural Brand Pillar Card */}
            <div
              style={{
                backgroundColor: 'var(--color-bg-secondary)',
                border: '1px solid var(--border-subtle)',
                borderRadius: 'var(--radius-md)',
                padding: '3rem 2.5rem',
                position: 'relative',
              }}
            >
              <div
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  width: '48px',
                  height: '48px',
                  backgroundColor: 'rgba(183, 243, 74, 0.12)',
                  color: 'var(--color-accent)',
                  borderRadius: 'var(--radius-sm)',
                  marginBottom: '1.5rem',
                }}
              >
                <Compass size={24} />
              </div>
              <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>
                Build. Innovate. Grow.
              </h3>
              <p className="text-muted" style={{ fontSize: 'var(--text-sm)', lineHeight: 1.75, marginBottom: '2rem' }}>
                Operating from Johannesburg South, we partner with start-ups, SMEs, established companies, and individual professionals across South Africa and global markets to turn ideas into scalable web platforms.
              </p>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: '1fr 1fr',
                  gap: '1.25rem',
                  paddingTop: '1.5rem',
                  borderTop: '1px solid var(--border-subtle)',
                }}
              >
                <div>
                  <p style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, color: 'var(--color-accent)', fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                    Location
                  </p>
                  <p className="text-muted" style={{ fontSize: 'var(--text-sm)', marginTop: '0.25rem' }}>
                    Johannesburg South, SA
                  </p>
                </div>
                <div>
                  <p style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, color: 'var(--color-accent)', fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                    Reach
                  </p>
                  <p className="text-muted" style={{ fontSize: 'var(--text-sm)', marginTop: '0.25rem' }}>
                    Local &amp; International
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* MISSION & VISION SECTION */}
      <section
        className="section"
        style={{
          backgroundColor: 'var(--color-bg-secondary)',
          borderTop: '1px solid var(--border-subtle)',
          borderBottom: '1px solid var(--border-subtle)',
        }}
      >
        <div className="container">
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
              gap: '2rem',
            }}
          >
            {/* Mission */}
            <div
              style={{
                backgroundColor: 'var(--color-bg-primary)',
                border: '1px solid var(--border-subtle)',
                borderRadius: 'var(--radius-md)',
                padding: '3rem 2.5rem',
              }}
            >
              <div
                style={{
                  width: '44px',
                  height: '44px',
                  borderRadius: 'var(--radius-sm)',
                  backgroundColor: 'rgba(183, 243, 74, 0.12)',
                  color: 'var(--color-accent)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginBottom: '1.5rem',
                }}
              >
                <Target size={22} />
              </div>
              <span className="eyebrow" style={{ marginBottom: '0.5rem' }}>Our Mission</span>
              <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>
                Empowering Digital Identities
              </h3>
              <p className="text-muted" style={{ fontSize: 'var(--text-base)', lineHeight: 1.75 }}>
                To help businesses and individuals build stronger online identities through thoughtful website design and development.
              </p>
            </div>

            {/* Vision */}
            <div
              style={{
                backgroundColor: 'var(--color-bg-primary)',
                border: '1px solid var(--border-subtle)',
                borderRadius: 'var(--radius-md)',
                padding: '3rem 2.5rem',
              }}
            >
              <div
                style={{
                  width: '44px',
                  height: '44px',
                  borderRadius: 'var(--radius-sm)',
                  backgroundColor: 'rgba(183, 243, 74, 0.12)',
                  color: 'var(--color-accent)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginBottom: '1.5rem',
                }}
              >
                <Eye size={22} />
              </div>
              <span className="eyebrow" style={{ marginBottom: '0.5rem' }}>Our Vision</span>
              <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>
                Recognised Digital Craft
              </h3>
              <p className="text-muted" style={{ fontSize: 'var(--text-base)', lineHeight: 1.75 }}>
                To grow into a recognised digital studio delivering distinctive and meaningful digital experiences to clients locally and internationally.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* OUR VALUES SECTION */}
      <section className="section">
        <div className="container">
          <div style={{ maxWidth: '640px', marginBottom: '4rem' }}>
            <span className="eyebrow">Core Principles</span>
            <h2 style={{ fontSize: 'var(--text-3xl)', marginBottom: '1rem' }}>
              The values behind every project.
            </h2>
            <p className="text-muted" style={{ fontSize: 'var(--text-base)', lineHeight: 1.7 }}>
              Every website we design and engineer is guided by six foundational commitments to our clients.
            </p>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
              gap: '1.75rem',
            }}
          >
            {values.map((item, idx) => {
              const IconComp = item.icon;
              return (
                <div
                  key={idx}
                  style={{
                    backgroundColor: 'var(--color-bg-secondary)',
                    border: '1px solid var(--border-subtle)',
                    borderRadius: 'var(--radius-md)',
                    padding: '2.25rem 2rem',
                    transition: 'border-color var(--transition-fast), transform var(--transition-fast)',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = 'var(--border-accent)';
                    e.currentTarget.style.transform = 'translateY(-3px)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = 'var(--border-subtle)';
                    e.currentTarget.style.transform = 'translateY(0)';
                  }}
                >
                  <div
                    style={{
                      width: '42px',
                      height: '42px',
                      backgroundColor: 'var(--color-bg-primary)',
                      border: '1px solid var(--border-subtle)',
                      borderRadius: 'var(--radius-sm)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: 'var(--color-accent)',
                      marginBottom: '1.25rem',
                    }}
                  >
                    <IconComp size={20} />
                  </div>
                  <h3 style={{ fontSize: '1.2rem', marginBottom: '0.75rem' }}>{item.title}</h3>
                  <p className="text-muted" style={{ fontSize: 'var(--text-sm)', lineHeight: 1.65 }}>
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section
        className="section bg-tech-grid"
        style={{
          borderTop: '1px solid var(--border-subtle)',
          textAlign: 'center',
        }}
      >
        <div className="container" style={{ maxWidth: '720px' }}>
          <span className="eyebrow">Work With Us</span>
          <h2 style={{ fontSize: 'var(--text-3xl)', marginBottom: '1.25rem' }}>
            Ready to elevate your online presence?
          </h2>
          <p className="text-muted" style={{ fontSize: 'var(--text-lg)', marginBottom: '2.5rem', lineHeight: 1.7 }}>
            Tell us about your business goals and let's craft a custom website built for growth.
          </p>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', flexWrap: 'wrap' }}>
            <Button to="/get-quote" variant="primary" size="lg" icon={ArrowRight}>
              Request a Quote
            </Button>
            <Button to="/services" variant="outline" size="lg">
              Explore Services
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}