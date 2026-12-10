import { ARTICLES_PART_1, type ArticleDefinition } from './articlesPart1';
import { ARTICLES_PART_2 } from './articlesPart2';

export type { ArticleDefinition };

export const ARTICLES: ArticleDefinition[] = [...ARTICLES_PART_1, ...ARTICLES_PART_2];

export const ARTICLE_BY_SLUG: Record<string, ArticleDefinition> = Object.fromEntries(
  ARTICLES.map((a) => [a.slug, a])
);
