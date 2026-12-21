import Photo from './Photo';

// One gallery item. Available artworks are a button that opens the details dialog;
// sold ones are greyed out, not clickable, and carry a "נמכר" banner.
export default function ArtworkCard({ artwork, onOpen }) {
  const { sold } = artwork;
  const content = (
    <>
      <div className="artwork__media">
        <Photo image={artwork.image} alt={artwork.title} width={420} aspect={4 / 5} className="artwork__photo" />
        {sold && <span className="artwork__sold">נמכר</span>}
      </div>
      <div className="artwork__body">
        <h3 className="artwork__title">{artwork.title}</h3>
        {artwork.details && <p className="artwork__details">{artwork.details}</p>}
        {artwork.description && <p className="artwork__text">{artwork.description}</p>}
        {artwork.price && <p className="artwork__price">{artwork.price}</p>}
      </div>
    </>
  );

  if (sold) {
    return (
      <article className="artwork artwork--sold" aria-label={`${artwork.title} (נמכר)`}>
        {content}
      </article>
    );
  }
  return (
    <article className="artwork">
      <button type="button" className="artwork__open" onClick={() => onOpen(artwork)} aria-label={`פרטים נוספים על ${artwork.title}`}>
        {content}
      </button>
    </article>
  );
}
