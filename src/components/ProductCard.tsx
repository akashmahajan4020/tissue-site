import { Link } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import { formatProductOption, type ProductItem } from '../data/products';

interface ProductCardProps {
  product: ProductItem;
}

export function ProductCard({ product }: ProductCardProps) {
  const quoteParam = encodeURIComponent(formatProductOption(product));

  return (
    <article className="product-card">
      <Link
        to={`/products/${product.slug}`}
        className="product-card-media"
        aria-label={`View details for ${product.shortLabel}`}
      >
        <img
          src={product.image}
          alt={product.imageAlt}
          width={800}
          height={600}
          loading="lazy"
          decoding="async"
        />
        {product.featuredBadge && (
          <span className="product-card-badge">{product.featuredBadge}</span>
        )}
      </Link>

      <div className="product-card-body">
        <div className="product-meta-row">
          <span className="product-meta-chip">{product.size}</span>
          <span className="product-meta-chip">{product.pulls}</span>
        </div>

        <h3 className="product-card-title">
          <Link to={`/products/${product.slug}`}>{product.name}</Link>
        </h3>
        <p className="product-card-subtitle">{product.subtitle}</p>
        <p className="product-card-desc">{product.shortDescription}</p>

        <ul className="product-card-highlights">
          {product.highlights.map((item) => (
            <li key={item}>
              <Check size={14} strokeWidth={1.7} aria-hidden="true" />
              <span>{item}</span>
            </li>
          ))}
        </ul>

        <div className="product-card-actions">
          <Link to={`/products/${product.slug}`} className="btn-link">
            View Details <span className="visually-hidden">for {product.shortLabel}</span>
            <ArrowRight size={15} strokeWidth={1.6} aria-hidden="true" />
          </Link>
          <Link
            to={`/contact?product=${quoteParam}#inquiry-form`}
            className="btn btn-surface btn-sm"
          >
            Request a Quote <span className="visually-hidden">for {product.shortLabel}</span>
          </Link>
        </div>
      </div>
    </article>
  );
}
