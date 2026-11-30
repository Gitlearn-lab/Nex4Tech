/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_FORM_ENDPOINT?: string;
}
interface ImportMeta {
  readonly env: ImportMetaEnv;
}

/** Absolute site URL injected at build time (e.g. https://www.nex4tech.com). Empty in dev. */
declare const __SITE_URL__: string;
