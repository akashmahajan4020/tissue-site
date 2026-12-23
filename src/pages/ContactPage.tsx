import { Link, useSearchParams } from 'react-router-dom';
import { PageMeta } from '../components/PageMeta';
import { InquiryForm } from '../components/InquiryForm';
import { ContactDetailsCard } from '../components/ContactDetailsCard';
import { FaqAccordion } from '../components/FaqAccordion';
import { siteConfig } from '../data/siteConfig';

export function ContactPage() {
  const [searchParams] = useSearchParams();
  const preselectedProduct = searchParams.get('product') ?? '';

  return (
    <div className="page-enter">
      <PageMeta
        title="Contact Us"
        description="Contact Relax for bulk tissue paper quotations, private-label packaging inquiries, product specifications, and distribution discussions."
      />

      <section className="page-hero">
        <div className="container">
          <nav aria-label="Breadcrumb">
            <ol className="breadcrumb">
              <li><Link to="/">Home</Link></li>
              <li aria-current="page">Contact Us</li>
            </ol>
          </nav>
          <span className="eyebrow">Business Inquiries</span>
          <h1 className="page-hero-title" tabIndex={-1}>
            Request a quote or speak with our team
          </h1>
          <p className="section-lead">
            Submit your requirements below for wholesale pricing, product
            specification review, or custom-branded tissue packaging inquiries.
          </p>
        </div>
      </section>

      <section className="section section-ivory">
        <div className="container">
          <div className="form-layout">
            <InquiryForm defaultProduct={preselectedProduct} />
            <ContactDetailsCard />
          </div>

          {siteConfig.hasVerifiedMap && (
            <div style={{ marginTop: 'var(--space-10)' }}>
              <h2 className="section-title" style={{ fontSize: 'var(--text-xl)', marginBottom: '1rem' }}>
                Location Map
              </h2>
              <iframe
                title="Relax business location map"
                src={siteConfig.mapEmbedUrl}
                className="map-frame"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          )}
        </div>
      </section>

      <section className="section section-white section-bordered" aria-labelledby="contact-faq-heading">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">Before You Write</span>
            <h2 id="contact-faq-heading" className="section-title">
              Helpful inquiry answers
            </h2>
          </div>
          <FaqAccordion headingId="contact-faq-heading" />
        </div>
      </section>
    </div>
  );
}
