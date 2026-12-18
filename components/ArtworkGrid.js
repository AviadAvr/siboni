import ArtworkCard from './ArtworkCard';

export default function ArtworkGrid({ artworks }) {
  if (!artworks?.length) return <p className="muted center">היצירות יעלו לכאן בקרוב.</p>;
  return (
    <div className="artworks">
      {artworks.map((a) => <ArtworkCard key={a._id} artwork={a} />)}
    </div>
  );
}
