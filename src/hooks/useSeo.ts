import { useEffect } from 'react';
import seo from '../data/seo.json';
import { absoluteUrl, asset } from '../lib/url';

type PageMeta = { title: string; description: string };
const pages = seo.pages as Record<string, PageMeta>;

const setMeta = (attr: 'name' | 'property', key: string, content: string) => {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.content = content;
};

/**
 * Keeps <title>, description, canonical, Open Graph and Twitter tags in sync
 * with the current route. The same values are pre-rendered into each page's
 * static HTML at build time (scripts/prerender.mjs) for crawlers.
 */
export function useSeo(path: string, override?: Partial<PageMeta>) {
  useEffect(() => {
    const meta = { ...(pages[path] ?? pages['/']), ...override };
    const url = absoluteUrl(path);
    const image = __SITE_URL__ ? `${__SITE_URL__}/${seo.defaultImage}` : new URL(asset(seo.defaultImage), window.location.href).href;

    document.title = meta.title;
    setMeta('name', 'description', meta.description);
    setMeta('property', 'og:title', meta.title);
    setMeta('property', 'og:description', meta.description);
    setMeta('property', 'og:url', url);
    setMeta('property', 'og:image', image);
    setMeta('name', 'twitter:title', meta.title);
    setMeta('name', 'twitter:description', meta.description);
    setMeta('name', 'twitter:image', image);

    let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.appendChild(canonical);
    }
    canonical.href = url;
  }, [path, override?.title, override?.description]);
}
