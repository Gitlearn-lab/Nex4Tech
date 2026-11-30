import type { Localized } from './types';

/**
 * ─── COMPANY INFORMATION ────────────────────────────────────────────────
 * Edit this file to change company details everywhere on the website.
 * Only put PUBLIC information here — this file is published with the site.
 */
export const company = {
  name: 'Nex4Tech Solution',
  shortName: 'Nex4Tech',
  descriptor: { en: 'AI, Cybersecurity & IT Solutions', km: 'ដំណោះស្រាយ AI សន្តិសុខសាយប័រ និងព័ត៌មានវិទ្យា' } as Localized,
  slogan: 'INTELLIGENCE. SECURITY. INNOVATION.',
  email: 'info@nex4tech.com',
  /** Public website address shown to visitors (display only). */
  website: 'www.nex4tech.com',
  websiteUrl: 'https://www.nex4tech.com',
  /**
   * Phone number — leave empty ('') to hide it everywhere.
   * Example: '+855 12 345 678'
   */
  phone: '',
  location: { en: 'Cambodia', km: 'ព្រះរាជាណាចក្រកម្ពុជា' } as Localized,
  /**
   * Full street address. Leave empty to hide the map.
   * The Google Map on the Contact page only appears when this is filled in.
   */
  address: '',
  countryCode: 'KH',
  /** Business hours — leave empty to hide. */
  hours: { en: '', km: '' } as Localized,
  /** Social profiles — add full URLs to show icons in the footer, e.g. 'https://www.linkedin.com/company/...'. */
  social: {
    linkedin: '',
    facebook: '',
    youtube: '',
  },
  markets: [
    { en: 'Cambodia', km: 'កម្ពុជា' },
    { en: 'Southeast Asia', km: 'អាស៊ីអាគ្នេយ៍' },
    { en: 'International Markets', km: 'ទីផ្សារអន្តរជាតិ' },
  ] as Localized[],
};

/**
 * ─── CONTACT FORM ───────────────────────────────────────────────────────
 * GitHub Pages is static hosting: it cannot receive form submissions.
 *
 * Option 1 (recommended): use a form service such as Formspree, Getform or
 * Web3Forms. Create a form there, then paste its PUBLIC endpoint URL below
 * (or set VITE_FORM_ENDPOINT as a GitHub Actions variable). The site sends
 * the form with fetch() and shows success/error based on the real response.
 *
 * Option 2 (fallback, used when the endpoint is empty): the form opens the
 * visitor's email app with a pre-filled message addressed to company.email.
 */
export const contactForm = {
  endpoint: (import.meta.env.VITE_FORM_ENDPOINT as string | undefined)?.trim() || '',
};
