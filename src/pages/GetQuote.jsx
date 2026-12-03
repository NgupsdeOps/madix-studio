import { useEffect, useState } from 'react';
import {
  submitQuoteRequest,
  initializePaystackPayment,
  verifyPaystackPayment,
} from '../services/api';

const PROJECT_TYPES = [
  'Commercial Website',
  'Start-Up / SME Web App',
  'E-Commerce Store',
  'Website Redesign & Modernization',
];

const FEATURE_OPTIONS = [
  'Responsive UI & Brand System',
  'Quote / Booking / Lead Capture Flow',
  'Database & Backend API',
  'Paystack Payment Checkout',
  'Email Notifications',
  'Search & Filtering',
];

export default function GetQuote() {
  const [step, setStep] = useState(1);

  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    country: 'South Africa',
    businessName: '',
    projectType: 'Commercial Website',
    hasExistingWebsite: 'No',
    existingUrl: '',
    features: ['Responsive UI & Brand System'],
    pageCount: '4–6 pages',
    budgetRange: 'R3,500 – R8,000',
    currency: 'ZAR',
    targetTimeline: '2–4 weeks',
    description: '',
    referenceSites: '',
    privacyConsent: false,
  });

  const [submitting, setSubmitting] = useState(false);
  const [submitResult, setSubmitResult] = useState(null);
  const [errorMsg, setErrorMsg] = useState('');

  const [testAmountZar, setTestAmountZar] = useState('3500');
  const [paymentLoading, setPaymentLoading] = useState(false);
  const [paymentStatus, setPaymentStatus] = useState(null);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const ref = params.get('reference') || params.get('trxref');
    if (!ref) return;

    let active = true;
    setPaymentLoading(true);

    verifyPaystackPayment(ref)
      .then((result) => {
        if (!active) return;
        setPaymentStatus({
          verified: Boolean(result.verified),
          reference: result.reference || ref,
          message: result.verified
            ? `Test payment verified (${result.reference || ref}).`
            : `Payment status: ${result.status || 'unverified'} (${ref}).`,
        });
      })
      .catch((err) => {
        if (!active) return;
        setPaymentStatus({
          verified: false,
          reference: ref,
          message: err.message || 'Could not verify payment reference.',
        });
      })
      .finally(() => {
        if (active) setPaymentLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  function updateField(name, value) {
    setFormData((prev) => ({ ...prev, [name]: value }));
  }

  function toggleFeature(feature) {
    setFormData((prev) => {
      const exists = prev.features.includes(feature);
      return {
        ...prev,
        features: exists
          ? prev.features.filter((item) => item !== feature)
          : [...prev.features, feature],
      };
    });
  }

  function validateStep(currentStep) {
    setErrorMsg('');
    if (currentStep === 1) {
      if (!formData.fullName.trim() || !formData.email.trim() || !formData.phone.trim()) {
        setErrorMsg('Please fill in your full name, email address, and phone number.');
        return false;
      }
    }
    if (currentStep === 3) {
      if (!formData.description.trim()) {
        setErrorMsg('Please describe what you need built before submitting.');
        return false;
      }
      if (!formData.privacyConsent) {
        setErrorMsg('Please accept the privacy terms to submit your quote request.');
        return false;
      }
    }
    return true;
  }

  function handleNext() {
    if (validateStep(step)) {
      setStep((prev) => Math.min(3, prev + 1));
    }
  }

  function handleBack() {
    setErrorMsg('');
    setStep((prev) => Math.max(1, prev - 1));
  }

  async function handleQuoteSubmit(e) {
    e.preventDefault();
    if (!validateStep(3)) return;

    setSubmitting(true);
    setErrorMsg('');
    setSubmitResult(null);

    try {
      const response = await submitQuoteRequest(formData);
      setSubmitResult(response);
    } catch (err) {
      setErrorMsg(err.message || 'Could not submit your quote request.');
    } finally {
      setSubmitting(false);
    }
  }

  async function handlePaystackTestCheckout() {
    setPaymentStatus(null);
    const emailTrimmed = formData.email.trim();
    const numericAmount = Number(testAmountZar);

    if (!emailTrimmed || !Number.isFinite(numericAmount) || numericAmount <= 0) {
      setPaymentStatus({
        verified: false,
        message: 'Enter a valid email address in Step 1 and a positive ZAR test amount.',
      });
      return;
    }

    setPaymentLoading(true);
    try {
      const initData = await initializePaystackPayment({
        email: emailTrimmed,
        fullName: formData.fullName.trim(),
        amountZar: numericAmount,
        quoteId: submitResult?.id || null,
      });

      if (initData.authorizationUrl) {
        window.location.assign(initData.authorizationUrl);
      } else {
        throw new Error('Missing Paystack authorization URL from server.');
      }
    } catch (err) {
      setPaymentStatus({
        verified: false,
        message: err.message || 'Unable to start Paystack test checkout.',
      });
      setPaymentLoading(false);
    }
  }

  return (
    <section
      style={{
        backgroundColor: '#101010',
        color: '#F8F8F5',
        minHeight: '80vh',
        padding: '3rem 1.25rem',
      }}
    >
      <div style={{ maxWidth: '760px', margin: '0 auto' }}>
        <p style={{ color: '#B7F34A', fontWeight: 600, marginBottom: '0.5rem' }}>
          MADIX STUDIO — PROJECT SCOPING & TEST CHECKOUT
        </p>
        <h1 style={{ margin: '0 0 0.75rem' }}>Get a Quote</h1>
        <p style={{ color: 'rgba(248, 248, 245, 0.8)', marginTop: 0 }}>
          Share your project scope for custom pricing, or run a Paystack test-mode checkout in ZAR.
        </p>

        <div style={{ display: 'flex', gap: '0.5rem', margin: '1.5rem 0' }}>
          {[1, 2, 3].map((num) => (
            <button
              key={num}
              type="button"
              onClick={() => setStep(num)}
              style={{
                padding: '0.5rem 1rem',
                borderRadius: '6px',
                border: '1px solid rgba(248, 248, 245, 0.2)',
                backgroundColor: step === num ? '#B7F34A' : '#252525',
                color: step === num ? '#101010' : '#F8F8F5',
                fontWeight: 700,
                cursor: 'pointer',
              }}
            >
              Step {num}
            </button>
          ))}
        </div>

        <form
          onSubmit={handleQuoteSubmit}
          style={{
            backgroundColor: '#252525',
            padding: '1.5rem',
            borderRadius: '10px',
            border: '1px solid rgba(248, 248, 245, 0.12)',
          }}
        >
          {step === 1 && (
            <div style={{ display: 'grid', gap: '1rem' }}>
              <div>
                <label htmlFor="quote-full-name" style={{ display: 'block', marginBottom: '0.35rem' }}>
                  Full Name *
                </label>
                <input
                  id="quote-full-name"
                  type="text"
                  value={formData.fullName}
                  onChange={(e) => updateField('fullName', e.target.value)}
                  placeholder="Your full name"
                  style={{
                    width: '100%',
                    padding: '0.65rem 0.75rem',
                    borderRadius: '6px',
                    border: '1px solid rgba(248, 248, 245, 0.2)',
                    backgroundColor: '#101010',
                    color: '#F8F8F5',
                  }}
                />
              </div>

              <div>
                <label htmlFor="quote-email" style={{ display: 'block', marginBottom: '0.35rem' }}>
                  Email Address *
                </label>
                <input
                  id="quote-email"
                  type="email"
                  value={formData.email}
                  onChange={(e) => updateField('email', e.target.value)}
                  placeholder="name@business.com"
                  style={{
                    width: '100%',
                    padding: '0.65rem 0.75rem',
                    borderRadius: '6px',
                    border: '1px solid rgba(248, 248, 245, 0.2)',
                    backgroundColor: '#101010',
                    color: '#F8F8F5',
                  }}
                />
              </div>

              <div>
                <label htmlFor="quote-phone" style={{ display: 'block', marginBottom: '0.35rem' }}>
                  Phone / WhatsApp *
                </label>
                <input
                  id="quote-phone"
                  type="text"
                  value={formData.phone}
                  onChange={(e) => updateField('phone', e.target.value)}
                  placeholder="+27 63 779 4062"
                  style={{
                    width: '100%',
                    padding: '0.65rem 0.75rem',
                    borderRadius: '6px',
                    border: '1px solid rgba(248, 248, 245, 0.2)',
                    backgroundColor: '#101010',
                    color: '#F8F8F5',
                  }}
                />
              </div>

              <div>
                <label htmlFor="quote-business" style={{ display: 'block', marginBottom: '0.35rem' }}>
                  Business / Start-Up Name
                </label>
                <input
                  id="quote-business"
                  type="text"
                  value={formData.businessName}
                  onChange={(e) => updateField('businessName', e.target.value)}
                  placeholder="Optional business name"
                  style={{
                    width: '100%',
                    padding: '0.65rem 0.75rem',
                    borderRadius: '6px',
                    border: '1px solid rgba(248, 248, 245, 0.2)',
                    backgroundColor: '#101010',
                    color: '#F8F8F5',
                  }}
                />
              </div>
            </div>
          )}

          {step === 2 && (
            <div style={{ display: 'grid', gap: '1rem' }}>
              <div>
                <label htmlFor="quote-type" style={{ display: 'block', marginBottom: '0.35rem' }}>
                  Project Type
                </label>
                <select
                  id="quote-type"
                  value={formData.projectType}
                  onChange={(e) => updateField('projectType', e.target.value)}
                  style={{
                    width: '100%',
                    padding: '0.65rem 0.75rem',
                    borderRadius: '6px',
                    border: '1px solid rgba(248, 248, 245, 0.2)',
                    backgroundColor: '#101010',
                    color: '#F8F8F5',
                  }}
                >
                  {PROJECT_TYPES.map((type) => (
                    <option key={type} value={type}>
                      {type}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <span style={{ display: 'block', marginBottom: '0.5rem' }}>Key Features</span>
                <div style={{ display: 'grid', gap: '0.4rem' }}>
                  {FEATURE_OPTIONS.map((feat) => (
                    <label key={feat} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      <input
                        type="checkbox"
                        checked={formData.features.includes(feat)}
                        onChange={() => toggleFeature(feat)}
                      />
                      <span>{feat}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div>
                <label htmlFor="quote-budget" style={{ display: 'block', marginBottom: '0.35rem' }}>
                  Estimated Budget Range
                </label>
                <input
                  id="quote-budget"
                  type="text"
                  value={formData.budgetRange}
                  onChange={(e) => updateField('budgetRange', e.target.value)}
                  style={{
                    width: '100%',
                    padding: '0.65rem 0.75rem',
                    borderRadius: '6px',
                    border: '1px solid rgba(248, 248, 245, 0.2)',
                    backgroundColor: '#101010',
                    color: '#F8F8F5',
                  }}
                />
              </div>

              <div>
                <label htmlFor="quote-timeline" style={{ display: 'block', marginBottom: '0.35rem' }}>
                  Target Timeline
                </label>
                <input
                  id="quote-timeline"
                  type="text"
                  value={formData.targetTimeline}
                  onChange={(e) => updateField('targetTimeline', e.target.value)}
                  style={{
                    width: '100%',
                    padding: '0.65rem 0.75rem',
                    borderRadius: '6px',
                    border: '1px solid rgba(248, 248, 245, 0.2)',
                    backgroundColor: '#101010',
                    color: '#F8F8F5',
                  }}
                />
              </div>
            </div>
          )}

          {step === 3 && (
            <div style={{ display: 'grid', gap: '1rem' }}>
              <div>
                <label htmlFor="quote-description" style={{ display: 'block', marginBottom: '0.35rem' }}>
                  Project Overview & Requirements *
                </label>
                <textarea
                  id="quote-description"
                  rows={4}
                  value={formData.description}
                  onChange={(e) => updateField('description', e.target.value)}
                  placeholder="Tell us about your goals, pages, integrations, or launch date..."
                  style={{
                    width: '100%',
                    padding: '0.65rem 0.75rem',
                    borderRadius: '6px',
                    border: '1px solid rgba(248, 248, 245, 0.2)',
                    backgroundColor: '#101010',
                    color: '#F8F8F5',
                  }}
                />
              </div>

              <label style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem', fontSize: '0.9rem' }}>
                <input
                  type="checkbox"
                  checked={formData.privacyConsent}
                  onChange={(e) => updateField('privacyConsent', e.target.checked)}
                />
                <span>
                  I agree to allow MADIX Studio to process my quote details in accordance with privacy
                  guidelines for scoping and response.
                </span>
              </label>
            </div>
          )}

          {errorMsg && (
            <p role="alert" style={{ color: '#ff8a80', marginTop: '1rem', marginBottom: 0 }}>
              {errorMsg}
            </p>
          )}

          {submitResult && (
            <p role="status" style={{ color: '#B7F34A', marginTop: '1rem', marginBottom: 0 }}>
              {submitResult.message}
            </p>
          )}

          <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '1.5rem', gap: '0.75rem' }}>
            {step > 1 ? (
              <button
                type="button"
                onClick={handleBack}
                style={{
                  padding: '0.7rem 1.25rem',
                  borderRadius: '6px',
                  border: '1px solid rgba(248, 248, 245, 0.25)',
                  backgroundColor: 'transparent',
                  color: '#F8F8F5',
                  fontWeight: 600,
                  cursor: 'pointer',
                }}
              >
                Back
              </button>
            ) : (
              <span />
            )}

            {step < 3 ? (
              <button
                type="button"
                onClick={handleNext}
                style={{
                  padding: '0.7rem 1.25rem',
                  borderRadius: '6px',
                  border: 'none',
                  backgroundColor: '#B7F34A',
                  color: '#101010',
                  fontWeight: 700,
                  cursor: 'pointer',
                }}
              >
                Continue
              </button>
            ) : (
              <button
                type="submit"
                disabled={submitting}
                style={{
                  padding: '0.7rem 1.35rem',
                  borderRadius: '6px',
                  border: 'none',
                  backgroundColor: '#B7F34A',
                  color: '#101010',
                  fontWeight: 700,
                  cursor: submitting ? 'not-allowed' : 'pointer',
                }}
              >
                {submitting ? 'Submitting...' : 'Submit Quote Request'}
              </button>
            )}
          </div>
        </form>

        <div
          style={{
            marginTop: '1.5rem',
            padding: '1.25rem',
            backgroundColor: '#252525',
            border: '1px solid rgba(248, 248, 245, 0.14)',
            borderRadius: '10px',
          }}
        >
          <p style={{ margin: '0 0 0.5rem', color: '#F8F8F5', fontWeight: 700 }}>
            Paystack Test Mode Checkout (ZAR)
          </p>
          <p style={{ margin: '0 0 0.85rem', fontSize: '0.9rem', color: 'rgba(248, 248, 245, 0.8)' }}>
            Uses the email entered in Step 1 and initializes a test ZAR transaction on the server.
          </p>

          <label
            htmlFor="paystack-test-amount"
            style={{ display: 'block', fontSize: '0.875rem', color: '#F8F8F5', marginBottom: '0.35rem' }}
          >
            Test Amount (ZAR)
          </label>
          <input
            id="paystack-test-amount"
            type="number"
            min="1"
            step="1"
            value={testAmountZar}
            onChange={(e) => setTestAmountZar(e.target.value)}
            style={{
              width: '100%',
              padding: '0.65rem 0.75rem',
              marginBottom: '0.85rem',
              backgroundColor: '#101010',
              color: '#F8F8F5',
              border: '1px solid rgba(248, 248, 245, 0.25)',
              borderRadius: '6px',
            }}
          />

          <button
            type="button"
            onClick={handlePaystackTestCheckout}
            disabled={paymentLoading}
            style={{
              backgroundColor: '#B7F34A',
              color: '#101010',
              fontWeight: 700,
              padding: '0.7rem 1.25rem',
              border: 'none',
              borderRadius: '6px',
              cursor: paymentLoading ? 'not-allowed' : 'pointer',
            }}
          >
            {paymentLoading
              ? 'Processing...'
              : `Pay R${Number(testAmountZar || 0).toLocaleString()} (Test Mode)`}
          </button>

          {paymentStatus && (
            <p
              role="status"
              style={{
                marginTop: '0.85rem',
                marginBottom: 0,
                color: paymentStatus.verified ? '#B7F34A' : '#F8F8F5',
                fontWeight: paymentStatus.verified ? 600 : 400,
              }}
            >
              {paymentStatus.message}
            </p>
          )}
        </div>
      </div>
    </section>
  );
}