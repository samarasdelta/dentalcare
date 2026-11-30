/**
 * Patient reviews shown on the home page, copied from the clinic's Google
 * profile (clinic.googleProfile). Copy them exactly as written, with the
 * reviewer's name as Google shows it. Leave the list empty to show the
 * placeholder slots instead.
 */
export type Review = {
  author: string;
  /** 1–5 */
  rating: number;
  /** As shown on Google, e.g. "πριν από 2 μήνες" or "2025-03" */
  date: string;
  /** Language the review was written in */
  lang: 'el' | 'en';
  text: string;
};

export const reviews: Review[] = [];

/** Overall Google rating and number of reviews, e.g. { rating: 4.9, count: 37 }. Leave null to hide. */
export const reviewSummary: { rating: number; count: number } | null = null;
