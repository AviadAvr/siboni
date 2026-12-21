// Which pages show which Sanity document type. Used by the publish webhook (pages/api/revalidate.js),
// and later by server-side writes (e.g. marking an artwork as sold) to refresh the affected pages.
// Paths end with "/" because next.config.js sets trailingSlash: true.
export const PUBLIC_PATHS = ['/', '/tattoos/', '/gallery/', '/courses/'];

const PATHS_BY_TYPE = {
  siteSettings: PUBLIC_PATHS,
  homePage: ['/'],
  tattoosPage: ['/tattoos/'],
  coursesPage: ['/courses/'],
  galleryPage: ['/gallery/'],
  artwork: ['/', '/gallery/'],
};

// Unknown types refresh every page, so a new schema type can't leave stale pages behind.
export const pathsForType = (type) => PATHS_BY_TYPE[type] || PUBLIC_PATHS;

// Fallback refresh interval (seconds) for getStaticProps, in case a webhook call is missed.
export const REVALIDATE_SECONDS = 3600;

// `res` is the Next.js API response; res.revalidate regenerates one page in the background cache.
export async function revalidatePaths(res, paths) {
  const results = await Promise.allSettled(paths.map((path) => res.revalidate(path)));
  const failed = paths.filter((_, i) => results[i].status === 'rejected');
  return { revalidated: paths.filter((p) => !failed.includes(p)), failed };
}
