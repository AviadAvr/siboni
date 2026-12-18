import { tinaField } from 'tinacms/dist/react';
import Photo from './Photo';

// One gallery item. The shape (title, description, details, price, image) is meant to map
// directly onto a future product record (e.g. Supabase) without changing this component.
export default function ArtworkCard({ artwork }) {
  return (
    <article className="artwork" data-tina-field={tinaField(artwork)}>
      <div data-tina-field={tinaField(artwork, 'image')}>
        <Photo src={artwork.image} alt={artwork.imageAlt || artwork.title} className="artwork__photo" />
      </div>
      <div className="artwork__body">
        <h3 className="artwork__title" data-tina-field={tinaField(artwork, 'title')}>{artwork.title}</h3>
        {artwork.details && <p className="artwork__details" data-tina-field={tinaField(artwork, 'details')}>{artwork.details}</p>}
        {artwork.description && <p className="artwork__text" data-tina-field={tinaField(artwork, 'description')}>{artwork.description}</p>}
        {artwork.price && <p className="artwork__price" data-tina-field={tinaField(artwork, 'price')}>{artwork.price}</p>}
      </div>
    </article>
  );
}
