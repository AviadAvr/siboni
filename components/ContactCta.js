import Link from 'next/link';

// Contact call-to-action band at the bottom of the inner pages.
export default function ContactCta({ band }) {
  return (
    <section className="cta" aria-label="יצירת קשר">
      <div className="container">
        <p className="cta__text">{band?.text || 'רוצים לשמוע עוד? אשמח לשוחח.'}</p>
        <Link href="/#contact" className="btn btn--primary">{band?.buttonLabel || 'יצירת קשר'}</Link>
      </div>
    </section>
  );
}
