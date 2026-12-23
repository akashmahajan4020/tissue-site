import { useEffect } from 'react';
import { siteConfig } from '../data/siteConfig';

interface PageMetaProps {
  title: string;
  description: string;
}

/**
 * Updates document title and meta description cleanly for client-side routes.
 */
export function PageMeta({ title, description }: PageMetaProps) {
  useEffect(() => {
    const fullTitle = title === 'Home'
      ? `${siteConfig.brandName} — Tissue Paper Manufacturer & B2B Supplier`
      : `${title} | ${siteConfig.brandName}`;
    document.title = fullTitle;

    const updateMeta = (selector: string, content: string) => {
      const el = document.querySelector<HTMLMetaElement>(selector);
      if (el) el.setAttribute('content', content);
    };

    updateMeta('meta[name="description"]', description);
    updateMeta('meta[property="og:title"]', fullTitle);
    updateMeta('meta[property="og:description"]', description);
    updateMeta('meta[name="twitter:title"]', fullTitle);
    updateMeta('meta[name="twitter:description"]', description);
  }, [title, description]);

  return null;
}
