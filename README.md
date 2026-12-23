# Relax — Tissue Paper Manufacturing Website

A minimal, responsive B2B website for **Relax**, built with React, TypeScript, and Vite using a strict solid monochromatic neutral palette (`#F7F5F0` warm ivory, `#FFFFFF` white, `#292B28` deep charcoal, `#77776A` / `#5D5E53` muted greys, `#E5E1D8` soft stone, and `#A6B2A0` muted sage accent).

## Included Pages & Features

- **Home (`/`)**: Hero showcase, filterable 10-category product grid, About Us split, 4-pillar Why Choose Us, 6-step Manufacturing Process, Private Label showcase, Industries We Serve, Quality & Transparency overview, native accessible FAQ accordion, and embedded validated Inquiry Form.
- **About Us (`/about`)**: Company focus, B2B capabilities, and core principles.
- **Products (`/products`)**: Filterable 6-SKU catalogue (Regular, Soft, and Extra Soft across `27 CM × 27 CM` and `27 CM × 30 CM`, 60 pulls per pack).
- **Product Details (`/products/:slug`)**: Dedicated page per SKU with highlights, editable specification table, applications, related products, and pre-selected **Request a Quote** link.
- **Manufacturing Process (`/manufacturing`)**: Full 6-stage illustrative converting overview.
- **Private Label (`/private-label`)**: Custom branding and packaging inquiry details.
- **Industries We Serve (`/industries`)**: Hospitality, food-service, retail, wholesale, corporate, healthcare, and institutional applications.
- **Contact Us (`/contact`)**: Validated B2B quotation form with anti-spam honeypot, contact details card, conditional WhatsApp link, and conditional map embed.
- **Legal Pages (`/privacy`, `/terms`)**: Editable placeholder templates for legal review.
- **Custom 404 Page (`*`)**: Clean fallback for unknown routes.

## Quick Start

```bash
npm install
cp .env.example .env
npm run dev
```

For production verification:

```bash
npm run typecheck
npm run build
npm run preview
```

## Environment Variables (`.env`)

All business details and integration endpoints are configurable without hardcoding secrets:

| Variable | Purpose |
| --- | --- |
| `VITE_INQUIRY_ENDPOINT` | Backend `POST` URL receiving inquiry JSON payloads. When empty, the form validates locally and honestly displays an integration notice instead of pretending to send inquiries. |
| `VITE_SITE_URL` | Canonical production URL (e.g., `https://yourdomain.com`). |
| `VITE_COMPANY_EMAIL` | Verified business email address. |
| `VITE_COMPANY_PHONE` | Verified phone number. |
| `VITE_COMPANY_WHATSAPP` | Digits-only international WhatsApp number (enables the floating WhatsApp button & footer link only when set). |
| `VITE_COMPANY_ADDRESS` | Verified registered business or factory address. |
| `VITE_COMPANY_HOURS` | Verified business operating hours. |
| `VITE_MAP_EMBED_URL` | Verified HTTPS map embed URL (renders iframe on Contact page only when set). |

## Inquiry Form Integration

The frontend sends a `POST` request with `Content-Type: application/json` containing:

```json
{
  "fullName": "...",
  "companyName": "...",
  "email": "...",
  "phone": "...",
  "productCategory": "...",
  "quantity": "...",
  "packaging": "...",
  "location": "...",
  "message": "...",
  "website": "",
  "submittedAt": "2026-...",
  "source": "Relax Website Quote Form"
}
```

### Option A: Third-party form service (e.g., Formspree / Web3Forms / custom API)
Set `VITE_INQUIRY_ENDPOINT` to your service endpoint URL.

### Option B: Optional PHP handler (WAMP / Apache)
An example server handler is provided at `server/inquiry-example.php`. Before deploying it:
1. Configure `RELAX_INQUIRY_RECIPIENT` in your server environment.
2. Replace native `mail()` with authenticated SMTP (e.g., PHPMailer or Symfony Mailer).
3. Deploy the file and set `VITE_INQUIRY_ENDPOINT` to its public HTTPS URL.

## Customizing Content & Assets

- **Brand Logo**: `src/components/RelaxLogo.tsx` and `public/favicon.svg`
- **Products & Specifications**: `src/data/products.ts` (remove unused categories and replace placeholder specs with verified SKU values)
- **Process Steps, Industries & FAQs**: `src/data/content.ts`
- **Images**: `public/images/` (all photography generated specifically for the Relax warm-ivory visual system)
- **SEO Files**: Update `https://example.com` in `public/sitemap.xml` and uncomment the sitemap line in `public/robots.txt` once your domain is live.

## Deployment (Apache / WAMP)

1. Run `npm run build`.
2. Copy the contents of `dist/` (including `public/.htaccess`) to your Apache document root.
3. Ensure `mod_rewrite` is enabled so SPA routes resolve cleanly to `index.html`.
