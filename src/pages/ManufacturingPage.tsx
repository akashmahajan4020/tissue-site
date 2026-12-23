import { Link } from 'react-router-dom';
import { PageMeta } from '../components/PageMeta';
import { CtaBand } from '../components/CtaBand';
import { manufacturingSteps } from '../data/content';
import { useAnimeStaggerOnView, useScrollMotion } from '../hooks/useMotion';

export function ManufacturingPage() {
  const pageRef = useScrollMotion();
  const stepsRef = useAnimeStaggerOnView<HTMLOListElement>('.process-step', 70);
  return (
    <div ref={pageRef} className="page-enter">
      <PageMeta
        title="Manufacturing Process"
        description="Explore the illustrative six-stage tissue paper converting workflow from parent roll selection to hygienic packaging and dispatch."
      />

      <section className="page-hero">
        <div className="container">
          <nav aria-label="Breadcrumb">
            <ol className="breadcrumb">
              <li><Link to="/">Home</Link></li>
              <li aria-current="page">Manufacturing Process</li>
            </ol>
          </nav>
          <span className="eyebrow">Operations Overview</span>
          <h1 className="page-hero-title" tabIndex={-1}>
            Thoughtful converting from raw roll to carton
          </h1>
          <p className="section-lead">
            An organized view of how tissue paper products typically move through
            material selection, converting, inspection, packing, and dispatch.
          </p>
        </div>
      </section>

      <section className="section section-white">
        <div className="container">
          <div className="process-media">
            <img
              data-parallax-img
              src="/images/process-converting.jpg"
              alt="Wide crisp white parent tissue paper rolls passing across brushed matte stainless steel converting rollers in a sunlit neutral facility"
              width={1280}
              height={720}
              fetchPriority="high"
            />
          </div>

          <ol ref={stepsRef} className="process-steps">
            {manufacturingSteps.map((step) => (
              <li key={step.number} className="process-step">
                <span className="step-number">Step {step.number}</span>
                <h2>{step.title}</h2>
                <p>{step.description}</p>
              </li>
            ))}
          </ol>

          <p className="process-disclaimer">
            Important note: The steps described above provide an illustrative
            converting workflow only. Update this page with verified machinery,
            internal quality procedures, and facility details once confirmed.
          </p>
        </div>
      </section>

      <CtaBand
        title="Have technical questions about a product run?"
        description="Share your preferred ply, embossing, or packaging requirements and our team will review feasibility with you."
      />
    </div>
  );
}
