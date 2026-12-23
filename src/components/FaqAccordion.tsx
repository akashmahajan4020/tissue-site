import { faqItems } from '../data/content';

interface FaqAccordionProps {
  headingId?: string;
}

/**
 * Accessible FAQ accordion built on native <details> and <summary>.
 * Non-exclusive by default so buyers can compare answers side by side.
 */
export function FaqAccordion({ headingId = 'faq-heading' }: FaqAccordionProps) {
  return (
    <div className="faq-list" aria-labelledby={headingId}>
      {faqItems.map((item) => (
        <details key={item.id} className="faq-item">
          <summary className="faq-summary">{item.question}</summary>
          <div className="faq-answer">
            <p>{item.answer}</p>
          </div>
        </details>
      ))}
    </div>
  );
}
