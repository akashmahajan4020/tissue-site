import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Check } from 'lucide-react';
import { PageMeta } from '../components/PageMeta';
import { ProductCard } from '../components/ProductCard';
import { CtaBand } from '../components/CtaBand';
import { formatProductOption, getProductBySlug, products } from '../data/products';
import { useProductStagger, useScrollMotion } from '../hooks/useMotion';

export function ProductDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const product = slug ? getProductBySlug(slug) : undefined;
  const pageRef = useScrollMotion();
  const relatedRef = useProductStagger(slug ?? 'none');

  if (!product) {
    return (
      <section className="section section-ivory">
        <div className="container" style={{ maxWidth: '640px', paddingBlock: '3rem' }}>
          <PageMeta title="Product Not Found" description="The requested product could not be found." />
          <h1 className="section-title" tabIndex={-1}>Product not found</h1>
          <p className="prose-text" style={{ marginBottom: '1.5rem' }}>
            The tissue product you are looking for is not available. Browse our full
            catalogue to explore current Relax sizes and softness grades.
          </p>
          <Link to="/products" className="btn btn-primary">
            Back to Products
          </Link>
        </div>
      </section>
    );
  }

  const related = products.filter((item) => item.id !== product.id).slice(0, 3);
  const quoteParam = encodeURIComponent(formatProductOption(product));

  return (
    <div ref={pageRef} className="page-enter">
      <PageMeta
        title={product.shortLabel}
        description={`${product.shortLabel} (${product.pulls}) — ${product.shortDescription}`}
      />

      <section
        className="section section-ivory"
        style={{ borderBottom: '1px solid var(--color-border)', paddingBlock: 'var(--space-10) var(--space-16)' }}
      >
        <div className="container">
          <nav aria-label="Breadcrumb">
            <ol className="breadcrumb">
              <li><Link to="/">Home</Link></li>
              <li><Link to="/products">Products</Link></li>
              <li aria-current="page">{product.shortLabel}</li>
            </ol>
          </nav>

          <div className="detail-grid">
            <div className="detail-media" data-reveal>
              <img
                src={product.image}
                alt={product.imageAlt}
                width={960}
                height={720}
                fetchPriority="high"
              />
            </div>

            <div data-reveal>
              <div className="product-meta-row" style={{ marginBottom: '1rem' }}>
                <span className="product-meta-chip">{product.size}</span>
                <span className="product-meta-chip">{product.pulls}</span>
                <span className="product-meta-chip">{product.grade}</span>
              </div>

              <h1 className="page-hero-title" tabIndex={-1} style={{ marginBottom: '0.5rem' }}>
                {product.name}
              </h1>
              <p className="product-card-subtitle" style={{ marginBottom: '1.25rem' }}>
                {product.size} · {product.subtitle}
              </p>
              <p className="prose-text" style={{ marginBottom: '1.5rem' }}>
                {product.fullDescription}
              </p>

              <ul className="feature-checklist" style={{ marginBottom: '1.75rem' }}>
                {product.highlights.map((item) => (
                  <li key={item}>
                    <Check size={16} strokeWidth={1.7} aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', marginBottom: '2rem' }}>
                <Link
                  to={`/contact?product=${quoteParam}#inquiry-form`}
                  className="btn btn-primary"
                >
                  Request a Quote
                </Link>
                {product.customizable && (
                  <Link to="/private-label" className="btn btn-secondary">
                    Private Label Options
                  </Link>
                )}
              </div>

              <table className="spec-table">
                <caption>Product Specifications</caption>
                <tbody>
                  {product.specifications.map((spec) => (
                    <tr key={spec.label}>
                      <th scope="row">{spec.label}</th>
                      <td>{spec.value}</td>
                    </tr>
                  ))}
                </tbody>
              </table>

              <div style={{ marginTop: '1.5rem' }}>
                <h2
                  style={{
                    fontSize: 'var(--text-sm)',
                    textTransform: 'uppercase',
                    letterSpacing: '0.08em',
                    color: 'var(--color-text-secondary)',
                    marginBottom: '0.75rem',
                  }}
                >
                  Suitable Applications
                </h2>
                <ul className="tag-list">
                  {product.applications.map((app) => (
                    <li key={app} className="tag-item">{app}</li>
                  ))}
                </ul>
              </div>

              <div style={{ marginTop: '2rem' }}>
                <Link to="/products" className="btn-link">
                  <ArrowLeft size={15} strokeWidth={1.6} aria-hidden="true" />
                  Back to all products
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-white" aria-labelledby="related-heading">
        <div className="container">
          <div className="section-header" data-reveal>
            <span className="eyebrow">Explore More</span>
            <h2 id="related-heading" className="section-title">
              Other sizes &amp; softness grades
            </h2>
          </div>
          <div ref={relatedRef} className="product-grid">
            {related.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </div>
  );
}
