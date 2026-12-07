import { Link } from 'react-router-dom';

export default function RefundPolicy() {
  return (
    <main className="section blog-article-page">
      <div className="container blog-article-container">
        <p className="eyebrow">MADIX STUDIO · LEGAL</p>
        <h1>Refund &amp; Cancellation Policy</h1>
        <p className="blog-article-lead">
          Last updated: December 2026 · MADIX Studio, 18 Milner Drive, Kibler
          Park, Johannesburg South
        </p>

        <div className="blog-article-body">
          <section className="blog-article-section">
            <h2>
              <span className="blog-step-num">01</span>
              Project Deposits &amp; Milestone Payments
            </h2>
            <p>
              Website design, development, and web application projects begin
              once a written scope is approved and any agreed deposit or
              milestone invoice is settled. Because custom design and engineering
              time is allocated upon kickoff, completed milestone work and
              third-party services already purchased on your behalf (such as
              domain registrations, hosting plans, or paid add-ons) are
              non-refundable.
            </p>
          </section>

          <section className="blog-article-section">
            <h2>
              <span className="blog-step-num">02</span>
              Cancellations Before or During a Build
            </h2>
            <p>
              You may request to pause or cancel a project at any time by
              emailing <strong>madixstudio@gmail.com</strong>. If you cancel
              before development or design work has started, any unallocated
              deposit is refunded less any applicable payment processing or
              third-party setup fees. If work has already started, you will only
              be billed or charged for work completed up to the date of
              cancellation, and any unused portion of an advance payment will be
              refunded.
            </p>
          </section>

          <section className="blog-article-section">
            <h2>
              <span className="blog-step-num">03</span>
              Retainers, Maintenance &amp; Support
            </h2>
            <p>
              Ongoing support or maintenance arrangements may be cancelled with
              written notice prior to the next billing cycle. Services already
              rendered in the current billing period are non-refundable once the
              period has commenced.
            </p>
          </section>

          <section className="blog-article-section">
            <h2>
              <span className="blog-step-num">04</span>
              How to Request a Refund or Cancellation
            </h2>
            <p>
              Contact <strong>madixstudio@gmail.com</strong> with your name,
              business name, and invoice or project reference. Approved refunds
              are processed back to the original payment method within a
              reasonable banking timeframe.
            </p>
          </section>
        </div>

        <div className="hero-actions">
          <Link to="/terms" className="btn btn-primary">
            View Terms of Service
          </Link>
          <Link to="/contact" className="btn btn-secondary">
            Contact MADIX Studio
          </Link>
        </div>
      </div>
    </main>
  );
}