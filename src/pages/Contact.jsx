import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle2, AlertCircle } from 'lucide-react';
import Button from '../components/Button';
import { submitContactForm } from '../services/api';

export default function Contact() {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    subject: '',
    message: '',
    privacyConsent: false,
  });

  const [status, setStatus] = useState({ submitting: false, success: false, error: '' });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.privacyConsent) {
      setStatus({ submitting: false, success: false, error: 'Please accept the privacy consent to proceed.' });
      return;
    }

    setStatus({ submitting: true, success: false, error: '' });

    try {
      await submitContactForm(formData);
      setStatus({
        submitting: false,
        success: true,
        error: '',
      });
      setFormData({
        fullName: '',
        email: '',
        subject: '',
        message: '',
        privacyConsent: false,
      });
    } catch (err) {
      setStatus({
        submitting: false,
        success: false,
        error: err.message || 'Failed to send message. Please try again.',
      });
    }
  };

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
          <span className="eyebrow">Get in Touch</span>
          <h1
            style={{
              fontSize: 'var(--text-hero)',
              maxWidth: '18ch',
              marginBottom: '1.5rem',
              textTransform: 'uppercase',
            }}
          >
            Let's start <span className="text-accent">a conversation.</span>
          </h1>
          <p
            className="text-muted"
            style={{
              fontSize: 'var(--text-lg)',
              maxWidth: '60ch',
              lineHeight: 1.75,
            }}
          >
            Have a question, an idea or a project in mind? Reach out to MADIX Studio directly or send us a message below.
          </p>
        </div>
      </section>

      {/* MAIN CONTENT GRID */}
      <section className="section">
        <div className="container">
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
              gap: '4rem',
              alignItems: 'flex-start',
            }}
          >
            {/* COLUMN 1: DIRECT CONTACT INFO */}
            <div>
              <span className="eyebrow" style={{ marginBottom: '0.75rem' }}>Direct Channels</span>
              <h2 style={{ fontSize: 'var(--text-2xl)', marginBottom: '1.5rem' }}>
                We're here to help.
              </h2>
              <p className="text-muted" style={{ fontSize: 'var(--text-base)', lineHeight: 1.75, marginBottom: '2.5rem' }}>
                Whether you need a brand-new website, an e-commerce store, or a redesign, our studio is ready to discuss your requirements.
              </p>

              <ul style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', marginBottom: '2.5rem' }}>
                <li>
                  <a
                    href="mailto:madixstudio@gmail.com"
                    style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}
                    className="text-muted"
                  >
                    <div
                      style={{
                        width: '44px',
                        height: '44px',
                        borderRadius: 'var(--radius-sm)',
                        backgroundColor: 'var(--color-bg-secondary)',
                        border: '1px solid var(--border-subtle)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: 'var(--color-accent)',
                        flexShrink: 0,
                      }}
                    >
                      <Mail size={20} />
                    </div>
                    <div>
                      <p style={{ fontFamily: 'var(--font-heading)', fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--color-text-primary)' }}>Email Us</p>
                      <p style={{ fontSize: 'var(--text-sm)' }}>madixstudio@gmail.com</p>
                    </div>
                  </a>
                </li>

                <li>
                  <a
                    href="tel:+27637794062"
                    style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}
                    className="text-muted"
                  >
                    <div
                      style={{
                        width: '44px',
                        height: '44px',
                        borderRadius: 'var(--radius-sm)',
                        backgroundColor: 'var(--color-bg-secondary)',
                        border: '1px solid var(--border-subtle)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: 'var(--color-accent)',
                        flexShrink: 0,
                      }}
                    >
                      <Phone size={20} />
                    </div>
                    <div>
                      <p style={{ fontFamily: 'var(--font-heading)', fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--color-text-primary)' }}>Call / WhatsApp</p>
                      <p style={{ fontSize: 'var(--text-sm)' }}>063 779 4062</p>
                    </div>
                  </a>
                </li>

                <li>
                  <div style={{ display: 'flex', alignItems: 'flex-start', gap: '1rem' }} className="text-muted">
                    <div
                      style={{
                        width: '44px',
                        height: '44px',
                        borderRadius: 'var(--radius-sm)',
                        backgroundColor: 'var(--color-bg-secondary)',
                        border: '1px solid var(--border-subtle)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: 'var(--color-accent)',
                        flexShrink: 0,
                        marginTop: '2px',
                      }}
                    >
                      <MapPin size={20} />
                    </div>
                    <div>
                      <p style={{ fontFamily: 'var(--font-heading)', fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--color-text-primary)' }}>Location</p>
                      <p style={{ fontSize: 'var(--text-sm)' }}>Johannesburg South, Gauteng, South Africa</p>
                    </div>
                  </div>
                </li>
              </ul>

              {/* WHATSAPP DIRECT ACTION BUTTON */}
              <div style={{ marginBottom: '2rem' }}>
                <a
                  href="https://wa.me/27637794062"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '0.6rem',
                    width: '100%',
                    padding: '0.9rem 1.5rem',
                    backgroundColor: '#25D366',
                    color: '#101010',
                    fontFamily: 'var(--font-heading)',
                    fontSize: 'var(--text-xs)',
                    fontWeight: 700,
                    textTransform: 'uppercase',
                    letterSpacing: '0.06em',
                    borderRadius: 'var(--radius-sm)',
                    transition: 'opacity var(--transition-fast)',
                  }}
                >
                  Chat Instantly on WhatsApp (+27 63 779 4062)
                </a>
              </div>

              {/* SOCIAL MEDIA LINKS */}
              <div>
                <p style={{ fontFamily: 'var(--font-heading)', fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '0.85rem' }}>
                  Follow Studio Updates
                </p>
                <div style={{ display: 'flex', gap: '1rem' }}>
                  <a
                    href="https://www.instagram.com/madixstudio?hvrq=aml0OHZjY3p6aXU2&utm_source=qr"
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.5rem',
                      padding: '0.5rem 1rem',
                      backgroundColor: 'var(--color-bg-secondary)',
                      border: '1px solid var(--border-subtle)',
                      borderRadius: 'var(--radius-sm)',
                      fontSize: 'var(--text-xs)',
                      fontFamily: 'var(--font-heading)',
                    }}
                    className="text-muted"
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ color: 'var(--color-accent)' }}>
                      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                    </svg>
                    Instagram
                  </a>
                  <a
                    href="https://www.tiktok.com/@madixstudio?_r=1&_t=ZS-9BVi3P7PdkD"
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.5rem',
                      padding: '0.5rem 1rem',
                      backgroundColor: 'var(--color-bg-secondary)',
                      border: '1px solid var(--border-subtle)',
                      borderRadius: 'var(--radius-sm)',
                      fontSize: 'var(--text-xs)',
                      fontFamily: 'var(--font-heading)',
                    }}
                    className="text-muted"
                  >
                    <span style={{ fontWeight: 700, color: 'var(--color-accent)' }}>TK</span>
                    TikTok
                  </a>
                </div>
              </div>
            </div>

            {/* COLUMN 2: CONTACT FORM */}
            <div
              style={{
                backgroundColor: 'var(--color-bg-secondary)',
                border: '1px solid var(--border-subtle)',
                borderRadius: 'var(--radius-md)',
                padding: '2.5rem',
              }}
            >
              <h3 style={{ fontSize: '1.25rem', marginBottom: '1.5rem' }}>
                Send a Message
              </h3>

              {successMessageBanner(status)}

              <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                <div>
                  <label htmlFor="fullName" style={{ display: 'block', fontSize: 'var(--text-xs)', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '0.5rem' }}>
                    Full Name *
                  </label>
                  <input
                    type="text"
                    id="fullName"
                    name="fullName"
                    required
                    value={formData.fullName}
                    onChange={handleChange}
                    placeholder="Lwane Maditsi"
                    style={inputStyle}
                  />
                </div>

                <div>
                  <label htmlFor="email" style={{ display: 'block', fontSize: 'var(--text-xs)', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '0.5rem' }}>
                    Email Address *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="name@business.com"
                    style={inputStyle}
                  />
                </div>

                <div>
                  <label htmlFor="subject" style={{ display: 'block', fontSize: 'var(--text-xs)', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '0.5rem' }}>
                    Subject *
                  </label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    required
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder="Website redesign enquiry"
                    style={inputStyle}
                  />
                </div>

                <div>
                  <label htmlFor="message" style={{ display: 'block', fontSize: 'var(--text-xs)', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '0.5rem' }}>
                    Message *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={5}
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Tell us about your project or enquiry..."
                    style={{ ...inputStyle, resize: 'vertical' }}
                  />
                </div>

                <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem', marginTop: '0.25rem' }}>
                  <input
                    type="checkbox"
                    id="privacyConsent"
                    name="privacyConsent"
                    checked={formData.privacyConsent}
                    onChange={handleChange}
                    style={{ marginTop: '3px', accentColor: 'var(--color-accent)', width: '16px', height: '16px', cursor: 'pointer' }}
                  />
                  <label htmlFor="privacyConsent" className="text-muted" style={{ fontSize: 'var(--text-xs)', lineHeight: 1.5 }}>
                    I agree to allow MADIX Studio to process my contact details in accordance with privacy guidelines for the purpose of responding to this enquiry.
                  </label>
                </div>

                <Button
                  type="submit"
                  variant="primary"
                  size="md"
                  icon={Send}
                  disabled={status.submitting}
                  style={{ width: '100%', marginTop: '0.5rem', justifyContent: 'center' }}
                >
                  {status.submitting ? 'Sending Message...' : 'Send Message'}
                </Button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

