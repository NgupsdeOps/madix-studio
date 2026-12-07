import { Link } from 'react-router-dom';

export default function PrivacyPolicy() {
  return (
    <main className="section blog-article-page">
      <div className="container blog-article-container">
        <p className="eyebrow">MADIX STUDIO · LEGAL</p>
        <h1>Privacy Policy</h1>
        <p className="blog-article-lead">
          Last updated: December 2026 · POPIA Compliance Notice for MADIX
          Studio, Johannesburg South
        </p>

        <div className="blog-article-body">
          <section className="blog-article-section">
            <h2>
              <span className="blog-step-num">01</span>
              Commitment to Privacy (POPIA)
            </h2>
            <p>
              MADIX Studio respects your privacy and is committed to protecting
              personal information in accordance with South Africa&apos;s
              Protection of Personal Information Act, 4 of 2013
              (&ldquo;POPIA&rdquo;). This Privacy Policy explains what
              information we collect through{' '}
              <strong>madix-studio.vercel.app</strong>, how we use and store it,
              and how you can exercise your data privacy rights.
            </p>
          </section>

          <section className="blog-article-section">
            <h2>
              <span className="blog-step-num">02</span>
              Information We Collect
            </h2>
            <p>
              We only collect personal information that you voluntarily provide
              when interacting with our website or engaging our services,
              including:
            </p>
            <ul className="portfolio-highlights-list">
              <li>
                <strong>Contact &amp; Quote Submissions:</strong> Full name,
                email address, phone/WhatsApp number, company name, project
                requirements, budget range, and target timeline.
              </li>
              <li>
                <strong>Billing &amp; Transaction Records:</strong> Invoice
                references, payment status, and transaction confirmation
                metadata when settling a project quote or invoice.
              </li>
              <li>
                <strong>Technical &amp; Usage Logs:</strong> Standard browser,
                device, and request diagnostics required to keep our website and
                API endpoints secure and reliable.
              </li>
            </ul>
          </section>

          <section className="blog-article-section">
            <h2>
              <span className="blog-step-num">03</span>
              How We Use Your Information
            </h2>
            <p>
              Your personal information is used strictly for legitimate business
              purposes:
            </p>
            <ul className="portfolio-highlights-list">
              <li>
                Preparing fixed-scope project quotes, proposals, and timelines.
              </li>
              <li>
                Communicating with you regarding active website builds, support
                requests, and handovers.
              </li>
              <li>
                Issuing invoices, verifying payments, and maintaining statutory
                accounting records.
              </li>
              <li>
                Improving the reliability, speed, and security of our digital
                services.
              </li>
            </ul>
          </section>

          <section className="blog-article-section">
            <h2>
              <span className="blog-step-num">04</span>
              Payment Processing via Paystack
            </h2>
            <p>
              Online card and EFT payments are processed securely through{' '}
              <strong>Paystack</strong>, a PCI-DSS compliant payment gateway.
              MADIX Studio does not collect, view, or store your full credit or
              debit card numbers on our servers. We only receive payment status
              confirmations and transaction references needed to reconcile your
              invoice.
            </p>
          </section>

          <section className="blog-article-section">
            <h2>
              <span className="blog-step-num">05</span>
              Data Storage, Security &amp; Third-Party Processors
            </h2>
            <p>
              We do not sell, rent, or trade your personal information to third
              parties. Enquiry and quote records are stored in access-controlled
              cloud databases (such as TiDB Cloud) and transmitted over encrypted
              HTTPS connections. Trusted infrastructure providers—including
              Vercel (frontend hosting), Render (backend API hosting), Resend
              (transactional email notifications), and Paystack (payment
              processing)—process data solely to deliver our services under strict
              security standards.
            </p>
          </section>

          <section className="blog-article-section">
            <h2>
              <span className="blog-step-num">06</span>
              Data Retention
            </h2>
            <p>
              We retain contact enquiries, project quotes, and billing records
              only for as long as necessary to fulfil the project scope, provide
              ongoing client support, or comply with South African tax and
              commercial record-keeping obligations.
            </p>
          </section>

          <section className="blog-article-section">
            <h2>
              <span className="blog-step-num">07</span>
              Your Rights Under POPIA
            </h2>
            <p>
              You have the right to request access to the personal information we
              hold about you, ask for inaccurate details to be corrected, or
              request the deletion of your personal records where no legal
              retention obligation applies. To exercise any of these rights,
              email <strong>madixstudio@gmail.com</strong>.
            </p>
          </section>
        </div>

        <div className="hero-actions">
          <Link to="/terms" className="btn btn-primary">
            Terms of Service
          </Link>
          <Link to="/refund-policy" className="btn btn-secondary">
            Refund &amp; Cancellation Policy
          </Link>
        </div>
      </div>
    </main>
  );
}