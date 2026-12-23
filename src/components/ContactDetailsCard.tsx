import { Clock, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';

export function ContactDetailsCard() {
  return (
    <aside className="contact-info-card" aria-label="Company contact details">
      <div>
        <span className="eyebrow" style={{ marginBottom: '0.75rem' }}>Direct Details</span>
        <h2 style={{ fontSize: 'var(--text-xl)', marginBottom: '0.5rem' }}>{siteConfig.legalName}</h2>
        <p className="prose-text" style={{ fontSize: 'var(--text-sm)' }}>
          Reach out for bulk inquiries, private-label discussions, or product specification sheets.
        </p>
      </div>

      <ul className="contact-detail-list">
        <li className="contact-detail-item">
          <span className="icon-box" aria-hidden="true">
            <MapPin size={18} strokeWidth={1.5} />
          </span>
          <div>
            <span className="contact-detail-label">Business Address</span>
            <span className={`contact-detail-value ${siteConfig.hasVerifiedAddress ? '' : 'contact-placeholder'}`}>
              {siteConfig.address}
            </span>
          </div>
        </li>

        <li className="contact-detail-item">
          <span className="icon-box" aria-hidden="true">
            <Phone size={18} strokeWidth={1.5} />
          </span>
          <div>
            <span className="contact-detail-label">Phone</span>
            {siteConfig.hasVerifiedPhone ? (
              <a href={`tel:${siteConfig.phone}`} className="contact-detail-value">
                {siteConfig.phone}
              </a>
            ) : (
              <span className="contact-detail-value contact-placeholder">{siteConfig.phone}</span>
            )}
          </div>
        </li>

        <li className="contact-detail-item">
          <span className="icon-box" aria-hidden="true">
            <Mail size={18} strokeWidth={1.5} />
          </span>
          <div>
            <span className="contact-detail-label">Email</span>
            {siteConfig.hasVerifiedEmail ? (
              <a href={`mailto:${siteConfig.email}`} className="contact-detail-value">
                {siteConfig.email}
              </a>
            ) : (
              <span className="contact-detail-value contact-placeholder">{siteConfig.email}</span>
            )}
          </div>
        </li>

        <li className="contact-detail-item">
          <span className="icon-box" aria-hidden="true">
            <Clock size={18} strokeWidth={1.5} />
          </span>
          <div>
            <span className="contact-detail-label">Business Hours</span>
            <span className={`contact-detail-value ${siteConfig.hasVerifiedHours ? '' : 'contact-placeholder'}`}>
              {siteConfig.businessHours}
            </span>
          </div>
        </li>

        {siteConfig.hasVerifiedWhatsapp && (
          <li className="contact-detail-item">
            <span className="icon-box" aria-hidden="true">
              <MessageCircle size={18} strokeWidth={1.5} />
            </span>
            <div>
              <span className="contact-detail-label">WhatsApp Business</span>
              <a
                href={`https://wa.me/${siteConfig.whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-link"
              >
                Start a WhatsApp chat
              </a>
            </div>
          </li>
        )}
      </ul>

      {!siteConfig.hasVerifiedEmail && (
        <p className="spec-note">
          Placeholder contact fields update automatically once verified values are added in your environment configuration (<code>.env</code>).
        </p>
      )}
    </aside>
  );
}
