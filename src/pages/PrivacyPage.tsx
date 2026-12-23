import { Link } from 'react-router-dom';
import { PageMeta } from '../components/PageMeta';
import { siteConfig } from '../data/siteConfig';

export function PrivacyPage() {
  return (
    <div className="page-enter">
      <PageMeta
        title="Privacy Policy"
        description={`Privacy notice for business inquiries submitted through the ${siteConfig.brandName} website.`}
      />

      <section className="page-hero">
        <div className="container">
          <nav aria-label="Breadcrumb">
            <ol className="breadcrumb">
              <li><Link to="/">Home</Link></li>
              <li aria-current="page">Privacy Policy</li>
            </ol>
          </nav>
          <h1 className="page-hero-title" tabIndex={-1}>Privacy Policy</h1>
          <p className="section-lead">
            Editable legal template — have your business legal counsel review and
            finalize this policy prior to public launch.
          </p>
        </div>
      </section>

      <section className="section section-white">
        <div className="container legal-prose">
          <h2>Information We Collect</h2>
          <p>
            When you submit a quotation or business inquiry through {siteConfig.brandName},
            we collect the contact and order details you voluntarily provide, including
            your name, company name, business email, phone number, product interest,
            estimated quantity, delivery location, and message.
          </p>

          <h2>How We Use Your Information</h2>
          <ul>
            <li>To respond to quotation requests and product specification inquiries.</li>
            <li>To discuss custom-branding, private-label, or bulk supply requirements.</li>
            <li>To maintain accurate records of business correspondence.</li>
          </ul>

          <h2>Data Sharing &amp; Storage</h2>
          <p>
            Inquiry details are used solely to communicate regarding your request and
            are not sold to third parties. Update this section with specific retention
            periods, hosting providers, and regional data protection compliance details
            (such as GDPR or applicable local privacy statutes) before launch.
          </p>

          <h2>Contact for Privacy Questions</h2>
          <p>
            Email: {siteConfig.email}
          </p>
        </div>
      </section>
    </div>
  );
}
