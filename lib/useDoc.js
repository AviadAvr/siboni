import { useTina } from 'tinacms/dist/react';

// Wraps useTina: returns the live document so edits in the admin show up immediately.
export function useDoc(doc, collection) {
  const { data } = useTina(doc);
  return data[collection];
}

// Live list of artworks from an artworkConnection query (see lib/tina.js).
export function useArtworks(doc) {
  const { data } = useTina(doc);
  return (data.artworkConnection?.edges || []).map((e) => e.node).filter(Boolean);
}
