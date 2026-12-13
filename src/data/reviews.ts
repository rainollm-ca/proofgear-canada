import rawReviews from './reviews.json';

export type ReviewTag = 'Buy' | 'Skip' | 'Wait' | 'Check';

export type Review = {
  slug: string;
  title: string;
  category: string;
  summary: string;
  verdict: string;
  points: string[];
  score: number;
  tag: ReviewTag;
  /** Amazon product ID (ASIN), 10 characters. The link is built in src/lib/amazon.ts. */
  asin?: string;
  updatedAt?: string;
};

export const reviews = rawReviews as Review[];
