import { useEffect, useRef, useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { formatProductOption, products } from '../data/products';
import { siteConfig } from '../data/siteConfig';

interface InquiryFormProps {
  defaultProduct?: string;
  headingId?: string;
}

interface FormValues {
  fullName: string;
  companyName: string;
  email: string;
  phone: string;
  productCategory: string;
  quantity: string;
  packaging: string;
  location: string;
  message: string;
  website: string; // Honeypot spam trap
}

type FieldKey = keyof FormValues;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_PATTERN = /^\+?[0-9\s\-().]{7,20}$/;

function validateField(name: FieldKey, value: string): string {
  const trimmed = value.trim();
  switch (name) {
    case 'fullName':
      if (!trimmed) return 'Please enter your full name.';
      if (trimmed.length < 2) return 'Full name should be at least 2 characters.';
      return '';
    case 'companyName':
      if (!trimmed) return 'Please enter your company or organization name.';
      return '';
    case 'email':
      if (!trimmed) return 'Please enter your business email address.';
      if (!EMAIL_PATTERN.test(trimmed)) return 'Please enter a valid email address (e.g. name@company.com).';
      return '';
    case 'phone':
      if (!trimmed) return 'Please enter a phone number including country code.';
      if (!PHONE_PATTERN.test(trimmed)) return 'Please enter a valid phone number with country code (e.g. +91 98765 43210).';
      return '';
    case 'productCategory':
      if (!trimmed) return 'Please select a product category.';
      return '';
    default:
      return '';
  }
}

const REQUIRED_FIELDS: FieldKey[] = [
  'fullName',
  'companyName',
  'email',
  'phone',
  'productCategory',
];

export function InquiryForm({ defaultProduct = '', headingId = 'inquiry-form-heading' }: InquiryFormProps) {
  const [values, setValues] = useState<FormValues>({
    fullName: '',
    companyName: '',
    email: '',
    phone: '',
    productCategory: defaultProduct,
    quantity: '',
    packaging: '',
    location: '',
    message: '',
    website: '',
  });
  const [errors, setErrors] = useState<Partial<Record<FieldKey, string>>>({});
  const [touched, setTouched] = useState<Partial<Record<FieldKey, boolean>>>({});
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<{
    type: 'success' | 'error' | 'info';
    text: string;
  } | null>(null);

  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (defaultProduct) {
      setValues((prev) => ({ ...prev, productCategory: defaultProduct }));
      setErrors((prev) => ({ ...prev, productCategory: '' }));
    }
  }, [defaultProduct]);

  const handleChange = (name: FieldKey, value: string) => {
    setValues((prev) => ({ ...prev, [name]: value }));
    // Clear error as soon as the user begins correcting the field
    if (errors[name]) {
      const nextError = validateField(name, value);
      if (!nextError) {
        setErrors((prev) => ({ ...prev, [name]: '' }));
      }
    }
  };

  const handleBlur = (name: FieldKey) => {
    if (!touched[name] && !values[name].trim()) return;
    setTouched((prev) => ({ ...prev, [name]: true }));
    const message = validateField(name, values[name]);
    setErrors((prev) => ({ ...prev, [name]: message }));
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setStatus(null);

    // Silent drop if honeypot was filled by automated bots
    if (values.website.trim() !== '') {
      setStatus({
        type: 'info',
        text: 'Thank you. Your submission has been processed.',
      });
      return;
    }

    const nextErrors: Partial<Record<FieldKey, string>> = {};
    const nextTouched: Partial<Record<FieldKey, boolean>> = {};
    let firstInvalidName: FieldKey | null = null;

    for (const field of REQUIRED_FIELDS) {
      nextTouched[field] = true;
      const err = validateField(field, values[field]);
      if (err) {
        nextErrors[field] = err;
        if (!firstInvalidName) firstInvalidName = field;
      }
    }

    setTouched((prev) => ({ ...prev, ...nextTouched }));
    setErrors(nextErrors);

    if (firstInvalidName) {
      const el = formRef.current?.querySelector<HTMLElement>(`[name="${firstInvalidName}"]`);
      el?.focus();
      setStatus({
        type: 'error',
        text: 'Please review and complete the highlighted required fields before submitting.',
      });
      return;
    }

    // Honest behavior when backend endpoint is not yet configured
    if (!siteConfig.inquiryEndpoint) {
      setStatus({
        type: 'info',
        text: 'Form validation passed. Online delivery is not yet connected because VITE_INQUIRY_ENDPOINT is not configured. Configure your backend endpoint (see .env.example or server/inquiry-example.php) to enable live inquiry submissions.',
      });
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch(siteConfig.inquiryEndpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          ...values,
          submittedAt: new Date().toISOString(),
          source: 'Relax Website Quote Form',
        }),
      });

      const payload = await response.json().catch(() => null);

      if (!response.ok) {
        const message =
          (payload && typeof payload.message === 'string' && payload.message) ||
          'We could not submit your inquiry right now. Please try again or reach out using the contact details provided.';
        setStatus({ type: 'error', text: message });
        return;
      }

      setStatus({
        type: 'success',
        text: 'Thank you for your inquiry. Our team has received your requirements and will respond with relevant product and quotation details.',
      });
      setValues({
        fullName: '',
        companyName: '',
        email: '',
        phone: '',
        productCategory: '',
        quantity: '',
        packaging: '',
        location: '',
        message: '',
        website: '',
      });
      setTouched({});
      setErrors({});
    } catch {
      setStatus({
        type: 'error',
        text: 'Network error while sending your inquiry. Please verify your connection and try again.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form
      ref={formRef}
      id="inquiry-form"
      className="inquiry-card"
      method="POST"
      action={siteConfig.inquiryEndpoint || '#inquiry-form'}
      onSubmit={handleSubmit}
      noValidate
      aria-labelledby={headingId}
    >
      <h2 id={headingId} className="section-title" style={{ fontSize: 'var(--text-2xl)', marginBottom: '0.5rem' }}>
        Request a Business Quotation
      </h2>
      <p className="prose-text" style={{ fontSize: 'var(--text-sm)', marginBottom: '1.75rem' }}>
        Share your product interest, estimated volume, and packaging requirements.
        Fields marked with <span aria-hidden="true" className="form-required">*</span> are required.
      </p>

      {!siteConfig.inquiryEndpoint && (
        <div className="form-status form-status-info" role="note">
          <strong>Integration Notice:</strong> This inquiry form is ready for
          connection via <code>VITE_INQUIRY_ENDPOINT</code>. Until a live backend
          or email service is configured, submissions are validated locally and
          not dispatched externally.
        </div>
      )}

      {status && (
        <div
          className={`form-status ${
            status.type === 'success'
              ? 'form-status-success'
              : status.type === 'error'
                ? 'form-status-error'
                : 'form-status-info'
          }`}
          role={status.type === 'error' ? 'alert' : 'status'}
          aria-live="polite"
        >
          {status.text}
        </div>
      )}

      {/* Honeypot anti-spam field — hidden from humans and assistive tech */}
      <div className="visually-hidden" aria-hidden="true">
        <label htmlFor="relax-hp-website">Leave this field empty</label>
        <input
          id="relax-hp-website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={values.website}
          onChange={(e) => handleChange('website', e.target.value)}
        />
      </div>

      <div className="form-grid form-grid-2">
        <div className="form-field">
          <label htmlFor="fullName" className="form-label">
            Full Name <span className="form-required" aria-hidden="true">*</span>
          </label>
          <input
            id="fullName"
            name="fullName"
            type="text"
            required
            autoComplete="name"
            enterKeyHint="next"
            className="form-input"
            value={values.fullName}
            onChange={(e) => handleChange('fullName', e.target.value)}
            onBlur={() => handleBlur('fullName')}
            aria-invalid={Boolean(errors.fullName)}
            aria-describedby={errors.fullName ? 'fullName-error' : undefined}
          />
          {errors.fullName && (
            <span id="fullName-error" className="form-error">{errors.fullName}</span>
          )}
        </div>

        <div className="form-field">
          <label htmlFor="companyName" className="form-label">
            Company Name <span className="form-required" aria-hidden="true">*</span>
          </label>
          <input
            id="companyName"
            name="companyName"
            type="text"
            required
            autoComplete="organization"
            enterKeyHint="next"
            className="form-input"
            value={values.companyName}
            onChange={(e) => handleChange('companyName', e.target.value)}
            onBlur={() => handleBlur('companyName')}
            aria-invalid={Boolean(errors.companyName)}
            aria-describedby={errors.companyName ? 'companyName-error' : undefined}
          />
          {errors.companyName && (
            <span id="companyName-error" className="form-error">{errors.companyName}</span>
          )}
        </div>

        <div className="form-field">
          <label htmlFor="email" className="form-label">
            Business Email <span className="form-required" aria-hidden="true">*</span>
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            autoComplete="email"
            autoCapitalize="none"
            autoCorrect="off"
            spellCheck={false}
            enterKeyHint="next"
            className="form-input"
            value={values.email}
            onChange={(e) => handleChange('email', e.target.value)}
            onBlur={() => handleBlur('email')}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? 'email-error' : undefined}
          />
          {errors.email && (
            <span id="email-error" className="form-error">{errors.email}</span>
          )}
        </div>

        <div className="form-field">
          <label htmlFor="phone" className="form-label">
            Phone Number (with country code) <span className="form-required" aria-hidden="true">*</span>
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            required
            autoComplete="tel"
            inputMode="tel"
            enterKeyHint="next"
            placeholder="+91 00000 00000"
            className="form-input"
            value={values.phone}
            onChange={(e) => handleChange('phone', e.target.value)}
            onBlur={() => handleBlur('phone')}
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? 'phone-error' : 'phone-hint'}
          />
          {errors.phone ? (
            <span id="phone-error" className="form-error">{errors.phone}</span>
          ) : (
            <span id="phone-hint" className="form-hint">Include country code for regional or international inquiries.</span>
          )}
        </div>

        <div className="form-field">
          <label htmlFor="productCategory" className="form-label">
            Product Category <span className="form-required" aria-hidden="true">*</span>
          </label>
          <select
            id="productCategory"
            name="productCategory"
            required
            className="form-select"
            value={values.productCategory}
            onChange={(e) => handleChange('productCategory', e.target.value)}
            onBlur={() => handleBlur('productCategory')}
            aria-invalid={Boolean(errors.productCategory)}
            aria-describedby={errors.productCategory ? 'productCategory-error' : undefined}
          >
            <option value="">Select a product category</option>
            {products.map((item) => {
              const label = formatProductOption(item);
              return (
                <option key={item.id} value={label}>
                  {label}
                </option>
              );
            })}
            <option value="Custom-Branded / Private Label">Custom-Branded / Private Label Packaging</option>
            <option value="Multiple Sizes & Grades">Multiple Sizes &amp; Grades / Mixed Order</option>
          </select>
          {errors.productCategory && (
            <span id="productCategory-error" className="form-error">{errors.productCategory}</span>
          )}
        </div>

        <div className="form-field">
          <label htmlFor="quantity" className="form-label">
            Estimated Order Quantity
          </label>
          <input
            id="quantity"
            name="quantity"
            type="text"
            enterKeyHint="next"
            placeholder="e.g. 100 cartons / monthly supply"
            className="form-input"
            value={values.quantity}
            onChange={(e) => handleChange('quantity', e.target.value)}
          />
        </div>

        <div className="form-field">
          <label htmlFor="packaging" className="form-label">
            Packaging or Customization Requirements
          </label>
          <input
            id="packaging"
            name="packaging"
            type="text"
            enterKeyHint="next"
            placeholder="Standard neutral or private-label packaging"
            className="form-input"
            value={values.packaging}
            onChange={(e) => handleChange('packaging', e.target.value)}
          />
        </div>

        <div className="form-field">
          <label htmlFor="location" className="form-label">
            Delivery Location
          </label>
          <input
            id="location"
            name="location"
            type="text"
            autoComplete="address-level2"
            enterKeyHint="next"
            placeholder="City, state / region, or country"
            className="form-input"
            value={values.location}
            onChange={(e) => handleChange('location', e.target.value)}
          />
        </div>

        <div className="form-field form-field-full">
          <label htmlFor="message" className="form-label">
            Additional Message
          </label>
          <textarea
            id="message"
            name="message"
            rows={4}
            placeholder="Share preferred sheet dimensions, ply count, delivery schedule, or any questions."
            className="form-textarea"
            value={values.message}
            onChange={(e) => handleChange('message', e.target.value)}
          />
        </div>
      </div>

      <div className="form-footer-row">
        <div>
          <button
            type="submit"
            className="btn btn-primary"
            disabled={submitting}
          >
            {submitting ? 'Submitting Inquiry…' : 'Submit Inquiry'}
          </button>
        </div>
        <p className="form-privacy">
          By submitting this form, your details will be used solely to respond to
          your business quotation inquiry. Read our{' '}
          <Link to="/privacy">Privacy Policy</Link> for more information.
        </p>
      </div>
    </form>
  );
}
