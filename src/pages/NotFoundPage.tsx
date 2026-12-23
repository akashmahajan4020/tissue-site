import { Link } from 'react-router-dom';
import { PageMeta } from '../components/PageMeta';

export function NotFoundPage() {
  return (
    <section className="section section-ivory" style={{ minHeight: '55vh', display: 'flex', alignItems: 'center' }}>
      <div className="container" style={{ maxWidth: '640px' }}>
        <PageMeta
          title="Page Not Found"
          description="The page you requested could not be found."
        />
        <span className="eyebrow">404 Error</span>
        <h1 className="page-hero-title" tabIndex={-1} style={{ marginBottom: '1rem' }}>
          This page could not be found.
        </h1>
        <p className="prose-text" style={{ marginBottom: '2rem' }}>
          The link may be outdated or the page may have moved. Explore our tissue
          paper categories or return to the homepage.
        </p>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
          <Link to="/" className="btn btn-primary">
            Return Home
          </Link>
          <Link to="/products" className="btn btn-secondary">
            Browse Products
          </Link>
        </div>
      </div>
    </section>
  );
}
