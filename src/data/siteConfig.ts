/**
 * Centralized brand and environment-backed configuration for Relax.
 *
 * All business contact details read from Vite environment variables first.
 * When unset, clear editable placeholders are shown so the site never
 * publishes fabricated phone numbers, addresses, or emails.
 */

export interface SiteConfig {
  brandName: string;
  tagline: string;
  legalName: string;
  inquiryEndpoint: string;
  siteUrl: string;
  email: string;
  hasVerifiedEmail: boolean;
  phone: string;
  hasVerifiedPhone: boolean;
  whatsappNumber: string;
  hasVerifiedWhatsapp: boolean;
  address: string;
  hasVerifiedAddress: boolean;
  businessHours: string;
  hasVerifiedHours: boolean;
  mapEmbedUrl: string;
  hasVerifiedMap: boolean;
}

const rawEmail = (import.meta.env.VITE_COMPANY_EMAIL ?? '').trim();
const rawPhone = (import.meta.env.VITE_COMPANY_PHONE ?? '').trim();
const rawWhatsapp = (import.meta.env.VITE_COMPANY_WHATSAPP ?? '').replace(/[^\d]/g, '');
const rawAddress = (import.meta.env.VITE_COMPANY_ADDRESS ?? '').trim();
const rawHours = (import.meta.env.VITE_COMPANY_HOURS ?? '').trim();
const rawMap = (import.meta.env.VITE_MAP_EMBED_URL ?? '').trim();
const rawEndpoint = (import.meta.env.VITE_INQUIRY_ENDPOINT ?? '').trim();
const rawSiteUrl = (import.meta.env.VITE_SITE_URL ?? '').trim();

export const siteConfig: SiteConfig = {
  brandName: 'Relax',
  tagline: 'Quality Tissue Paper. Made for Everyday Care.',
  legalName: 'Relax Tissue Paper Manufacturing & Supply',
  inquiryEndpoint: rawEndpoint,
  siteUrl: rawSiteUrl,
  email: rawEmail || '[Add verified business email via VITE_COMPANY_EMAIL]',
  hasVerifiedEmail: rawEmail.length > 0,
  phone: rawPhone || '[Add verified phone number via VITE_COMPANY_PHONE]',
  hasVerifiedPhone: rawPhone.length > 0,
  whatsappNumber: rawWhatsapp,
  hasVerifiedWhatsapp: rawWhatsapp.length >= 8,
  address: rawAddress || '[Add registered business address via VITE_COMPANY_ADDRESS]',
  hasVerifiedAddress: rawAddress.length > 0,
  businessHours: rawHours || '[Add business hours via VITE_COMPANY_HOURS]',
  hasVerifiedHours: rawHours.length > 0,
  mapEmbedUrl: rawMap,
  hasVerifiedMap: rawMap.startsWith('https://'),
};
