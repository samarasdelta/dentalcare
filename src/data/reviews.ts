/**
 * Patient reviews shown on the home page, copied exactly as they appear on
 * the clinic's Google profile (clinic.googleProfile), with the reviewer's
 * name as Google shows it. Leave the list empty to show placeholder slots.
 *
 * `truncated`: Google shows only the start of the review ("More"); the card
 * ends with "…" and links to the full review on Google.
 * `translatedFrom`: the text is Google's translation; the original language.
 * Replace with the original text (and remove the flag) when available.
 */
export type Review = {
  author: string;
  /** 1–5 */
  rating: number;
  /** Language of `text` */
  lang: 'el' | 'en';
  text: string;
  truncated?: boolean;
  translatedFrom?: 'el' | 'en';
};

export const reviews: Review[] = [
  {
    author: 'Cedomir Aleksic',
    rating: 5,
    lang: 'en',
    text: 'Professional, hospitable, dentist with the proper knowledge. As a tourist in Thessaloniki, I visited this dentist on the recommendation. I am happy and grateful. Dr. Geilu and Sister Hermione helped me sincerely and wholeheartedly. It’s a',
    truncated: true,
  },
  {
    author: 'Paraschiv Emanuel',
    rating: 5,
    lang: 'en',
    text: 'Warm welcome and very professional, I would recommend 200% the doctor and her assistant. Would come back for sure in the future. Thank you again for your help!',
  },
  {
    author: 'Ειρηνη Παναγιωτίδου',
    rating: 5,
    lang: 'en',
    text: 'Gelly is an excellent dentist! From the first moment she made me feel comfortable with her kindness and professionalism. She is very attentive, explanatory and meticulous in her work, making sure that there is no discomfort during the',
    truncated: true,
    translatedFrom: 'el',
  },
];

/** Overall Google rating and number of reviews, e.g. { rating: 4.9, count: 37 }. Leave null to hide. */
export const reviewSummary: { rating: number; count: number } | null = null;
