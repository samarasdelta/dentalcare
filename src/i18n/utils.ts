export type Lang = 'el' | 'en';
export const langs: Lang[] = ['el', 'en'];
export const defaultLang: Lang = 'el';

export type L10n<T = string> = { el: T; en: T };

/** Pick the string for the current language. */
export const tr = <T>(value: L10n<T>, lang: Lang): T => value[lang];

const base = import.meta.env.BASE_URL.replace(/\/$/, '');

/**
 * Build an internal URL. `route` is language-neutral, e.g. '/cases/whitening/'.
 * Greek lives at the root, English under /en/. Always ends with a slash.
 */
export function href(lang: Lang, route = '/'): string {
  const [pathPart, hash = ''] = route.split('#');
  const [p, query = ''] = pathPart.split('?');
  let clean = '/' + p.replace(/^\/+|\/+$/g, '');
  if (clean !== '/') clean += '/';
  const prefix = lang === 'en' ? '/en' : '';
  return `${base}${prefix}${clean}${query ? '?' + query : ''}${hash ? '#' + hash : ''}`;
}

/** Asset or public-file URL under the site base. */
export const asset = (p: string) => `${base}/${p.replace(/^\/+/, '')}`;

export const htmlLang: Record<Lang, string> = { el: 'el', en: 'en' };
export const ogLocale: Record<Lang, string> = { el: 'el_GR', en: 'en_GB' };
