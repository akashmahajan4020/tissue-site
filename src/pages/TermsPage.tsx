import { Link } from 'react-router-dom';
import { PageMeta } from '../components/PageMeta';
import { siteConfig } from '../data/siteConfig';

export function TermsPage() {
  return (
    <div className="page-enter">
      <PageMeta
        title="Terms and Conditions"
        description={`Website terms and conditions for ${siteConfig.brandName}.`}
      />

      <section className="page-hero">
        <div className="container">
          <nav aria-label="Breadcrumb">
            <ol className="breadcrumb">
              <li><Link to="/">Home</Link></li>
              <li aria-current="page">Terms &amp; Conditions</li>
            </ol>
          </nav>
          <h1 className="page-hero-title" tabIndex={-1}>Terms and Conditions</h1>
          <p className="section-lead">
            Editable legal template — review and update with your registered company
            terms before publishing live.
          </p>
        </div>
      </section>

      <section className="section section-white">
        <div className="container legal-prose">
          <h2>Catalogue Information</h2>
          <p>
            Product descriptions, category imagery, and indicative specification
            placeholders displayed on this website are provided for general business
            reference only. Final ply counts, sheet dimensions, pack quantities,
            pricing, minimum order quantities, and lead times are confirmed only in
            written quotations or purchase agreements issued by {siteConfig.brandName}.
          </p>

          <h2>Quotations &amp; Orders</h2>
          <p>
            Submitting an inquiry form does not constitute a binding purchase order or
            sales contract. Orders are accepted only after formal quotation review and
            written confirmation.
          </p>

          <h2>Intellectual Property</h2>
          <p>
            The {siteConfig.brandName} brand mark, website layout, and original content
            may not be copied or redistributed without prior written permission.
          </p>

          <h2>Contact</h2>
          <p>
            For questions regarding these terms, contact: {siteConfig.email}
          </p>
        </div>
      </section>
    </div>
  );
}
