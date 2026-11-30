import { clinic } from '../data/clinic';
import { href, asset, type Lang } from '../i18n/utils';

/** schema.org Dentist record built from the clinic data file. */
export function dentistSchema(lang: Lang, site: URL) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Dentist',
    name: clinic.fullName[lang],
    url: new URL(href(lang, '/'), site).href,
    image: new URL(asset('og-default.png'), site).href,
    telephone: clinic.phone.href.replace('tel:', ''),
    ...(clinic.email ? { email: clinic.email } : {}),
    address: {
      '@type': 'PostalAddress',
      streetAddress: clinic.address.street[lang],
      postalCode: clinic.address.postcode,
      addressLocality: clinic.address.city[lang],
      addressCountry: clinic.address.country,
    },
    openingHoursSpecification: clinic.hours.flatMap((row) =>
      row.slots.map(([opens, closes]) => ({
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: row.days.map(
          (d) =>
            ({
              Mo: 'Monday',
              Tu: 'Tuesday',
              We: 'Wednesday',
              Th: 'Thursday',
              Fr: 'Friday',
              Sa: 'Saturday',
              Su: 'Sunday',
            })[d],
        ),
        opens,
        closes,
      })),
    ),
  };
}
