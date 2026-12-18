// Writes out/sitemap.xml and out/robots.txt after `next build`.
// Only the public routes below are listed (no /admin, no 404, no anchors).
const fs = require('fs');
const path = require('path');

const ROUTES = ['/', '/tattoos/', '/gallery/', '/courses/'];
const OUT = path.join(__dirname, '..', 'out');

const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || '').replace(/\/+$/, '');
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || '';
if (!siteUrl) {
  console.warn('sitemap: NEXT_PUBLIC_SITE_URL is not set, skipping sitemap.xml / robots.txt.');
  process.exit(0);
}

for (const route of ROUTES) {
  if (!fs.existsSync(path.join(OUT, route, 'index.html'))) {
    console.error(`sitemap: ${route} was not exported, check the build.`);
    process.exit(1);
  }
}

const lastmod = new Date().toISOString().slice(0, 10);
const urls = ROUTES.map(
  (r) => `  <url>\n    <loc>${siteUrl}${basePath}${r}</loc>\n    <lastmod>${lastmod}</lastmod>\n  </url>`,
).join('\n');

fs.writeFileSync(
  path.join(OUT, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
);
// robots.txt is only honoured at the domain root, so on the project URL it is informational.
fs.writeFileSync(
  path.join(OUT, 'robots.txt'),
  `User-agent: *\nAllow: /\nDisallow: ${basePath}/admin/\n\nSitemap: ${siteUrl}${basePath}/sitemap.xml\n`,
);
console.log(`sitemap: wrote ${ROUTES.length} URLs to out/sitemap.xml`);
