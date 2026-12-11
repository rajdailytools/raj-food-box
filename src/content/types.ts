import type { FaqItem } from '../components/SeoHead';

export type PublishStatus = 'draft' | 'published';

export type GuideKind =
  | 'tool-tutorial'
  | 'formula-guide'
  | 'beginner-guide'
  | 'advanced-guide';

export interface GuideCategory {
  slug: string;
  name: string;
  shortLabel: string;
  description: string;
  iconName: string;
  relatedCategorySlugs: string[];
}

export interface LearningArticleCategory {
  slug: string;
  name: string;
  description: string;
  iconName: string;
}

export interface GuideMediaItem {
  src: string;
  alt: string;
  caption?: string;
  stepLabel?: string;
}

export interface GuideFormulaItem {
  name: string;
  expression: string;
  explanation?: string;
}

export interface GuideTable {
  title?: string;
  headers: string[];
  rows: string[][];
}

export interface GuideInputFieldDoc {
  fieldName: string;
  description: string;
  acceptedFormat?: string;
  exampleValue?: string;
}

export interface GuideContentSection {
  heading: string;
  subheading?: string;
  paragraphs: string[];
}

/**
 * Reusable schema for every Mathematics Tool Guide on RajMathBox.info.
 * Only populated sections are rendered on the guide detail page.
 * Keep status as 'draft' until actual author-verified content is added.
 */
export interface GuideEntry {
  slug: string;
  title: string;
  categorySlug: string;
  shortDescription: string;
  status: PublishStatus;
  kind: GuideKind;
  toolName: string;
  keywords: string[];
  featured?: boolean;
  popular?: boolean;
  readTime?: string;

  // Optional structured 18-section guide template fields
  shortIntroduction?: string;
  whatIsThisTool?: string[];
  whatIsThisToolUsedFor?: string[];
  whenShouldYouUseIt?: string[];
  requirementsBeforeUsing?: string[];
  stepByStepInstructions?: { title: string; detail: string }[];
  inputFieldExplanations?: GuideInputFieldDoc[];
  howToEnterCorrectValues?: string[];
  practicalExample?: { title?: string; problemStatement: string; givenValues?: string[] };
  stepByStepExampleSolution?: { stepTitle: string; working: string; explanation?: string }[];
  howToUnderstandResult?: string[];
  formulas?: GuideFormulaItem[];
  commonMistakes?: { mistake: string; correction: string }[];
  tipsForBetterResults?: string[];

  // Optional flexible article sections, tables, images & user-provided screenshots
  mainArticleSections?: GuideContentSection[];
  tables?: GuideTable[];
  images?: GuideMediaItem[];
  screenshots?: GuideMediaItem[];

  // FAQs & internal/external links
  faqs?: FaqItem[];
  relatedGuideSlugs?: string[];
  /** Provide ONLY a real verified external calculator URL when ready. Never invent URLs. */
  relatedToolLink?: {
    label: string;
    url: string;
    description?: string;
  };

  // SEO & authorship metadata
  seoTitle: string;
  seoDescription: string;
  author: string;
  publishedDate: string;
  updatedDate: string;
}

export interface LearningArticleEntry {
  slug: string;
  title: string;
  categorySlug: string;
  shortDescription: string;
  status: PublishStatus;
  keywords: string[];
  readTime?: string;
  intro?: string;
  sections?: GuideContentSection[];
  formulas?: GuideFormulaItem[];
  solvedExamples?: { title: string; problem: string; steps: string[]; answer: string }[];
  tables?: GuideTable[];
  images?: GuideMediaItem[];
  faqs?: FaqItem[];
  relatedGuideSlugs?: string[];
  relatedArticleSlugs?: string[];
  seoTitle: string;
  seoDescription: string;
  author: string;
  publishedDate: string;
  updatedDate: string;
}
