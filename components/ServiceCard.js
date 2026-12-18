import Link from 'next/link';
import { tinaField } from 'tinacms/dist/react';
import Photo from './Photo';

export default function ServiceCard({ card, href }) {
  if (!card) return null;
  return (
    <article className="card service-card" data-tina-field={tinaField(card)}>
      <div data-tina-field={tinaField(card, 'image')}>
        <Photo src={card.image} alt={card.imageAlt} className="card__photo" />
      </div>
      <div className="card__body">
        <h3 className="card__title" data-tina-field={tinaField(card, 'title')}>
          <Link href={href} className="card__link">{card.title}</Link>
        </h3>
        <p className="card__text" data-tina-field={tinaField(card, 'description')}>{card.description}</p>
        <span className="card__more" aria-hidden="true" data-tina-field={tinaField(card, 'linkLabel')}>
          {card.linkLabel || 'לפרטים'} <span className="arrow">←</span>
        </span>
      </div>
    </article>
  );
}
