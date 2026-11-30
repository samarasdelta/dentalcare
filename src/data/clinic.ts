/**
 * Single source of truth for clinic details. Every page, the footer, the
 * mobile call bar and the structured data read from here.
 *
 * Sources (Nov 2026): the clinic's own website gellytagari.gr ("Το ιατρείο"
 * page, via search-engine copies) and directory listings.
 * STILL TO CONFIRM WITH THE CLINIC: opening hours (taken from a directory
 * listing), email (not found), photos and clinical cases.
 * Once confirmed, set `placeholder: false` (this removes the site-wide
 * notice and the `noindex` tag so search engines can list the site).
 */
export const clinic = {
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

  phone: { display: '2310 23 38 23', href: 'tel:+302310233823' },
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
   * Opening hours. `days` use schema.org two-letter codes (Mo…Su).
   * Rows render in this order; a day with no row is shown as closed.
   * TO CONFIRM: a directory lists 09:00–17:00; the days are an assumption.
   */
  hours: [{ days: ['Mo', 'Tu', 'We', 'Th', 'Fr'], slots: [['09:00', '17:00']] }] as {
    days: Day[];
    slots: [string, string][];
  }[],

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
