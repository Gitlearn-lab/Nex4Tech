import { defineConfig } from 'vite';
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

export default defineConfig({
  base,
  define: {
    __SITE_URL__: JSON.stringify(siteUrl),
  },
  plugins: [react()],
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
});
