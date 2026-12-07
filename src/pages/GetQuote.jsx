import { useState } from 'react';
import { Link } from 'react-router-dom';
import { submitQuoteRequest } from '../services/api';

const PROJECT_PACKAGES = [
  {
    id: 'starter-site',
    name: 'Starter Business Website',
    priceGuide: 'From R3,500',
    timeline: '5–10 business days',
    summary: 'Fast, responsive 1–5 page site built for local visibility, clear service pages, and direct enquiry forms.',
  },
  {
    id: 'growth-platform',
    name: 'Growth Website + CMS / Blog',
    priceGuide: 'From R6,500',
    timeline: '2–3 weeks',
    summary: 'Multi-page SME website with structured SEO/AEO content, portfolio case studies, and custom lead workflows.',
  },
  {
    id: 'custom-webapp',
    name: 'Custom Web Application',
    priceGuide: 'From R12,000',
    timeline: '3–6 weeks',
    summary: 'Full-stack React, Node.js, and MySQL application with booking systems, dashboards, or API integrations.',
  },
   {
    id: 'AI services',
    name: 'AI Chatbot or Workflow Assistant',
    priceGuide: 'From R4,000',
    timeline: '3–6 weeks',
    summary: 'AI Chatbot or Workflow Assistant.',
  },
];

