import { isValidSignature, SIGNATURE_HEADER_NAME } from '@sanity/webhook';
import { pathsForType, revalidatePaths } from '../../lib/revalidate';

// Called by a Sanity webhook on publish/unpublish/delete. The webhook projection must include
// `_type` (e.g. `{_id, _type}`). The request is signed with SANITY_REVALIDATE_SECRET (Worker secret).
export const config = { api: { bodyParser: false } };

async function readBody(req) {
  const chunks = [];
  for await (const chunk of req) chunks.push(typeof chunk === 'string' ? Buffer.from(chunk) : chunk);
  return Buffer.concat(chunks).toString('utf8');
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ message: 'Method not allowed' });
  }

  const secret = process.env.SANITY_REVALIDATE_SECRET;
  if (!secret) return res.status(500).json({ message: 'SANITY_REVALIDATE_SECRET is not set' });

  const body = await readBody(req);
  const signature = req.headers[SIGNATURE_HEADER_NAME];
  if (typeof signature !== 'string' || !(await isValidSignature(body, signature, secret))) {
    return res.status(401).json({ message: 'Invalid signature' });
  }

  let type;
  try {
    type = JSON.parse(body)._type;
  } catch {
    return res.status(400).json({ message: 'Invalid JSON body' });
  }

  const result = await revalidatePaths(res, pathsForType(type));
  return res.status(result.failed.length ? 500 : 200).json({ type, ...result });
}
