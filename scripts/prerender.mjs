/**
 * Post-build step for GitHub Pages (static hosting, no server rewrites):
 *
 *  1. Writes dist/<route>/index.html for every route in src/data/seo.json,
 *     each with its own <title>, description, canonical, Open Graph and
 *     Twitter tags. Direct visits and page refreshes therefore work and
 *     crawlers see correct metadata for every page.
 *  2. Writes dist/404.html (served by GitHub Pages for unknown URLs).
 *  3. Generates dist/sitemap.xml and fills the URL in dist/robots.txt.
 *
 * SITE_URL (e.g. https://www.nex4tech.com or
 * https://USERNAME.github.io/Nex4Tech) is provided by the GitHub Actions
 * workflow. When missing it is derived from GITHUB_REPOSITORY, or falls
 * back to a local preview URL.
 */
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const dist = join(root, 'dist');
const seo = JSON.parse(readFileSync(join(root, 'src/data/seo.json'), 'utf8'));

const base = (process.env.BASE_PATH ?? '/Nex4Tech/').replace(/\/?$/, '/');
let siteUrl = process.env.SITE_URL;
if (!siteUrl && process.env.GITHUB_REPOSITORY) {
  const [owner, repo] = process.env.GITHUB_REPOSITORY.split('/');
  siteUrl = `https://${owner.toLowerCase()}.github.io/${repo}`;
}
if (!siteUrl) siteUrl = `http://localhost:4173${base.replace(/\/$/, '')}`;
siteUrl = siteUrl.replace(/\/+$/, '');

const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const pageUrl = (route) => (route === '/' ? `${siteUrl}/` : `${siteUrl}${route}/`);
const image = `${siteUrl}/${seo.defaultImage}`;

const organization = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'Nex4Tech Solution',
  alternateName: 'Nex4Tech',
  url: `${siteUrl}/`,
  logo: `${siteUrl}/images/icon-512.png`,
  email: 'info@nex4tech.com',
  slogan: 'Intelligence. Security. Innovation.',
  description: seo.pages['/'].description,
  address: { '@type': 'PostalAddress', addressCountry: 'KH' },
  areaServed: ['Cambodia', 'Southeast Asia', 'International'],
};

function headFor(route, meta, { noindex = false } = {}) {
  const url = pageUrl(route);
  const tags = [
    `<title>${esc(meta.title)}</title>`,
    `<meta name="description" content="${esc(meta.description)}" />`,
    noindex ? `<meta name="robots" content="noindex" />` : `<link rel="canonical" href="${url}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="${esc(seo.siteName)}" />`,
    `<meta property="og:locale" content="${seo.locale}" />`,
    `<meta property="og:title" content="${esc(meta.title)}" />`,
    `<meta property="og:description" content="${esc(meta.description)}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:image" content="${image}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta property="og:image:alt" content="Nex4Tech Solution — AI, Cybersecurity &amp; IT Solutions" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${esc(meta.title)}" />`,
    `<meta name="twitter:description" content="${esc(meta.description)}" />`,
    `<meta name="twitter:image" content="${image}" />`,
  ];
  if (route === '/') {
    tags.push(`<script type="application/ld+json">${JSON.stringify(organization)}</script>`);
  }
  return tags.join('\n    ');
}

const template = readFileSync(join(dist, 'index.html'), 'utf8');
const SEO_BLOCK = /<!-- SEO:START[\s\S]*?<!-- SEO:END -->/;
if (!SEO_BLOCK.test(template)) throw new Error('SEO block markers not found in dist/index.html');

const render = (route, meta, opts) => template.replace(SEO_BLOCK, headFor(route, meta, opts));

const routes = Object.keys(seo.pages);
for (const route of routes) {
  const outDir = route === '/' ? dist : join(dist, route);
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, 'index.html'), render(route, seo.pages[route]));
}

writeFileSync(
  join(dist, '404.html'),
  render('/404', { title: 'Page not found | Nex4Tech Solution', description: seo.pages['/'].description }, { noindex: true }),
);

const today = new Date().toISOString().slice(0, 10);
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${routes
  .map(
    (r) => `  <url>
    <loc>${pageUrl(r)}</loc>
    <lastmod>${today}</lastmod>
    <priority>${r === '/' ? '1.0' : r.split('/').length > 2 ? '0.7' : '0.8'}</priority>
  </url>`,
  )
  .join('\n')}
</urlset>
`;
writeFileSync(join(dist, 'sitemap.xml'), sitemap);

const robotsPath = join(dist, 'robots.txt');
if (existsSync(robotsPath)) {
  writeFileSync(robotsPath, readFileSync(robotsPath, 'utf8').replace(/__SITE_URL__/g, siteUrl).replace(/^#.*\n/m, ''));
}

// GitHub Pages: skip Jekyll processing
writeFileSync(join(dist, '.nojekyll'), '');

console.log(`✓ Pre-rendered ${routes.length} pages + 404.html, sitemap.xml, robots.txt for ${siteUrl}/`);
