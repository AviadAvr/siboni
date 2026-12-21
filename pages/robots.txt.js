import { basePath, siteUrl } from '../lib/site';

// Served at /robots.txt.
export async function getServerSideProps({ req, res }) {
  const origin = siteUrl || `https://${req.headers.host}`;
  res.setHeader('Content-Type', 'text/plain; charset=utf-8');
  res.setHeader('Cache-Control', 'public, max-age=3600');
  res.end(`User-agent: *\nAllow: /\n\nSitemap: ${origin}${basePath}/sitemap.xml\n`);
  return { props: {} };
}

export default function Robots() {
  return null;
}
