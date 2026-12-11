import type { LearningArticleEntry } from './types';

/**
 * ============================================================================
 * RAJMATHBOX.INFO — EDUCATIONAL LEARNING ARTICLES REPOSITORY
 * ============================================================================
 * Add original, mathematically verified learning articles across the 14
 * supported categories (Basic Mathematics, Algebra, Arithmetic, Number System,
 * Fractions and Decimals, Percentage, Geometry, Mensuration, Trigonometry,
 * Statistics, Probability, Mathematical Formulas, Competitive Exam Mathematics,
 * Calculator Tutorials).
 *
 * Set `status: 'published'` once reviewed and approved to publish live on
 * `/articles/<slug>` and include in public/sitemap.xml.
 * ============================================================================
 */
export const ALL_ARTICLES: LearningArticleEntry[] = [];

export const PUBLISHED_ARTICLES: LearningArticleEntry[] = ALL_ARTICLES.filter(
  (a) => a.status === 'published'
);

export const PUBLISHED_ARTICLE_BY_SLUG: Record<string, LearningArticleEntry> = Object.fromEntries(
  PUBLISHED_ARTICLES.map((a) => [a.slug, a])
);

export function getPublishedArticlesByCategory(categorySlug: string): LearningArticleEntry[] {
  return PUBLISHED_ARTICLES.filter((a) => a.categorySlug === categorySlug);
}

export function searchPublishedArticles(rawQuery: string): LearningArticleEntry[] {
  const q = rawQuery.trim().toLowerCase();
  if (!q) return PUBLISHED_ARTICLES;
  return PUBLISHED_ARTICLES.filter((a) => {
    const formulaHit = a.formulas?.some(
      (f) => f.name.toLowerCase().includes(q) || f.expression.toLowerCase().includes(q)
    );
    return (
      a.title.toLowerCase().includes(q) ||
      a.shortDescription.toLowerCase().includes(q) ||
      a.categorySlug.toLowerCase().includes(q) ||
      a.keywords.some((k) => k.toLowerCase().includes(q)) ||
      Boolean(formulaHit)
    );
  });
}
