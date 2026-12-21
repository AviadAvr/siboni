import { getWriteClient } from './sanityWrite';

// Marks an artwork as sold. Server only: call it from a verified payment confirmation
// (for now the mock route pages/api/mock-payment.js; later the payment provider's webhook).
// Returns { ok: true } | { ok: false, reason: 'not-found' | 'already-sold' | 'conflict' }.
export async function markArtworkSold(id) {
  const client = getWriteClient();
  const draftId = `drafts.${id}`;
  const [published, draft] = await Promise.all([client.getDocument(id), client.getDocument(draftId)]);

  if (!published || published._type !== 'artwork') return { ok: false, reason: 'not-found' };
  if (published.status === 'sold') return { ok: false, reason: 'already-sold' };

  const sold = { status: 'sold', soldAt: new Date().toISOString() };
  // ifRevisionId: the write fails if the document changed since we read it, so two buyers
  // can't both succeed. An open draft is updated too, so publishing it later keeps "sold".
  const tx = client.transaction().patch(client.patch(id).ifRevisionId(published._rev).set(sold));
  if (draft) tx.patch(client.patch(draftId).ifRevisionId(draft._rev).set(sold));

  try {
    await tx.commit({ visibility: 'sync' });
    return { ok: true };
  } catch (err) {
    if (err?.statusCode === 409) return { ok: false, reason: 'conflict' };
    throw err;
  }
}
