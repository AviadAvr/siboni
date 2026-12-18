// Static export for GitHub Pages. NEXT_PUBLIC_BASE_PATH is "/siboni" for the
// <user>.github.io/siboni project URL, and empty for a custom domain / local dev.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || '';

/** @type {import('next').NextConfig} */
module.exports = {
  output: 'export',
  basePath,
  trailingSlash: true,
  images: { unoptimized: true },
};
