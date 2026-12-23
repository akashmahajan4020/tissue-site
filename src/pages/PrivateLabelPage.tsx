import { Link } from 'react-router-dom';
import { Check } from 'lucide-react';
import { PageMeta } from '../components/PageMeta';
import { CtaBand } from '../components/CtaBand';
import { useAnimeStaggerOnView, useScrollMotion } from '../hooks/useMotion';

const customizationAreas = [
  {
    title: 'Custom-Branded Packaging',
    description:
      'Discuss matte cartons, cube pop-up boxes, printed sleeves, and wrapped napkin packs aligned to your visual identity.',
  },
  {
    title: 'Private-Label Product Lines',
    description:
      'Explore tissue categories produced and packed under your brand name for hospitality groups, supermarkets, and distributors.',
  },
  {
    title: 'Bulk-Order Planning',
    description:
      'Align minimum order quantities, palletization or master carton counts, and replenishment timing with your demand.',
  },
  {
    title: 'Size & Format Review',
    description:
      'Confirm preferred sheet dimensions, ply options, embossing patterns, and core specifications before production begins.',
  },
];

export function PrivateLabelPage() {
  const pageRef = useScrollMotion();
  const cardsRef = useAnimeStaggerOnView<HTMLDivElement>('.pillar-card', 65);
  return (
    <div ref={pageRef} className="page-enter">
      <PageMeta
        title="Private Label & Custom Packaging"
        description="Partner with Relax for custom-branded tissue paper packaging, private-label facial boxes, printed napkins, and wholesale bulk orders."
      />

      <section className="page-hero">
        <div className="container">
          <nav aria-label="Breadcrumb">
            <ol className="breadcrumb">
              <li><Link to="/">Home</Link></li>
              <li aria-current="page">Private Label</li>
            </ol>
          </nav>
          <span className="eyebrow">Custom Branding &amp; Private Label</span>
          <h1 className="page-hero-title" tabIndex={-1}>
            Your Brand. Our Tissue Solutions.
          </h1>
          <p className="section-lead">
            Looking for tissue products tailored to your business? Discuss custom
            packaging, private-label requirements, product specifications, and
            bulk supply options with our team.
          </p>
        </div>
      </section>

      <section className="section section-white">
        <div className="container split-grid">
          <div className="split-media">
            <img
              src="/images/cat-custom-branded.jpg"
              alt="Unbranded minimalist tissue packaging samples including ivory box, white cube box, napkins wrapped in a muted sage paper band, and stone-wrapped roll"
              width={960}
              height={720}
              fetchPriority="high"
            />
          </div>

          <div className="split-content">
            <h2 className="section-title">Calm, cohesive packaging for your brand</h2>
            <p className="prose-text">
              Whether you operate a boutique hotel, restaurant group, supermarket
              chain, or distribution business, custom-branded tissue packaging helps
              maintain a consistent guest and shelf experience.
            </p>
            <ul className="feature-checklist">
              <li>
                <Check size={16} strokeWidth={1.7} aria-hidden="true" />
                <span>Facial tissue boxes, cube pop-up cartons, and soft packs</span>
              </li>
              <li>
                <Check size={16} strokeWidth={1.7} aria-hidden="true" />
                <span>Paper napkins with optional belly-bands or printed wraps</span>
              </li>
              <li>
                <Check size={16} strokeWidth={1.7} aria-hidden="true" />
                <span>Kitchen rolls and toilet tissue multipack outer sleeves</span>
              </li>
              <li>
                <Check size={16} strokeWidth={1.7} aria-hidden="true" />
                <span>Specification, MOQ, and artwork review prior to confirmation</span>
              </li>
            </ul>
            <div style={{ paddingTop: '0.5rem' }}>
              <Link
                to="/contact?product=Custom-Branded%20%2F%20Private%20Label#inquiry-form"
                className="btn btn-primary"
              >
                Discuss Your Requirements
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-ivory section-bordered">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">Collaboration Scope</span>
            <h2 className="section-title">How private-label inquiries work</h2>
          </div>
          <div ref={cardsRef} className="pillars-grid">
            {customizationAreas.map((area, index) => (
              <article key={area.title} className="pillar-card">
                <span className="step-number">0{index + 1}</span>
                <h3>{area.title}</h3>
                <p>{area.description}</p>
              </article>
            ))}
          </div>
          <p className="process-disclaimer">
            Availability note: Specific print finishes, box structures, sample
            policies, and minimum order quantities depend on confirmed production
            capabilities and are detailed in your formal quotation.
          </p>
        </div>
      </section>

      <CtaBand
        title="Ready to explore custom packaging?"
        description="Send us your target product category and estimated volume to start a private-label conversation."
        primaryLabel="Discuss Your Requirements"
        primaryTo="/contact?product=Custom-Branded%20%2F%20Private%20Label#inquiry-form"
      />
    </div>
  );
}
