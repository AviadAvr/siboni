import { createClient } from '@sanity/client';
import { apiVersion, dataset, projectId } from './sanityConfig';

// Build-time client, imported only from lib/queries.js (used in getStaticProps), so it is
// not shipped to the browser. useCdn: false so a rebuild right after publishing gets the latest content.
export const client = createClient({ projectId, dataset, apiVersion, useCdn: false, perspective: 'published' });
