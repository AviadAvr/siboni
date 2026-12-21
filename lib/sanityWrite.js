import { createClient } from '@sanity/client';
import { apiVersion, dataset, projectId } from './sanityConfig';

// Server-only client with write access. Import it only from API routes, never from components.
// SANITY_WRITE_TOKEN is a Worker secret (Sanity token with the Editor role).
export function getWriteClient() {
  const token = process.env.SANITY_WRITE_TOKEN;
  if (!token) throw new Error('SANITY_WRITE_TOKEN is not set');
  return createClient({ projectId, dataset, apiVersion, token, useCdn: false, perspective: 'raw' });
}
