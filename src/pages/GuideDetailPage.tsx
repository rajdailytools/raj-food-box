import { useParams } from 'react-router-dom';
import { SITE_CONFIG } from '../data/siteConfig';
import { GUIDE_CATEGORY_MAP } from '../content/categories';
import { PUBLISHED_GUIDE_BY_SLUG } from '../content/guides';
import type { GuideEntry } from '../content/types';
import { SeoHead } from '../components/SeoHead';
import { GuideTemplateView } from '../components/GuideTemplateView';
import { useBookmarks } from '../hooks/useBookmarks';
import { NotFoundPage } from './TrustPages';

/**
 * Live Guide Detail Page (`/guides/:slug`).
 * Strictly renders ONLY published guides (`status === 'published'`).
 * Draft topics or unknown slugs cleanly return the 404 NotFoundPage.
 */
export function GuideDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const { isBookmarked, toggleBookmark } = useBookmarks();

  const guide = slug ? PUBLISHED_GUIDE_BY_SLUG[slug] : undefined;
  if (!guide) {
    return <NotFoundPage />;
  }

  const category = GUIDE_CATEGORY_MAP[guide.categorySlug];

  return (
    <>
      <SeoHead
        title={guide.seoTitle || `${guide.title} | ${SITE_CONFIG.brandName}`}
        description={guide.seoDescription || guide.shortDescription}
        canonicalPath={`/guides/${guide.slug}`}
        ogType="article"
        breadcrumbs={[
          { name: 'Home', url: '/' },
          { name: 'All Guides', url: '/guides' },
          ...(category ? [{ name: category.name, url: `/category/${category.slug}` }] : []),
          { name: guide.title, url: `/guides/${guide.slug}` },
        ]}
        faqs={guide.faqs}
        articleSchema={{
          headline: guide.title,
          description: guide.seoDescription || guide.shortDescription,
          datePublished: guide.publishedDate || new Date().toISOString().slice(0, 10),
          dateModified: guide.updatedDate || guide.publishedDate || new Date().toISOString().slice(0, 10),
          section: category?.name || 'Mathematics Guides',
          author: guide.author || SITE_CONFIG.owner,
        }}
      />
      <GuideTemplateView
        guide={guide}
        isBookmarked={isBookmarked(guide.slug)}
        onToggleBookmark={toggleBookmark}
      />
    </>
  );
}

/**
 * Non-indexed Structural Blueprint Preview (`/guide-template-preview`).
 * Uses clearly marked structural placeholders (zero fabricated calculator instructions)
 * so the site owner can inspect all 18 guide sections, tables, formulas, and media slots.
 */
