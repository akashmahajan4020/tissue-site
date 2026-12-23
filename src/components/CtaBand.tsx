import { Link } from 'react-router-dom';

interface CtaBandProps {
  title?: string;
  description?: string;
  primaryLabel?: string;
  primaryTo?: string;
}

export function CtaBand({
  title = 'Planning a bulk order or private-label line?',
  description = 'Share your target product category, estimated quantity, and packaging notes. Our team will review your requirements and prepare a tailored quotation.',
  primaryLabel = 'Request a Quote',
  primaryTo = '/contact#inquiry-form',
}: CtaBandProps) {
  return (
    <section className="cta-band">
      <div className="container cta-band-inner">
        <div>
          <h2>{title}</h2>
          <p>{description}</p>
        </div>
        <Link to={primaryTo} className="btn btn-ghost-dark">
          {primaryLabel}
        </Link>
      </div>
    </section>
  );
}
