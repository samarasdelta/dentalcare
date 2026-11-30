/**
 * Single source of truth for clinic details. Every page, the footer, the
 * mobile call bar and the structured data read from here.
 *
 * ALL VALUES BELOW ARE PLACEHOLDERS. Replace them with the real details,
 * then set `placeholder: false` (this removes the site-wide notice and the
 * `noindex` tag so search engines can list the site).
 */
export const clinic = {
  placeholder: true,

  name: 'Dentalcare',
  dentist: {
    name: { el: 'Δρ. Μαρία Παράδειγμα', en: 'Dr Maria Paradeigma' },
    role: { el: 'Χειρουργός οδοντίατρος', en: 'Dental surgeon' },
  },

  phone: { display: '+30 210 000 0000', href: 'tel:+302100000000' },
  email: 'hello@example.com',

  address: {
    street: { el: 'Οδός Παραδείγματος 10', en: '10 Paradeigmatos Street' },
    postcode: '000 00',
    city: { el: 'Πόλη', en: 'City' },
    country: 'GR',
  },
  /** Search text used for the "Open in Google Maps" link. */
  mapsQuery: 'Dentalcare dental clinic',

  /**
   * Opening hours. `days` use schema.org two-letter codes (Mo…Su).
   * Rows render in this order; a day with no row is shown as closed.
   */
  hours: [
    { days: ['Mo', 'We', 'Fr'], slots: [['09:00', '15:00']] },
    { days: ['Tu', 'Th'], slots: [['13:00', '20:00']] },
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
