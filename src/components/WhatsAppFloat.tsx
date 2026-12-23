import { MessageCircle } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';

/**
 * Renders only when a valid company WhatsApp number is configured
 * via VITE_COMPANY_WHATSAPP.
 */
export function WhatsAppFloat() {
  if (!siteConfig.hasVerifiedWhatsapp) {
    return null;
  }

  return (
    <a
      href={`https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(
        'Hello Relax, I would like to request a quote for bulk tissue paper products.'
      )}`}
      target="_blank"
      rel="noopener noreferrer"
      className="whatsapp-float"
      aria-label="Chat with Relax on WhatsApp"
    >
      <MessageCircle size={18} strokeWidth={1.7} aria-hidden="true" />
      <span>WhatsApp</span>
    </a>
  );
}
