import { Link } from 'react-router-dom';

export default function Terms() {
  return (
    <main className="section blog-article-page">
      <div className="container blog-article-container">
        <p className="eyebrow">MADIX STUDIO · LEGAL</p>
        <h1>Terms of Service</h1>
        <p className="blog-article-lead">
          Last updated: December 2026 · MADIX Studio, Johannesburg South, South Africa
        </p>

        <div className="blog-article-body">
          <section className="blog-article-section">
            <h2>
              <span className="blog-step-num">01</span>
              Overview &amp; Acceptance of Terms
            </h2>
            <p>
              These Terms of Service (&ldquo;Terms&rdquo;) govern your access to
              the MADIX Studio website (<strong>madix-studio.vercel.app</strong>)
              and any website design, full-stack web development, maintenance, or
              consulting services provided by MADIX Studio (&ldquo;we&rdquo;,
              &ldquo;us&rdquo;, or &ldquo;our&rdquo;). By submitting a quote
              request, approving a written proposal, or making a payment, you
              agree to be bound by these Terms.
            </p>
          </section>

          <section className="blog-article-section">
            <h2>
              <span className="blog-step-num">02</span>
              Quotes, Scope of Work &amp; Approvals
            </h2>
            <p>
              All projects begin with a written, fixed-scope quote or proposal
              outlining deliverables, milestones, estimated timelines, and fees
              in South African Rand (ZAR). Quotes remain valid for 14 calendar
              days unless stated otherwise. Any features, pages, or third-party
              integrations requested outside the approved scope will be quoted
              separately as a change request before additional work begins.
            </p>
          </section>

          <section className="blog-article-section">
            <h2>
              <span className="blog-step-num">03</span>
              Fees, Invoicing &amp; Paystack Payments
            </h2>
            <p>
              Project fees are billed according to the milestone schedule set out
              in your approved quote (typically an upfront deposit to initiate
              work, followed by milestone or final completion payments prior to
              production launch). Payments may be settled via electronic funds
              transfer (EFT) or securely online via <strong>Paystack</strong>{' '}
              payment links, invoices, or checkout workflows. Work on a scheduled
              phase begins once the corresponding invoice is cleared.
            </p>
          </section>

          <section className="blog-article-section">
            <h2>
              <span className="blog-step-num">04</span>
              Client Responsibilities &amp; Content Delivery
            </h2>
            <p>
              Timely delivery depends on receiving accurate brand assets, copy,
              product details, and feedback from you. You confirm that all text,
              images, logos, and materials supplied to MADIX Studio are owned by
              you or properly licensed for commercial use. Delays in providing
              required content or feedback may extend the estimated launch date.
            </p>
          </section>

          <section className="blog-article-section">
            <h2>
              <span className="blog-step-num">05</span>
              Revisions &amp; Acceptance Testing
            </h2>
            <p>
              Each project includes structured review checkpoints so you can test
              layouts, forms, and functionality on staging links before launch.
              Reasonable design and copy adjustments within the agreed scope are
              included during active build stages. Once final sign-off is given
              and the site is deployed to production, further feature additions
              or structural redesigns are billed under a new quote or maintenance
              arrangement.
            </p>
          </section>

          <section className="blog-article-section">
            <h2>
              <span className="blog-step-num">06</span>
              Intellectual Property &amp; Handover
            </h2>
            <p>
              Upon receipt of full and final payment for a project, ownership of
              the custom website code, visual assets created specifically for
              your project, and deployment configurations transfers to you.
              MADIX Studio retains the right to reuse general, non-confidential
              coding utilities and to display the completed project in our
              portfolio and case studies unless a written non-disclosure
              agreement states otherwise.
            </p>
          </section>

          <section className="blog-article-section">
            <h2>
              <span className="blog-step-num">07</span>
              Third-Party Hosting, Domains &amp; Services
            </h2>
            <p>
              Projects may rely on third-party infrastructure providers such as
              Vercel, Render, TiDB Cloud, Resend, Paystack, or domain registrars.
              While we configure and hand over these integrations cleanly,
              MADIX Studio is not liable for outages, pricing changes, or policy
              updates caused by independent third-party service providers.
            </p>
          </section>

          <section className="blog-article-section">
            <h2>
              <span className="blog-step-num">08</span>
              Cancellations &amp; Refunds
            </h2>
            <p>
              Project cancellations, deposit allocations, and refund eligibility
              are governed by our dedicated{' '}
              <Link to="/refund-policy" className="blog-read-link">
                Refund &amp; Cancellation Policy
              </Link>
              . Please review that policy carefully before submitting a deposit
              or milestone payment.
            </p>
          </section>

          <section className="blog-article-section">
            <h2>
              <span className="blog-step-num">09</span>
              Limitation of Liability &amp; Governing Law
            </h2>
            <p>
              To the maximum extent permitted under South African law, MADIX
              Studio&apos;s total liability for any claim arising out of a
              project or service shall not exceed the total fees paid by you for
              the specific service giving rise to the claim. These Terms are
              governed by and construed in accordance with the laws of the
              Republic of South Africa.
            </p>
          </section>

          <section className="blog-article-section">
            <h2>
              <span className="blog-step-num">10</span>
              Contact Information
            </h2>
            <p>
              Questions regarding these Terms of Service may be sent to{' '}
              <strong>madixstudio@gmail.com</strong> or addressed to MADIX
              Studio, Johannesburg South.
            </p>
          </section>
        </div>

        <div className="hero-actions">
          <Link to="/refund-policy" className="btn btn-primary">
            Refund &amp; Cancellation Policy
          </Link>
          <Link to="/privacy-policy" className="btn btn-secondary">
            Privacy Policy
          </Link>
        </div>
      </div>
    </main>
  );
}