const TEMPLATE_BLUEPRINT_PREVIEW: GuideEntry = {
  slug: 'guide-template-preview',
  title: '[Guide Title Placeholder — e.g., How to Use a Mathematics Tool]',
  categorySlug: 'mathematics-formula-guides',
  shortDescription: 'Structural preview of the reusable 18-section RajMathBox.info guide page template.',
  status: 'draft',
  kind: 'tool-tutorial',
  toolName: '[Tool Name Field]',
  keywords: ['template preview'],
  readTime: '[Read Time]',
  shortIntroduction:
    '[Section 2 — Short Introduction]: A concise 2–3 sentence summary explaining what readers will learn in this guide and which calculation or mathematical concept it covers.',
  whatIsThisTool: [
    '[Section 3 — What Is This Tool?]: Plain-language overview authored by Raj Singh Sengar describing the exact purpose of the mathematics tool without fluff.',
  ],
  whatIsThisToolUsedFor: [
    '[Section 4 — Primary Use Case 1]: Real classroom, homework, or exam-verification use case.',
    '[Section 4 — Primary Use Case 2]: Secondary scenario where learners benefit from the tool.',
  ],
  whenShouldYouUseIt: [
    '[Section 5 — When to Use]: Clear guidance on when this specific tool is the right choice versus manual steps or a different calculator.',
  ],
  requirementsBeforeUsing: [
    '[Section 6 — Prerequisite Value 1]: Required input values or measurement units to gather before starting.',
    '[Section 6 — Prerequisite Value 2]: Notation or rounding expectations to note beforehand.',
  ],
  stepByStepInstructions: [
    {
      title: '[Step 1 Heading]',
      detail: '[Section 7 — Step-by-Step Instructions]: Exact verified instructions matching the real tool interface.',
    },
    {
      title: '[Step 2 Heading]',
      detail: '[Section 7 — Next Action]: Clear explanation of how to confirm inputs and read the displayed output.',
    },
  ],
  inputFieldExplanations: [
    {
      fieldName: '[Field Label 1]',
      description: '[Section 8 — Input Field Explanation]: Describes what value belongs in this box.',
      acceptedFormat: 'Numeric / Decimal',
      exampleValue: '[Sample Input]',
    },
    {
      fieldName: '[Field Label 2]',
      description: '[Section 8 — Second Input Field]: Describes units, signs, or notation rules.',
      acceptedFormat: 'Integer / Unit',
      exampleValue: '[Sample Input]',
    },
  ],
  howToEnterCorrectValues: [
    '[Section 9 — Input Accuracy Tip]: Explain decimals, negative signs, parentheses, or unit consistency rules.',
  ],
  screenshots: [
    {
      src: SITE_CONFIG.heroImage,
      alt: 'Illustrative placeholder showing how author-supplied tool screenshots appear inside a published guide',
      stepLabel: 'Optional Screenshot Slot — Step Visual',
      caption:
        '[Optional Screenshot Gallery]: When real tool screenshots are supplied in guide.screenshots[], they render cleanly inside framed cards with step labels and captions. When omitted, this entire section is hidden automatically.',
    },
  ],
  practicalExample: {
    title: 'Practical Example',
    problemStatement:
      '[Section 10 — Practical Example]: A realistic, author-verified mathematics problem statement showing how to map real numbers to the tool inputs.',
    givenValues: ['[Given Variable 1 = Value]', '[Given Variable 2 = Value]'],
  },
  stepByStepExampleSolution: [
    {
      stepTitle: '[Solution Step 1]',
      working: '[Monospace Mathematical Working Line 1]',
      explanation: '[Section 11 — Explanation of why this step works.]',
    },
    {
      stepTitle: '[Solution Step 2]',
      working: '[Monospace Final Computed Result]',
      explanation: '[Section 11 — Verification note confirming the result.]',
    },
  ],
  howToUnderstandResult: [
    '[Section 12 — Interpreting the Output]: Explains units, rounding precision, sign meaning, and how to sanity-check the final answer.',
  ],
  formulas: [
    {
      name: '[Section 13 — Formula Name]',
      expression: 'Result = f(Input_1, Input_2)',
      explanation: '[Clear definition of every symbol and variable used in the formula.]',
    },
  ],
  tables: [
    {
      title: '[Optional Reference Table]',
      headers: ['Symbol / Term', 'Meaning', 'Unit / Notes'],
      rows: [
        ['[Symbol A]', '[Definition of Symbol A]', '[Notes]'],
        ['[Symbol B]', '[Definition of Symbol B]', '[Notes]'],
      ],
    },
  ],
  commonMistakes: [
    {
      mistake: '[Section 14 — Common Mistake]: Example of a typical input or formula error.',
      correction: '[How to Fix It]: Clear corrective check so learners avoid the error.',
    },
  ],
  tipsForBetterResults: [
    '[Section 15 — Practical Tip]: Short actionable habit for checking accuracy and units.',
  ],
  faqs: [
    {
      question: '[Section 16 — Frequently Asked Question Placeholder]?',
      answer:
        'Each published guide supports its own FAQ accordion and automatically emits matching FAQPage JSON-LD structured data.',
    },
  ],
  seoTitle: 'Guide Template Structure Preview | RajMathBox.info',
  seoDescription: 'Non-indexed structural preview of the 18-section RajMathBox.info guide page template.',
  author: SITE_CONFIG.owner,
  publishedDate: 'Template Preview',
  updatedDate: 'Template Preview',
};

export function GuideTemplatePreviewPage() {
  return (
    <>
      <SeoHead
        title={`Guide Template Structure Preview | ${SITE_CONFIG.brandName}`}
        description="Non-indexed architectural preview of the 18-section RajMathBox.info guide template."
        canonicalPath="/guide-template-preview"
        noindex={true}
      />
      <GuideTemplateView guide={TEMPLATE_BLUEPRINT_PREVIEW} isTemplatePreview={true} />
    </>
  );
}
