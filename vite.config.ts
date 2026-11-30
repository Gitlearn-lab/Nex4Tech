import { defineConfig, loadEnv, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';

/**
 * Base path for GitHub Pages.
 * - Project site (https://USERNAME.github.io/Nex4Tech/) → "/Nex4Tech/"
 * - Custom domain (https://www.nex4tech.com/)                   → "/"
 * The GitHub Actions workflow sets BASE_PATH automatically from the Pages
 * configuration, so you normally never need to edit this file.
 */
const rawBase = process.env.BASE_PATH ?? '/Nex4Tech/';
const base = rawBase.endsWith('/') ? rawBase : `${rawBase}/`;

/** Absolute public URL of the site, used for canonical links and the sitemap. */
const siteUrl = (process.env.SITE_URL ?? '').replace(/\/+$/, '');

/**
 * Security headers for production builds.
 * GitHub Pages cannot send custom HTTP headers, so the Content Security
 * Policy and referrer policy are added as <meta> tags. They are injected
 * only into the production build (the dev server needs inline scripts).
 * If you add a new external service (analytics, chat widget, video…),
 * add its domain to the matching directive below.
 */
function securityHeaders(formEndpoint: string): Plugin {
  let formOrigin = '';
  try {
    if (formEndpoint) formOrigin = new URL(formEndpoint).origin;
  } catch {
    /* invalid URL — the form falls back to email */
  }
  const csp = [
    "default-src 'self'",
    "script-src 'self'",
    "style-src 'self' https://fonts.googleapis.com",
    "font-src 'self' https://fonts.gstatic.com",
    "img-src 'self' data:",
    `connect-src 'self'${formOrigin ? ` ${formOrigin}` : ''}`,
    // Google Maps embed on the Contact page (only shown when an address is set)
    'frame-src https://www.google.com',
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self' mailto:",
    'upgrade-insecure-requests',
  ].join('; ');

  return {
    name: 'nex4tech-security-headers',
    apply: 'build',
    transformIndexHtml(html) {
      return html.replace(
        '<meta charset="UTF-8" />',
        `<meta charset="UTF-8" />
    <meta http-equiv="Content-Security-Policy" content="${csp}" />
    <meta name="referrer" content="strict-origin-when-cross-origin" />`,
      );
    },
  };
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), 'VITE_');
  const formEndpoint = (process.env.VITE_FORM_ENDPOINT || env.VITE_FORM_ENDPOINT || '').trim();
  return {
  base,
  define: {
    __SITE_URL__: JSON.stringify(siteUrl),
  },
  plugins: [react(), securityHeaders(formEndpoint)],
  build: {
    target: 'es2020',
    cssCodeSplit: true,
    rollupOptions: {
      output: {
        manualChunks: {
          react: ['react', 'react-dom', 'react-router-dom'],
        },
      },
    },
  },
};
});
