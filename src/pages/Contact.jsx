import { useState } from 'react';
import { Link } from 'react-router-dom';
import { submitContactForm } from '../services/api';

export default function Contact() {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    subject: 'General Enquiry',
    message: '',
  });

  const [status, setStatus] = useState({
    submitting: false,
    submitted: false,
    error: '',
  });

 function handleChange(e) {
  const { name, value, type, checked } = e.target;
  setFormData((prev) => ({
    ...prev,
    [name]: type === 'checkbox' ? checked : value,
  }));
}

  async function handleSubmit(e) {
    e.preventDefault();
    setStatus({ submitting: true, submitted: false, error: '' });

    try {
      await submitContactForm(formData);
      setStatus({ submitting: false, submitted: true, error: '' });
    } catch (err) {
      setStatus({
        submitting: false,
        submitted: false,
        error:
          err?.message ||
          'We could not send your message right now. Please try again or email madixstudio@gmail.com.',
      });
    }
  }

  return (
    <main className="contact-page">
      <section className="blog-hero">
        <div className="container">
          <p className="eyebrow">CONTACT MADIX STUDIO</p>
          <h1>Let&apos;s talk about your website or digital project.</h1>
          <p className="blog-hero-subtitle">
            Have a question about services, timelines, or ongoing support? Send
            us a message below and we will reply within one business day.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="quote-layout-grid">
            <div className="quote-form-card">
              {status.submitted ? (
                <div className="quote-success-box">
                  <p className="eyebrow">MESSAGE SENT</p>
                  <h2>Thanks for reaching out, {formData.fullName}.</h2>
                  <p>
                    We have received your message regarding{' '}
                    <strong>{formData.subject}</strong> and sent a confirmation
                    copy to <strong>{formData.email}</strong>.
                  </p>
                  <p>
                    We will get back to you from{' '}
                    <strong>madixstudio@gmail.com</strong> within one business
                    day.
                  </p>
                  <div className="hero-actions">
                    <Link to="/get-quote" className="btn btn-primary">
                      Request a Project Quote
                    </Link>
                    <button
                      type="button"
                      className="btn btn-secondary"
                      onClick={() => {
                        setFormData({
                          fullName: '',
                          email: '',
                          phone: '',
                          subject: 'General Enquiry',
                          message: '',
                          privacyConsent: false,
                        });
                        setStatus({
                          submitting: false,
                          submitted: false,
                          error: '',
                        });
                      }}
                    >
                      Send Another Message
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="quote-form">
                  <h2>Send a Direct Message</h2>
                  <p className="quote-form-intro">
                    If you already know what you want to build and want an
                    itemised estimate, you can also use our{' '}
                    <Link to="/get-quote" className="blog-read-link">
                      Get a Quote
                    </Link>{' '}
                    page.
                  </p>

                  {status.error && (
                    <div className="quote-error-banner" role="alert">
                      {status.error}
                    </div>
                  )}

                  <div className="quote-fields-row">
                    <div className="form-group">
                      <label htmlFor="fullName">Your Name *</label>
                      <input
                        id="fullName"
                        name="fullName"
                        type="text"
                        required
                        placeholder="e.g. Lerato Khumalo"
                        value={formData.fullName}
                        onChange={handleChange}
                      />
                    </div>

                    <div className="form-group">
                      <label htmlFor="email">Email Address *</label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        required
                        placeholder="you@company.co.za"
                        value={formData.email}
                        onChange={handleChange}
                      />
                    </div>
                  </div>

                  <div className="quote-fields-row">
                    <div className="form-group">
                      <label htmlFor="phone">Phone / WhatsApp Number</label>
                      <input
                        id="phone"
                        name="phone"
                        type="tel"
                        placeholder="e.g. 071 234 5678"
                        value={formData.phone}
                        onChange={handleChange}
                      />
                    </div>

                    <div className="form-group">
                      <label htmlFor="subject">Topic</label>
                      <select
                        id="subject"
                        name="subject"
                        value={formData.subject}
                        onChange={handleChange}
                      >
                        <option value="General Enquiry">General Enquiry</option>
                        <option value="New Website or Web App">
                          New Website or Web App
                        </option>
                        <option value="AI Chatbot or Workflow Assistant">
                          AI Chatbot or Workflow Assistant
                        </option>
                        <option value="Website Maintenance & Support">
                          Website Maintenance &amp; Support
                        </option>
                        <option value="Billing or Policy Question">
                          Billing or Policy Question
                        </option>
                      </select>
                    </div>
                  </div>

                  <div className="form-group">
                    <label htmlFor="message">Message *</label>
                    <textarea
                      id="message"
                      name="message"
                      rows={5}
                      required
                      placeholder="Tell us how we can help..."
                      value={formData.message}
                      onChange={handleChange}
                    />
                  </div>

                  <div className="form-group form-checkbox-group">
  <label className="checkbox-label">
    <input
      type="checkbox"
      name="privacyConsent"
      required
      checked={formData.privacyConsent}
      onChange={handleChange}
    />
    <span>
      I agree to MADIX Studio processing my details in line with the{' '}
      <Link to="/privacy-policy" className="blog-read-link">
        Privacy Policy
      </Link>
      . *
    </span>
  </label>
</div>

                  <button
                    type="submit"
                    className="btn btn-primary"
                    disabled={status.submitting}
                  >
                    {status.submitting ? 'Sending Message...' : 'Send Message →'}
                  </button>
                </form>
              )}
            </div>

            <aside className="quote-sidebar">
              <div className="highlight-card">
                <strong>Studio Details</strong>
                <p>
                  <strong>Address:</strong>
                
                  Johannesburg South, South Africa
                </p>
                <p>
                  <strong>Email:</strong>
                  <br />
                  madixstudio@gmail.com
                </p>
              </div>

              <div className="highlight-card">
                <strong>Operating Hours (SAST)</strong>
                <p>
                  <strong>Mon – Thu:</strong> 8:30 AM – 4:30 PM
                  <br />
                  <strong>Friday:</strong> 8:30 AM – 1:30 PM
                  <br />
                  <strong>Weekends &amp; Public Holidays:</strong> Closed
                </p>
              </div>

              <div className="highlight-card">
                <strong>Ready for a fixed price?</strong>
                <p>
                  Share your pages, features, and timeline to receive a written
                  ZAR quote before work starts.
                </p>
                <div className="hero-actions">
                  <Link to="/get-quote" className="btn btn-secondary">
                    Get a Quote →
                  </Link>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </main>
  );
}