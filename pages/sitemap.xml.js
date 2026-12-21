import { PUBLIC_PATHS } from '../lib/revalidate';
import { basePath, siteUrl } from '../lib/site';

// Served at /sitemap.xml. Uses NEXT_PUBLIC_SITE_URL when set, otherwise the request's own origin.
export async function getServerSideProps({ req, res }) {
  const origin = siteUrl || `https://${req.headers.host}`;
  const urls = PUBLIC_PATHS.map((p) => `  <url>\n    <loc>${origin}${basePath}${p}</loc>\n  </url>`).join('\n');
  res.setHeader('Content-Type', 'application/xml; charset=utf-8');
  res.setHeader('Cache-Control', 'public, max-age=3600');
  res.end(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`);
  return { props: {} };
}

export default function Sitemap() {
  return null;
}
