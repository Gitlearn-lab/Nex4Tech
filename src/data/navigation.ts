import type { UiKey } from './translations';

export interface NavItem {
  path: string;
  /** Key in the translation dictionary (translations/en.ts → nav). */
  label: UiKey<'nav'>;
  /** When true, the services dropdown is attached to this item. */
  hasDropdown?: boolean;
}

/** ─── MAIN NAVIGATION ─────────────────────────────────────────────────── */
export const mainNav: NavItem[] = [
  { path: '/', label: 'home' },
  { path: '/about', label: 'about' },
  { path: '/services', label: 'services', hasDropdown: true },
  { path: '/solutions', label: 'solutions' },
  { path: '/industries', label: 'industries' },
  { path: '/partners', label: 'partners' },
  { path: '/contact', label: 'contact' },
];
