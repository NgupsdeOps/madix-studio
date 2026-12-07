import { Link } from 'react-router-dom';
import BrandLogo from './BrandLogo';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container footer-cta-banner">
        <div>
          <p className="eyebrow">READY TO BUILD?</p>
          <h2>Make every visit count.</h2>
          <p>
            Tell us what your business needs and get a clear, fixed-scope quote
            before any work begins.
          </p>
        </div>
        <div className="footer-cta-actions">
          <Link to="/get-quote" className="btn btn-primary">
            Start a Project
          </Link>
          <Link to="/contact" className="btn btn-secondary">
            Talk to Us
          </Link>
        </div>
      </div>

      <div className="container footer-grid">
        <div className="footer-col">
          <BrandLogo />
          <p className="footer-about">
            Custom websites, web applications, and reliable digital systems built in
            Johannesburg South for South African SMEs and start-ups.
          </p>
          <p>
            <strong>Studio Address:</strong> 18 Milner Drive, Kibler Park, Johannesburg South
          </p>
        </div>

        <div className="footer-col">
          <h3>Contact &amp; Hours</h3>
          <ul className="footer-links">
            <li>
              <a href="mailto:madixstudio@gmail.com">madixstudio@gmail.com</a>
            </li>
            <li>Mon–Thu: 8:30 AM – 4:30 PM SAST</li>
            <li>Fri: 8:30 AM – 1:30 PM SAST</li>
          </ul>
        </div>

        <div className="footer-col">
          <h3>Explore</h3>
          <ul className="footer-links">
            <li><Link to="/services">Services</Link></li>
            <li><Link to="/portfolio">Portfolio</Link></li>
            <li><Link to="/blog">Blog &amp; Guides</Link></li>
            <li><Link to="/about">About MADIX Studio</Link></li>
            <li><Link to="/get-quote">Get a Quote</Link></li>
          </ul>
        </div>

 <div className="footer-col">
  <h3>Legal &amp; Policies</h3>
  <ul className="footer-links">
    <li>
      <Link to="/terms">Terms of Service</Link>
    </li>
    <li>
      <Link to="/refund-policy">Refund &amp; Cancellation Policy</Link>
    </li>
    <li>
      <Link to="/privacy-policy">Privacy Policy</Link>
    </li>
  </ul>
</div>
      </div>

      <div className="container footer-bottom">
        <p>© {currentYear} MADIX Studio · Johannesburg South</p>
      </div>
    </footer>
  );
}