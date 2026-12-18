import Photo from './Photo';

// One gallery item. The shape (title, description, details, price, image) is meant to map
// onto a future product record without changing this component.
export default function ArtworkCard({ artwork }) {
  return (
    <article className="artwork">
      <Photo image={artwork.image} alt={artwork.title} width={420} aspect={4 / 5} className="artwork__photo" />
      <div className="artwork__body">
        <h3 className="artwork__title">{artwork.title}</h3>
        {artwork.details && <p className="artwork__details">{artwork.details}</p>}
        {artwork.description && <p className="artwork__text">{artwork.description}</p>}
        {artwork.price && <p className="artwork__price">{artwork.price}</p>}
      </div>
    </article>
  );
}
