const { PHASE_DEVELOPMENT_SERVER } = require('next/constants');

// Static export for GitHub Pages. NEXT_PUBLIC_BASE_PATH is "/siboni" for the
// <user>.github.io/siboni project URL, and empty for a custom domain / local dev.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || '';

/** @type {(phase: string) => import('next').NextConfig} */
module.exports = (phase) => {
  const isDev = phase === PHASE_DEVELOPMENT_SERVER;
  return {
    // Rewrites don't work with a static export, so export only in builds.
    ...(isDev ? {} : { output: 'export' }),
    basePath,
    trailingSlash: true,
    images: { unoptimized: true },
    // In dev, map /admin to the TinaCMS admin build. GitHub Pages serves admin/index.html by itself.
    ...(isDev && {
      async rewrites() {
        return [{ source: '/admin', destination: '/admin/index.html' }];
      },
    }),
  };
};
