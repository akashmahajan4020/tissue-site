import { Link } from 'react-router-dom';
import { Check } from 'lucide-react';
import { PageMeta } from '../components/PageMeta';
import { PillarIcon } from '../components/IconMap';
import { CtaBand } from '../components/CtaBand';
import { whyChooseUsItems } from '../data/content';
import { useAnimeStaggerOnView, useScrollMotion } from '../hooks/useMotion';

export function AboutPage() {
  const pageRef = useScrollMotion();
  const pillarsRef = useAnimeStaggerOnView<HTMLDivElement>('.pillar-card', 65);
  return (
    <div ref={pageRef} className="page-enter">
      <PageMeta
        title="About Us"
        description="Learn about Relax, our approach to tissue paper manufacturing and supply, quality focus, and B2B support for hospitality, retail, and wholesale buyers."
      />

      <section className="page-hero">
        <div className="container">
          <nav aria-label="Breadcrumb">
            <ol className="breadcrumb">
              <li><Link to="/">Home</Link></li>
              <li aria-current="page">About Us</li>
            </ol>
          </nav>
          <span className="eyebrow">About Relax</span>
          <h1 className="page-hero-title" tabIndex={-1}>
            Committed to Quality, Built on Trust.
          </h1>
          <p className="section-lead">
            Relax delivers calm, dependable tissue paper products shaped around
            everyday hygiene, neat presentation, and long-term business partnerships.
          </p>
        </div>
      </section>

      <section className="section section-white">
        <div className="container split-grid">
          <div className="split-content">
            <h2 className="section-title">Practical manufacturing &amp; B2B supply focus</h2>
            <p className="prose-text">
              Whether supplying boxed facial tissues for guest rooms, embossed dining
              napkins for restaurants, or bulk M-fold towels for commercial washrooms,
              we prioritize consistency across paper selection, cutting, folding, and
              carton packing.
            </p>
            <p className="prose-text">
              Company profile details such as founding year, facility location,
              production capacity, and verified certifications can be added directly
              here once confirmed for publication.
            </p>
            <ul className="feature-checklist">
              <li>
                <Check size={16} strokeWidth={1.7} aria-hidden="true" />
                <span>Dedicated range covering tabletop, hospitality, and washroom formats</span>
              </li>
              <li>
                <Check size={16} strokeWidth={1.7} aria-hidden="true" />
                <span>Flexible bulk packing discussions tailored to distributor logistics</span>
              </li>
              <li>
                <Check size={16} strokeWidth={1.7} aria-hidden="true" />
                <span>Transparent specification confirmation before production begins</span>
              </li>
              <li>
                <Check size={16} strokeWidth={1.7} aria-hidden="true" />
                <span>Private-label and custom-packaging collaboration on inquiry</span>
              </li>
            </ul>
          </div>
          <div className="split-media">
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

      <section className="section section-ivory section-bordered">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">Our Approach</span>
            <h2 className="section-title">Four principles guiding every order</h2>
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

      <CtaBand />
    </div>
  );
}
