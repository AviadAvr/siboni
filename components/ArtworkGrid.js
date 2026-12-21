import { useState } from 'react';
import ArtworkCard from './ArtworkCard';
import ArtworkDialog from './ArtworkDialog';

export default function ArtworkGrid({ artworks }) {
  const [selected, setSelected] = useState(null);
  // Artworks sold during this visit, shown as sold before the regenerated page arrives.
  const [soldIds, setSoldIds] = useState([]);

  if (!artworks?.length) return <p className="muted center">היצירות יעלו לכאן בקרוב.</p>;

  const items = artworks.map((a) => (soldIds.includes(a._id) ? { ...a, sold: true } : a));
  const markSold = (id) => setSoldIds((ids) => (ids.includes(id) ? ids : [...ids, id]));

  return (
    <>
      <div className="artworks">
        {items.map((a) => <ArtworkCard key={a._id} artwork={a} onOpen={setSelected} />)}
      </div>
      {selected && <ArtworkDialog artwork={selected} onClose={() => setSelected(null)} onSold={markSold} />}
    </>
  );
}
