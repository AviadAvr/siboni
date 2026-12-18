import Link from 'next/link';
import Photo from './Photo';

export default function ServiceCard({ card, href }) {
  if (!card) return null;
  return (
    <article className="card service-card">
      <Photo image={card.image} alt={card.title} width={420} aspect={4 / 3} className="card__photo" />
      <div className="card__body">
        <h3 className="card__title">
          <Link href={href} className="card__link">{card.title}</Link>
        </h3>
        <p className="card__text">{card.description}</p>
        <span className="card__more" aria-hidden="true">
          {card.linkLabel || 'לפרטים'} <span className="arrow">←</span>
        </span>
      </div>
    </article>
  );
}