export default function GetQuote() {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    companyName: '',
    serviceType: 'Starter Business Website (From R3,500)',
    budgetRange: 'R3,500 – R6,500',
    timeline: 'Within 2–4 weeks',
    projectDetails: '',
    privacyConsent: false,
  });

  const [status, setStatus] = useState({
    submitting: false,
    submitted: false,
    error: '',
  });

  function handleSelectPackage(pkg) {
    setFormData((prev) => ({
      ...prev,
      serviceType: `${pkg.name} (${pkg.priceGuide})`,
    }));
  }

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
      await submitQuoteRequest(formData);
      setStatus({ submitting: false, submitted: true, error: '' });
    } catch (err) {
      setStatus({
        submitting: false,
        submitted: false,
        error:
          err?.message ||
          'We could not submit your quote right now. Please try again or email madixstudio@gmail.com.',
      });
    }
  }

  return (
    <main className="quote-page">
      <section className="blog-hero">
        <div className="container">
          <p className="eyebrow">GET A FIXED-SCOPE QUOTE</p>
          <h1>Clear pricing before any build starts.</h1>
          <p className="blog-hero-subtitle">
            Tell us what your business needs. You will receive a written,
            itemised scope and timeline within one business day—no upfront
            checkout required.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="pillars-grid">
            {PROJECT_PACKAGES.map((pkg) => {
              const isSelected = formData.serviceType.startsWith(pkg.name);
              return (
                <div
                  key={pkg.id}
                  className={`pillar-card quote-tier-card ${isSelected ? 'is-selected' : ''}`}
                >
                  <div className="blog-card-top">
                    <span className="blog-pill">{pkg.priceGuide}</span>
                    <span className="blog-meta">{pkg.timeline}</span>
                  </div>
                  <h3>{pkg.name}</h3>
                  <p>{pkg.summary}</p>
                  <button
                    type="button"
                    className={`btn ${isSelected ? 'btn-primary' : 'btn-secondary'}`}
                    onClick={() => handleSelectPackage(pkg)}
                  >
                    {isSelected ? 'Selected Scope ✓' : 'Select This Scope'}
                  </button>
                </div>
              );
            })}
          </div>

          <div className="quote-layout-grid">
            <div className="quote-form-card">
              {status.submitted ? (
                <div className="quote-success-box">
                  <p className="eyebrow">QUOTE REQUEST RECEIVED</p>
                  <h2>Thank you, {formData.fullName}.</h2>
                  <p>
                    We have logged your project details for{' '}
                    <strong>{formData.serviceType}</strong> and sent a confirmation
                    copy to <strong>{formData.email}</strong>.
                  </p>
                  <p>
                    We will review your scope and reply from{' '}
                    <strong>madixstudio@gmail.com</strong> within one business day
                    with a fixed-price proposal and next steps.
                  </p>
                  <div className="hero-actions">
                    <Link to="/portfolio" className="btn btn-primary">
                      Explore Recent Work
                    </Link>
                    <button
                      type="button"
                      className="btn btn-secondary"
                      onClick={() =>
                        setStatus({ submitting: false, submitted: false, error: '' })
                      }
                    >
                      Submit Another Request
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="quote-form">
                  <h2>Project Details</h2>
                  <p className="quote-form-intro">
                    Share as much context as you have—pages needed, features, or
                    links to sites you like.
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
                        placeholder="e.g. Thabo Mokoena"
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
                      <label htmlFor="companyName">Business or Project Name</label>
                      <input
                        id="companyName"
                        name="companyName"
                        type="text"
                        placeholder="e.g. Kibler Park Logistics"
                        value={formData.companyName}
                        onChange={handleChange}
                      />
                    </div>
                  </div>

                  <div className="quote-fields-row">
                    <div className="form-group">
                      <label htmlFor="serviceType">Project Type *</label>
                      <select
                        id="serviceType"
                        name="serviceType"
                        value={formData.serviceType}
                        onChange={handleChange}
                      >
                        <option value="Starter Business Website (From R3,500)">
                          Starter Business Website (From R3,500)
                        </option>
                        <option value="Growth Website + CMS / Blog (From R6,500)">
                          Growth Website + CMS / Blog (From R6,500)
                        </option>
                        <option value="Custom Web Application (From R12,000)">
                          Custom Web Application (From R12,000)
                        </option>
                        <option value="Website Redesign & Speed / SEO Upgrade">
                          Website Redesign &amp; Speed / SEO Upgrade
                        </option>
                        <option value="AI Chatbot or Workflow Assistant">
  AI Chatbot or Workflow Assistant(From R4,000)
</option>
                      </select>
                    </div>

                    <div className="form-group">
                      <label htmlFor="budgetRange">Estimated Budget (ZAR)</label>
                      <select
                        id="budgetRange"
                        name="budgetRange"
                        value={formData.budgetRange}
                        onChange={handleChange}
                      >
                        <option value="R3,500 – R6,500">R3,500 – R6,500</option>
                        <option value="R6,500 – R12,000">R6,500 – R12,000</option>
                        <option value="R12,000 – R25,000">R12,000 – R25,000</option>
                        <option value="R25,000+">R25,000+</option>
                      </select>
                    </div>
                  </div>

                  <div className="form-group">
                    <label htmlFor="timeline">Target Launch Timeline</label>
                    <select
                      id="timeline"
                      name="timeline"
                      value={formData.timeline}
                      onChange={handleChange}
                    >
                      <option value="As soon as possible (1–2 weeks)">
                        As soon as possible (1–2 weeks)
                      </option>
                      <option value="Within 2–4 weeks">Within 2–4 weeks</option>
                      <option value="1–2 months">1–2 months</option>
                      <option value="Just planning / exploring options">
                        Just planning / exploring options
                      </option>
                    </select>
                  </div>

                  <div className="form-group">
                    <label htmlFor="projectDetails">
                      What would you like to build? *
                    </label>
                    <textarea
                      id="projectDetails"
                      name="projectDetails"
                      rows={5}
                      required
                      placeholder="Describe your business, the main pages or features you need (e.g. booking form, service catalogue, customer dashboard), and any goals you want the site to achieve."
                      value={formData.projectDetails}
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
                    {status.submitting ? 'Sending Request...' : 'Request Fixed-Scope Quote →'}
                  </button>
                </form>
              )}
            </div>

            <aside className="quote-sidebar">
              <div className="highlight-card">
                <strong>How quoting works</strong>
                <ul className="portfolio-highlights-list">
                  <li>
                    <strong>1. Scope Review:</strong> We read your brief and
                    check any technical or domain requirements.
                  </li>
                  <li>
                    <strong>2. Written Proposal:</strong> You get a fixed ZAR
                    price, deliverables list, and build schedule.
                  </li>
                  <li>
                    <strong>3. Kickoff &amp; Build:</strong> Work starts once you
                    approve the scope—no surprise add-ons.
                  </li>
                </ul>
              </div>

              <div className="highlight-card">
                <strong>Direct Studio Contact</strong>
                <p>
                  Prefer to email your brief or existing documents directly?
                </p>
                <p>
                  <strong>Email:</strong> madixstudio@gmail.com
                  <br />
                  <strong>Hours:</strong> Mon–Thu 8:30 AM – 4:30 PM SAST
                  <br />
                  <strong>Fri:</strong> 8:30 AM – 1:30 PM SAST
                </p>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </main>
  );
}