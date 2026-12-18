import Link from 'next/link';
import { tinaField } from 'tinacms/dist/react';

// Contact call-to-action band at the bottom of the inner pages.
export default function ContactCta({ page }) {
  return (
    <section className="cta" aria-label="יצירת קשר">
      <div className="container">
        <p className="cta__text" data-tina-field={tinaField(page, 'ctaText')}>
          {page?.ctaText || 'רוצים לשמוע עוד? אשמח לשוחח.'}
        </p>
        <Link href="/#contact" className="btn btn--primary" data-tina-field={tinaField(page, 'ctaLabel')}>
          {page?.ctaLabel || 'יצירת קשר'}
        </Link>
      </div>
    </section>
  );
}