const inputStyle = {
  width: '100%',
  padding: '0.85rem 1rem',
  backgroundColor: 'var(--color-bg-primary)',
  border: '1px solid var(--border-subtle)',
  borderRadius: 'var(--radius-sm)',
  color: 'var(--color-text-primary)',
  fontSize: 'var(--text-sm)',
  transition: 'border-color var(--transition-fast)',
};

function successMessageBanner(status) {
  if (status.success) {
    return (
      <div style={{ backgroundColor: 'rgba(183, 243, 74, 0.12)', border: '1px solid var(--border-accent)', borderRadius: 'var(--radius-sm)', padding: '1rem 1.25rem', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
        <CheckCircle2 size={20} className="text-accent" style={{ flexShrink: 0 }} />
        <p style={{ fontSize: 'var(--text-sm)', color: 'var(--color-text-primary)' }}>
          Thank you! Your message has been received. We will get back to you shortly.
        </p>
      </div>
    );
  }
  if (status.error) {
    return (
      <div style={{ backgroundColor: 'rgba(239, 68, 68, 0.12)', border: '1px solid rgba(239, 68, 68, 0.4)', borderRadius: 'var(--radius-sm)', padding: '1rem 1.25rem', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
        <AlertCircle size={20} style={{ color: '#ef4444', flexShrink: 0 }} />
        <p style={{ fontSize: 'var(--text-sm)', color: '#f87171' }}>{status.error}</p>
      </div>
    );
  }
  return null;
}