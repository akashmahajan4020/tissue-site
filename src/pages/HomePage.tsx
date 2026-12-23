import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import { PageMeta } from '../components/PageMeta';
import { ProductCard } from '../components/ProductCard';
import { InquiryForm } from '../components/InquiryForm';
import { ContactDetailsCard } from '../components/ContactDetailsCard';
import { FaqAccordion } from '../components/FaqAccordion';
import { IndustryIcon, PillarIcon } from '../components/IconMap';
import {
  filterProducts,
  productFilters,
  type ProductFilter,
} from '../data/products';
import { industriesServed, manufacturingSteps, whyChooseUsItems } from '../data/content';
import {
  useAnimeStaggerOnView,
  useHeroMotion,
  useProductStagger,
  useScrollMotion,
} from '../hooks/useMotion';

export function HomePage() {
  const [activeFilter, setActiveFilter] = useState<ProductFilter>('All');
  const visibleProducts = filterProducts(activeFilter);

  const heroRef = useHeroMotion();
  const pageRef = useScrollMotion();
  const productGridRef = useProductStagger(activeFilter);
  const pillarsRef = useAnimeStaggerOnView<HTMLDivElement>('.pillar-card', 65);
  const stepsRef = useAnimeStaggerOnView<HTMLOListElement>('.process-step', 70);
  const industriesRef = useAnimeStaggerOnView<HTMLDivElement>('.industry-card', 55);

  return (
    <div ref={pageRef} className="page-enter">
      <PageMeta
        title="Home"
        description="Relax supplies Regular, Soft, and Extra Soft tissue paper in 27 CM × 27 CM and 27 CM × 30 CM formats (60 pulls per pack), plus bulk supply and private-label packaging."
      />

      {/* 1. Hero Section (GSAP Entrance Timeline) */}
      <section ref={heroRef} className="hero" aria-labelledby="hero-heading">
        <div className="container hero-grid">
          <div>
            <span className="eyebrow" data-hero-item>
              Tissue Paper Manufacturing &amp; Supply
            </span>
            <h1 id="hero-heading" tabIndex={-1} className="hero-title" data-hero-item>
              Quality Tissue Paper. Made for Everyday Care.
            </h1>
            <p className="hero-description" data-hero-item>
              Discover reliable tissue paper solutions designed for comfort,
              hygiene, and everyday convenience. We serve businesses with quality
              products, dependable supply, and flexible bulk-order and
              custom-branding options.
            </p>
            <div className="hero-actions" data-hero-item>
              <Link to="/products" className="btn btn-primary">
                Explore Our Products
              </Link>
              <Link to="/contact#inquiry-form" className="btn btn-secondary">
                Request a Quote
              </Link>
            </div>
            <ul className="hero-highlights" data-hero-item>
              <li>
                <Check size={16} strokeWidth={1.7} aria-hidden="true" />
                <span>27×27 &amp; 27×30 cm formats</span>
              </li>
              <li>
                <Check size={16} strokeWidth={1.7} aria-hidden="true" />
                <span>60 pulls per pack</span>
              </li>
              <li>
                <Check size={16} strokeWidth={1.7} aria-hidden="true" />
                <span>Private-label inquiries</span>
              </li>
            </ul>
          </div>

          <div className="hero-media" data-hero-media>
            <img
              src="/images/hero-tissues.jpg"
              alt="Neatly folded white facial tissues beside an unbranded warm ivory tissue box and embossed paper napkins in natural light"
              width={1200}
              height={900}
              fetchPriority="high"
            />
          </div>
        </div>
      </section>

      {/* 2. Product Catalogue (6 SKUs + Anime.js Filter Stagger) */}
      <section id="products" className="section section-white" aria-labelledby="products-heading">
        <div className="container">
          <div className="section-header-split" data-reveal>
            <div>
              <span className="eyebrow">Product Catalogue</span>
              <h2 id="products-heading" className="section-title">
                Our tissue paper range
              </h2>
              <p className="section-lead">
                Three softness grades — Regular, Soft, and Extra Soft — across
                27 CM × 27 CM and 27 CM × 30 CM formats, each packed with 60 pulls.
              </p>
            </div>
            <Link to="/products" className="btn-link">
              Full catalogue view <ArrowRight size={15} strokeWidth={1.6} aria-hidden="true" />
            </Link>
          </div>

          <div className="filter-bar" role="group" aria-label="Filter products by size or grade" data-reveal>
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

          <div ref={productGridRef} className="product-grid">
            {visibleProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          <p className="process-disclaimer" data-reveal>
            Catalogue note: Sheet dimensions (27 CM × 27 CM and 27 CM × 30 CM) and
            60-pull counts define our standard range. Ply counts, GSM, carton packing,
            and custom sizes are confirmed in your written quotation.
          </p>
        </div>
      </section>

      {/* 3. About the Company */}
      <section id="about" className="section section-ivory section-bordered" aria-labelledby="about-heading">
        <div className="container split-grid">
          <div className="split-content" data-reveal>
            <span className="eyebrow">About Relax</span>
            <h2 id="about-heading" className="section-title">
              Committed to Quality, Built on Trust.
            </h2>
            <p className="prose-text">
              Relax focuses on straightforward tissue paper manufacturing and
              reliable business-to-business supply. Across our Regular, Soft, and
              Extra Soft lines, our attention stays on consistent paper handling,
              clean presentation, and long-term partnerships.
            </p>
            <p className="prose-text">
              We work closely with wholesale distributors, hotels, restaurants,
              retailers, corporate buyers, and private-label brands to review
              product specifications, pack formats, and recurring supply schedules.
            </p>
            <ul className="feature-checklist">
              <li>
                <Check size={16} strokeWidth={1.7} aria-hidden="true" />
                <span>Consistent product presentation across both 27×27 and 27×30 cm lines</span>
              </li>
              <li>
                <Check size={16} strokeWidth={1.7} aria-hidden="true" />
                <span>Practical bulk carton packing for commercial handling and storage</span>
              </li>
              <li>
                <Check size={16} strokeWidth={1.7} aria-hidden="true" />
                <span>Open consultation on custom packaging and product specifications</span>
              </li>
            </ul>
            <div style={{ paddingTop: '0.5rem' }}>
              <Link to="/about" className="btn btn-secondary">
                Learn More About Us
              </Link>
            </div>
          </div>

          <div className="split-media" data-reveal>
            <img
              src="/images/about-craft.jpg"
              alt="Clean sunlit tissue converting studio table holding white parent tissue rolls and neatly folded paper napkin stacks"
              width={960}
              height={720}
              loading="lazy"
              decoding="async"
            />
          </div>
        </div>
      </section>

      {/* 4. Why Choose Us (Anime.js Stagger on View) */}
      <section className="section section-white section-bordered" aria-labelledby="why-heading">
        <div className="container">
          <div className="section-header" data-reveal>
            <span className="eyebrow">Why Choose Relax</span>
            <h2 id="why-heading" className="section-title">
              Built for dependable business supply
            </h2>
            <p className="section-lead">
              Practical priorities that keep procurement predictable for commercial buyers.
            </p>
          </div>

          <div ref={pillarsRef} className="pillars-grid">
            {whyChooseUsItems.map((pillar) => (
              <article key={pillar.id} className="pillar-card">
                <span className="icon-box">
                  <PillarIcon name={pillar.icon} />
                </span>
                <h3>{pillar.title}</h3>
                <p>{pillar.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Manufacturing Process (GSAP subtle parallax + Anime.js step stagger) */}
      <section id="manufacturing" className="section section-ivory section-bordered" aria-labelledby="process-heading">
        <div className="container">
          <div className="section-header-split" data-reveal>
            <div>
              <span className="eyebrow">Manufacturing Process</span>
              <h2 id="process-heading" className="section-title">
                From parent roll to packaged carton
              </h2>
              <p className="section-lead">
                An organized overview of typical tissue paper converting stages, from
                material selection through hygienic packing and dispatch.
              </p>
            </div>
            <Link to="/manufacturing" className="btn-link">
              View process details <ArrowRight size={15} strokeWidth={1.6} aria-hidden="true" />
            </Link>
          </div>

          <div className="process-media" data-reveal>
            <img
              data-parallax-img
              src="/images/process-converting.jpg"
              alt="Wide crisp white parent tissue paper rolls passing across brushed matte stainless steel converting rollers in a sunlit neutral facility"
              width={1280}
              height={720}
              loading="lazy"
              decoding="async"
            />
          </div>

          <ol ref={stepsRef} className="process-steps">
            {manufacturingSteps.map((step) => (
              <li key={step.number} className="process-step">
                <span className="step-number">Step {step.number}</span>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </li>
            ))}
          </ol>

          <p className="process-disclaimer" data-reveal>
            Illustrative workflow: The stages outlined above represent a standard tissue
            converting flow and should be adjusted to reflect confirmed machinery,
            inspection protocols, and operational capabilities.
          </p>
        </div>
      </section>

      {/* 6. Custom Branding & Private Label */}
      <section id="private-label" className="section section-white section-bordered" aria-labelledby="private-label-heading">
        <div className="container split-grid split-grid-reverse">
          <div className="split-content" data-reveal>
            <span className="eyebrow">Private Label &amp; Custom Packaging</span>
            <h2 id="private-label-heading" className="section-title">
              Your Brand. Our Tissue Solutions.
            </h2>
            <p className="prose-text">
              Looking for tissue products tailored to your business? Discuss custom
              packaging, private-label requirements, product specifications, and
              bulk supply options with our team.
            </p>
            <ul className="feature-checklist">
              <li>
                <Check size={16} strokeWidth={1.7} aria-hidden="true" />
                <span>Custom-branded packaging for 27×27 and 27×30 cm tissue packs</span>
              </li>
              <li>
                <Check size={16} strokeWidth={1.7} aria-hidden="true" />
                <span>Private-label product inquiries for hospitality and retail lines</span>
              </li>
              <li>
                <Check size={16} strokeWidth={1.7} aria-hidden="true" />
                <span>Bulk-order planning matched to agreed packaging quantities</span>
              </li>
              <li>
                <Check size={16} strokeWidth={1.7} aria-hidden="true" />
                <span>Sheet size, pull count, and carton format discussions prior to production</span>
              </li>
            </ul>
            <div style={{ paddingTop: '0.5rem', display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
              <Link
                to="/contact?product=Custom-Branded%20%2F%20Private%20Label#inquiry-form"
                className="btn btn-primary"
              >
                Discuss Your Requirements
              </Link>
              <Link to="/private-label" className="btn btn-secondary">
                Explore Private Label
              </Link>
            </div>
          </div>

          <div className="split-media" data-reveal>
            <img
              src="/images/cat-custom-branded.jpg"
              alt="Unbranded minimalist tissue packaging samples including ivory box, white cube box, napkins wrapped in a muted sage paper band, and stone-wrapped roll"
              width={960}
              height={720}
              loading="lazy"
              decoding="async"
            />
          </div>
        </div>
      </section>

      {/* 7. Industries We Serve (Anime.js Stagger on View) */}
      <section id="industries" className="section section-ivory section-bordered" aria-labelledby="industries-heading">
        <div className="container">
          <div className="section-header" data-reveal>
            <span className="eyebrow">Industries We Serve</span>
            <h2 id="industries-heading" className="section-title">
              Supporting everyday hygiene across commercial sectors
            </h2>
            <p className="section-lead">
              Supplying structured tissue paper formats matched to operational needs
              in hospitality, dining, retail, corporate, and institutional spaces.
            </p>
          </div>

          <div ref={industriesRef} className="industries-grid">
            {industriesServed.map((industry) => (
              <article key={industry.id} className="industry-card">
                <span className="icon-box">
                  <IndustryIcon name={industry.icon} />
                </span>
                <div>
                  <h3>{industry.title}</h3>
                  <p>{industry.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Honest Quality Overview */}
      <section className="section section-white section-bordered" aria-labelledby="quality-heading">
        <div className="container">
          <div className="quality-band" data-reveal>
            <div>
              <span className="eyebrow">Quality &amp; Transparency</span>
              <h2 id="quality-heading" className="section-title" style={{ marginBottom: '1rem' }}>
                Clear specifications, honest communication
              </h2>
              <p className="prose-text">
                We publish product details transparently and confirm every ply count,
                dimension, carton quantity, and packaging finish in writing during
                quotation. Verified client references, certifications, and sample packs
                can be provided directly as they are approved for release.
              </p>
              <div style={{ marginTop: '1.75rem' }}>
                <Link to="/contact#inquiry-form" className="btn btn-primary">
                  Request Product Specifications
                </Link>
              </div>
            </div>
            <div className="quality-metrics">
              <div className="quality-note-card">
                <strong>Two Standard Sizes</strong>
                <span>27 CM × 27 CM and 27 CM × 30 CM formats for versatile use.</span>
              </div>
              <div className="quality-note-card">
                <strong>Three Softness Grades</strong>
                <span>Regular, Soft, and Extra Soft options across 60-pull packs.</span>
              </div>
              <div className="quality-note-card">
                <strong>Bulk Coordination</strong>
                <span>Order schedules aligned to wholesale and hospitality demand.</span>
              </div>
              <div className="quality-note-card">
                <strong>Custom Branding</strong>
                <span>Private-label sleeves and cartons reviewed on inquiry.</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 9. Frequently Asked Questions */}
      <section id="faq" className="section section-ivory section-bordered" aria-labelledby="faq-heading">
        <div className="container" data-reveal>
          <div className="section-header">
            <span className="eyebrow">Frequently Asked Questions</span>
            <h2 id="faq-heading" className="section-title">
              Common questions from business buyers
            </h2>
          </div>
          <FaqAccordion headingId="faq-heading" />
        </div>
      </section>

      {/* 10. Business Inquiry & Contact Preview */}
      <section className="section section-white section-bordered" aria-labelledby="home-inquiry-heading">
        <div className="container">
          <div className="section-header" data-reveal>
            <span className="eyebrow">Get in Touch</span>
            <h2 id="home-inquiry-heading" className="section-title">
              Start your bulk or custom-packaging inquiry
            </h2>
            <p className="section-lead">
              Tell us which tissue grade and sheet size you need and our team will
              prepare a tailored response with specification and ordering details.
            </p>
          </div>
          <div className="form-layout" data-reveal>
            <InquiryForm headingId="home-form-title" />
            <ContactDetailsCard />
          </div>
        </div>
      </section>
    </div>
  );
}
