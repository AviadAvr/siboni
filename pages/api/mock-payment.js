import { markArtworkSold } from '../../lib/purchase';
import { pathsForType, revalidatePaths } from '../../lib/revalidate';

// TEMPORARY: emulates a confirmed payment until a payment provider is integrated.
// Enabled only when MOCK_PAYMENTS is "true" (wrangler.jsonc vars). While enabled, anyone can
// mark an artwork as sold, so switch it off before the site is public.
export default async function handler(req, res) {
  if (process.env.MOCK_PAYMENTS !== 'true') return res.status(404).json({ message: 'Not found' });
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ message: 'Method not allowed' });
  }

  const id = req.body?.id;
  if (typeof id !== 'string' || !id || id.startsWith('drafts.')) {
    return res.status(400).json({ message: 'Missing artwork id' });
  }

  const result = await markArtworkSold(id);
  if (!result.ok) {
    const status = result.reason === 'not-found' ? 404 : 409;
    return res.status(status).json({ status: result.reason });
  }

  await revalidatePaths(res, pathsForType('artwork'));
  return res.status(200).json({ status: 'sold' });
}
