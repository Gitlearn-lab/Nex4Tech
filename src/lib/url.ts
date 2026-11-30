/** Prefix a file in /public with the deployment base path (works on GitHub Pages sub-paths). */
export const asset = (path: string) => `${import.meta.env.BASE_URL}${path.replace(/^\//, '')}`;

/** Absolute URL for a route — used for canonical / Open Graph tags. */
export const absoluteUrl = (path: string) => {
  const origin = __SITE_URL__ || `${window.location.origin}${import.meta.env.BASE_URL.replace(/\/$/, '')}`;
  return `${origin}${path === '/' ? '/' : `${path}/`}`;
};
