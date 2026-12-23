import { Link } from 'react-router-dom';
import { RelaxLogo } from './RelaxLogo';
import { products } from '../data/products';
import { siteConfig } from '../data/siteConfig';

export function Footer() {
  const year = new Date().getFullYear();
  const featuredLinks = products;

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <Link to="/" aria-label="Relax home">
              <RelaxLogo variant="light" showTagline />
            </Link>
            <p className="footer-intro">
              Tissue paper manufacturing and B2B supply designed for everyday
              comfort, consistent presentation, and flexible bulk or custom
              private-label orders.
            </p>
          </div>

          <div>
            <h2 className="footer-heading">Navigation</h2>
            <ul className="footer-links">
              <li><Link to="/">Home</Link></li>
              <li><Link to="/about">About Us</Link></li>
              <li><Link to="/products">Products</Link></li>
              <li><Link to="/manufacturing">Manufacturing Process</Link></li>
              <li><Link to="/industries">Industries We Serve</Link></li>
              <li><Link to="/private-label">Private Label</Link></li>
              <li><Link to="/contact">Contact Us</Link></li>
            </ul>
          </div>

          <div>
            <h2 className="footer-heading">Product Categories</h2>
            <ul className="footer-links">
              {featuredLinks.map((item) => (
                <li key={item.id}>
                  <Link to={`/products/${item.slug}`}>{item.shortLabel}</Link>
                </li>
              ))}
              <li>
                <Link to="/products">View all products</Link>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="footer-heading">Business Inquiries</h2>
            <p className="footer-contact-item">
              {siteConfig.hasVerifiedAddress
                ? siteConfig.address
                : 'Address: Configure via VITE_COMPANY_ADDRESS'}
            </p>
            <p className="footer-contact-item">
              {siteConfig.hasVerifiedEmail ? (
                <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
              ) : (
                'Email: Configure via VITE_COMPANY_EMAIL'
              )}
            </p>
            <p className="footer-contact-item">
              {siteConfig.hasVerifiedPhone ? (
                <a href={`tel:${siteConfig.phone}`}>{siteConfig.phone}</a>
              ) : (
                'Phone: Configure via VITE_COMPANY_PHONE'
              )}
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', marginTop: '1.25rem' }}>
              <Link to="/contact#inquiry-form" className="btn btn-ghost-dark btn-sm">
                Request a Quote
              </Link>
              {siteConfig.hasVerifiedWhatsapp && (
                <a
                  href={`https://wa.me/${siteConfig.whatsappNumber}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-secondary btn-sm"
                  style={{ color: '#F7F5F0', borderColor: '#5D5E53' }}
                >
                  WhatsApp
                </a>
              )}
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; {year} {siteConfig.brandName}. All rights reserved.</p>
          <div className="footer-legal-links">
            <Link to="/privacy">Privacy Policy</Link>
            <Link to="/terms">Terms &amp; Conditions</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
