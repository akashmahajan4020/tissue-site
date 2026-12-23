import { Link } from 'react-router-dom';
import { PageMeta } from '../components/PageMeta';
import { IndustryIcon } from '../components/IconMap';
import { CtaBand } from '../components/CtaBand';
import { industriesServed } from '../data/content';
import { useAnimeStaggerOnView, useScrollMotion } from '../hooks/useMotion';

export function IndustriesPage() {
  const pageRef = useScrollMotion();
  const gridRef = useAnimeStaggerOnView<HTMLDivElement>('.industry-card', 55);
  return (
    <div ref={pageRef} className="page-enter">
      <PageMeta
        title="Industries We Serve"
        description="Relax supplies tissue paper products tailored for hotels, restaurants, retailers, wholesale distributors, offices, healthcare facilities, and institutional buyers."
      />

      <section className="page-hero">
        <div className="container">
          <nav aria-label="Breadcrumb">
            <ol className="breadcrumb">
              <li><Link to="/">Home</Link></li>
              <li aria-current="page">Industries We Serve</li>
            </ol>
          </nav>
          <span className="eyebrow">Commercial Sectors</span>
          <h1 className="page-hero-title" tabIndex={-1}>
            Serving businesses with dependable paper essentials
          </h1>
          <p className="section-lead">
            From guest rooms and dining tables to corporate offices and wholesale
            distribution networks, our product categories are organized around real
            commercial applications.
          </p>
        </div>
      </section>

      <section className="section section-white">
        <div className="container">
          <div ref={gridRef} className="industries-grid">
            {industriesServed.map((industry) => (
              <article key={industry.id} className="industry-card">
                <span className="icon-box">
                  <IndustryIcon name={industry.icon} />
                </span>
                <div>
                  <h2>{industry.title}</h2>
                  <p>{industry.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        title="Ordering for a hotel, restaurant, or distribution channel?"
        description="Tell us about your usage requirements and we will suggest suitable tissue formats and pack configurations."
      />
    </div>
  );
}
