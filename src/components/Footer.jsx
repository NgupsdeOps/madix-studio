import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin } from 'lucide-react';
import BrandLogo from './BrandLogo';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer
      style={{
        backgroundColor: 'var(--color-bg-secondary)',
        borderTop: '1px solid var(--border-subtle)',
        paddingBlock: '5rem 3rem',
        marginTop: 'auto',
      }}
    >
      <div className="container">
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
            gap: '3rem',
            marginBottom: '4rem',
          }}
        >
          {/* Column 1: Brand Info */}
          <div>
            <Link to="/" style={{ display: 'inline-block', marginBottom: '1.25rem' }}>
              <BrandLogo variant="full" theme="dark" size="md" />
            </Link>
            <p
              style={{
                fontFamily: 'var(--font-heading)',
                fontSize: 'var(--text-xs)',
                letterSpacing: '0.14em',
                textTransform: 'uppercase',
                color: 'var(--color-accent)',
                marginBottom: '1rem',
              }}
            >
              Build. Innovate. Grow.
            </p>
            <p
              className="text-muted"
              style={{ fontSize: 'var(--text-sm)', maxWidth: '32ch', lineHeight: 1.7 }}
            >
              We design and develop modern, responsive websites that help South African and international businesses stand out and grow online.
            </p>
          </div>

          {/* Column 2: Navigation Links */}
          <div>
            <h4
              style={{
                fontFamily: 'var(--font-heading)',
                fontSize: 'var(--text-sm)',
                textTransform: 'uppercase',
                letterSpacing: '0.1em',
                marginBottom: '1.5rem',
                color: 'var(--color-text-primary)',
              }}
            >
              Navigation
            </h4>
            <ul style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <li>
                <Link to="/" className="text-muted" style={{ transition: 'color var(--transition-fast)' }}>
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-muted" style={{ transition: 'color var(--transition-fast)' }}>
                  About Studio
                </Link>
              </li>
              <li>
                <Link to="/services" className="text-muted" style={{ transition: 'color var(--transition-fast)' }}>
                  Services
                </Link>
              </li>
              <li>
                <Link to="/portfolio" className="text-muted" style={{ transition: 'color var(--transition-fast)' }}>
                  Our Work
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-muted" style={{ transition: 'color var(--transition-fast)' }}>
                  Contact Us
                </Link>
              </li>
              <li>
                <Link to="/get-quote" className="text-accent" style={{ fontWeight: 600 }}>
                  Get a Quote →
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Services */}
          <div>
            <h4
              style={{
                fontFamily: 'var(--font-heading)',
                fontSize: 'var(--text-sm)',
                textTransform: 'uppercase',
                letterSpacing: '0.1em',
                marginBottom: '1.5rem',
                color: 'var(--color-text-primary)',
              }}
            >
              Expertise
            </h4>
            <ul style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <li>
                <Link to="/services" className="text-muted">Business Websites</Link>
              </li>
              <li>
                <Link to="/services" className="text-muted">E-commerce Stores</Link>
              </li>
              <li>
                <Link to="/services" className="text-muted">Portfolio Websites</Link>
              </li>
              <li>
                <Link to="/services" className="text-muted">Website Redesigns</Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Contact & Location */}
          <div>
            <h4
              style={{
                fontFamily: 'var(--font-heading)',
                fontSize: 'var(--text-sm)',
                textTransform: 'uppercase',
                letterSpacing: '0.1em',
                marginBottom: '1.5rem',
                color: 'var(--color-text-primary)',
              }}
            >
              Direct Studio
            </h4>
            <ul style={{ display: 'flex', flexDirection: 'column', gap: '1rem', fontSize: 'var(--text-sm)' }}>
              <li>
                <a
                  href="mailto:madixstudio@gmail.com"
                  style={{ display: 'inline-flex', alignItems: 'center', gap: '0.6rem' }}
                  className="text-muted"
                >
                  <Mail size={16} className="text-accent" />
                  madixstudio@gmail.com
                </a>
              </li>
              <li>
                <a
                  href="tel:+27637794062"
                  style={{ display: 'inline-flex', alignItems: 'center', gap: '0.6rem' }}
                  className="text-muted"
                >
                  <Phone size={16} className="text-accent" />
                  063 779 4062
                </a>
              </li>
              <li style={{ display: 'flex', alignItems: 'flex-start', gap: '0.6rem' }} className="text-muted">
                <MapPin size={16} className="text-accent" style={{ marginTop: '3px', flexShrink: 0 }} />
                Johannesburg South, Gauteng, South Africa
              </li>
            </ul>

            {/* Social Links (Clean Vector SVGs) */}
            <div style={{ display: 'flex', gap: '0.85rem', marginTop: '1.5rem' }}>
              <a
                href="https://www.instagram.com/madixstudio?hvrq=aml0OHZjY3p6aXU2&utm_source=qr"
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  width: '38px',
                  height: '38px',
                  borderRadius: 'var(--radius-sm)',
                  backgroundColor: 'var(--color-bg-primary)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'var(--color-text-primary)',
                  border: '1px solid var(--border-subtle)',
                  transition: 'border-color var(--transition-fast), color var(--transition-fast)',
                }}
                aria-label="Instagram"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
              </a>

              <a
                href="https://www.tiktok.com/@madixstudio?_r=1&_t=ZS-9BVi3P7PdkD"
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  width: '38px',
                  height: '38px',
                  borderRadius: 'var(--radius-sm)',
                  backgroundColor: 'var(--color-bg-primary)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'var(--color-text-primary)',
                  border: '1px solid var(--border-subtle)',
                  transition: 'border-color var(--transition-fast), color var(--transition-fast)',
                }}
                aria-label="TikTok"
              >
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
                </svg>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar: Legal & Copyright */}
        <div
          style={{
            paddingTop: '2rem',
            borderTop: '1px solid var(--border-subtle)',
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '1rem',
            fontSize: 'var(--text-xs)',
          }}
          className="text-muted"
        >
          <p>© {currentYear} MADIX Studio. All rights reserved.</p>
          <div style={{ display: 'flex', gap: '1.5rem' }}>
            <Link to="/privacy" style={{ transition: 'color var(--transition-fast)' }}>
              Privacy Policy
            </Link>
            <Link to="/terms" style={{ transition: 'color var(--transition-fast)' }}>
              Terms &amp; Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}