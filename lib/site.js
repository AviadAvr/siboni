// Single place for deployment-dependent settings. Set through environment variables
// (see .env.example and .github/workflows/deploy.yml); nothing here is secret.
export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || '').replace(/\/+$/, '');
export const basePath = process.env.NEXT_PUBLIC_BASE_PATH || '';

// Prefix a path in /public with the basePath (needed for plain <img>/<link> tags).
// Absolute URLs (e.g. future R2 images) are returned unchanged.
export const asset = (path) => (!path || /^https?:\/\//.test(path) ? path : `${basePath}${path}`);

// Absolute URL for canonical / Open Graph tags. Empty when NEXT_PUBLIC_SITE_URL is not set.
export const absoluteUrl = (path) => (siteUrl ? `${siteUrl}${basePath}${path}` : '');

// Public routes. Used by the navigation and by scripts/generate-sitemap.js (keep in sync).
export const services = [
  { key: 'courses', href: '/courses', label: 'סדנאות' },
  { key: 'tattoos', href: '/tattoos', label: 'קעקועים' },
  { key: 'paintings', href: '/gallery', label: 'ציורים' },
];
