/**
 * Single source of truth for clinic details. Every page, the footer, the
 * mobile call bar and the structured data read from here.
 *
 * Sources (Nov 2026): the clinic's own website gellytagari.gr ("Το ιατρείο"
 * page, via search-engine copies) and directory listings.
 * STILL TO CONFIRM WITH THE CLINIC: email (not found), photos of the dentist
 * and treatment room, and clinical cases.
 * Once confirmed, set `placeholder: false` (this removes the site-wide
 * notice and the `noindex` tag so search engines can list the site).
 */
export const clinic = {
  /**
   * true = ask search engines not to index the site (adds `noindex`).
   * Switch to false once the example case and the placeholder photos of the
   * dentist and treatment room are replaced with real ones.
   */
  placeholder: true,

  /** Short name used in the header, titles and footer. */
  name: { el: 'Γκέλλυ Τάγαρη', en: 'Gelly Tagari' },
  /** Full practice name. */
  fullName: {
    el: 'Γκέλλυ Τάγαρη – Αισθητική Οδοντιατρική Θεσσαλονίκη',
    en: 'Gelly Tagari – Aesthetic Dentistry Thessaloniki',
  },
  dentist: {
    name: { el: 'Γκέλλυ Τάγαρη', en: 'Gelly Tagari' },
    role: { el: 'Χειρουργός οδοντίατρος', en: 'Dental surgeon' },
  },

  phone: { display: '2310 233 823', href: 'tel:+302310233823' },
  /** Leave empty to hide email everywhere. */
  email: '',

  address: {
    street: { el: 'Κουσκούρα 8, 1ος όροφος', en: '8 Kouskoura Street, 1st floor' },
    postcode: '546 22',
    city: { el: 'Θεσσαλονίκη', en: 'Thessaloniki' },
    country: 'GR',
  },
  /** Search text used for the "Open in Google Maps" / directions links. */
  mapsQuery: 'Γκέλλυ Τάγαρη Οδοντίατρος, Κουσκούρα 8, 546 22 Θεσσαλονίκη',
  /** The clinic's Google Business profile (reviews, photos, directions). */
  googleProfile: 'https://share.google/WLZtsTvHJjIHWUMnt',

  /**
   * Opening hours, by appointment. `days` use schema.org two-letter codes (Mo…Su).
   * A day with no row is shown as closed.
   */
  hours: [
    { days: ['Mo', 'Th'], slots: [['10:00', '18:00']] },
    { days: ['Tu', 'We', 'Fr'], slots: [['13:00', '21:00']] },
  ] as { days: Day[]; slots: [string, string][] }[],

  social: {
    instagram: '',
    facebook: '',
  },
} as const;

export type Day = 'Mo' | 'Tu' | 'We' | 'Th' | 'Fr' | 'Sa' | 'Su';
export const weekDays: Day[] = ['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'];

export function mapsUrl(): string {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(clinic.mapsQuery)}`;
}
