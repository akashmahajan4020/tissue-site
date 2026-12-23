import { useState } from 'react';
import { Link } from 'react-router-dom';
import { PageMeta } from '../components/PageMeta';
import { ProductCard } from '../components/ProductCard';
import { CtaBand } from '../components/CtaBand';
import {
  filterProducts,
  productFilters,
  type ProductFilter,
} from '../data/products';
import { useProductStagger, useScrollMotion } from '../hooks/useMotion';

export function ProductsPage() {
  const [activeFilter, setActiveFilter] = useState<ProductFilter>('All');
  const visibleProducts = filterProducts(activeFilter);

  const pageRef = useScrollMotion();
  const gridRef = useProductStagger(activeFilter);

  return (
    <div ref={pageRef} className="page-enter">
      <PageMeta
        title="Products"
        description="Explore Relax Regular, Soft, and Extra Soft tissue paper in 27 CM × 27 CM and 27 CM × 30 CM sizes, 60 pulls per pack. Bulk supply and custom branding available."
      />

      <section className="page-hero">
        <div className="container">
          <nav aria-label="Breadcrumb">
            <ol className="breadcrumb">
              <li><Link to="/">Home</Link></li>
              <li aria-current="page">Products</li>
            </ol>
          </nav>
          <span className="eyebrow">Product Catalogue</span>
          <h1 className="page-hero-title" tabIndex={-1}>
            Our tissue paper products
          </h1>
          <p className="section-lead">
            Quality tissue paper solutions in Regular, Soft, and Extra Soft grades
            across 27 CM × 27 CM and 27 CM × 30 CM sheet formats (60 pulls per pack).
          </p>
        </div>
      </section>

      <section className="section section-white">
        <div className="container">
          <div className="filter-bar" role="group" aria-label="Filter products by size or grade">
            {productFilters.map((filter) => (
              <button
                key={filter}
                type="button"
                className="filter-btn"
                aria-pressed={activeFilter === filter}
                onClick={() => setActiveFilter(filter)}
              >
                <span>{filter}</span>
                <span className="filter-count">{filterProducts(filter).length}</span>
              </button>
            ))}
          </div>

          <p className="prose-text" style={{ fontSize: 'var(--text-sm)', marginBottom: '1.5rem' }}>
            Showing {visibleProducts.length} {visibleProducts.length === 1 ? 'product' : 'products'}
            {activeFilter === 'All' ? ' across all sizes and grades' : ` in ${activeFilter}`}.
          </p>

          <div ref={gridRef} className="product-grid">
            {visibleProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          <p className="process-disclaimer" data-reveal>
            Custom sizing note: Need customized pull counts, embossed patterns,
            or private-label printed packaging? Contact our team with your volume
            and dimension requirements.
          </p>
        </div>
      </section>

      <CtaBand
        title="Need custom sizes, pull counts, or bulk packaging?"
        description="Share your requirements and our team will confirm available configurations, minimum quantities, and quotation terms."
      />
    </div>
  );
}
