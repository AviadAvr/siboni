import { tinaField } from 'tinacms/dist/react';
import SectionHeading from './SectionHeading';

// Contact section at the bottom of the home page (#contact).
// `section` holds the title/intro (home doc), `contact` the details (site settings doc).
export default function ContactSection({ section, contact = {} }) {
  const items = [
    contact.phone && { field: 'phone', label: 'טלפון', value: contact.phone, href: `tel:${contact.phone.replace(/[^\d+]/g, '')}`, ltr: true },
    contact.email && { field: 'email', label: 'אימייל', value: contact.email, href: `mailto:${contact.email}`, ltr: true },
    contact.whatsapp && { field: 'whatsapp', label: 'וואטסאפ', value: 'שליחת הודעה', href: `https://wa.me/${contact.whatsapp}`, external: true },
    contact.instagram && { field: 'instagram', label: 'אינסטגרם', value: 'לעמוד האינסטגרם', href: contact.instagram, external: true },
    contact.facebook && { field: 'facebook', label: 'פייסבוק', value: 'לעמוד הפייסבוק', href: contact.facebook, external: true },
  ].filter(Boolean);

  return (
    <section id="contact" className="section contact" aria-labelledby="contact-title">
      <div className="container">
        <SectionHeading eyebrow="נשמח לשמוע מכם" doc={section} id="contact-title" />
        {items.length > 0 ? (
          <ul className="contact__list">
            {items.map((item) => (
              <li key={item.field} className="contact__item" data-tina-field={tinaField(contact, item.field)}>
                <span className="contact__label">{item.label}</span>
                <a
                  href={item.href}
                  dir={item.ltr ? 'ltr' : undefined}
                  {...(item.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                >
                  {item.value}
                </a>
              </li>
            ))}
          </ul>
        ) : (
          <p className="muted center">פרטי הקשר יתעדכנו בקרוב.</p>
        )}
        {contact.area && <p className="contact__area muted center" data-tina-field={tinaField(contact, 'area')}>{contact.area}</p>}
      </div>
    </section>
  );
}
