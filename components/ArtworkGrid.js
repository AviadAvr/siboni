import ArtworkCard from './ArtworkCard';

export default function ArtworkGrid({ artworks }) {
  if (!artworks.length) return <p className="muted center">היצירות יעלו לכאן בקרוב.</p>;
  return (
    <div className="artworks">
      {artworks.map((a) => <ArtworkCard key={a.id || a.title} artwork={a} />)}
    </div>
  );
}
