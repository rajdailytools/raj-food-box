import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Bookmark,
  BookOpen,
  Calendar,
  CheckCircle2,
  ChevronRight,
  Clock,
  ExternalLink,
  Image as ImageIcon,
  Lightbulb,
  AlertTriangle,
  ListChecks,
  Sigma,
  User,
  Info,
} from 'lucide-react';
import { GUIDE_CATEGORY_MAP } from '../content/categories';
import { PUBLISHED_GUIDES } from '../content/guides';
import type { GuideEntry } from '../content/types';
import { MathIcon } from './BrandAndIcons';
import { FaqAccordion } from './FaqAccordion';
import { GuideCard } from './GuideCard';

interface GuideTemplateViewProps {
  guide: GuideEntry;
  isBookmarked?: boolean;
  onToggleBookmark?: (slug: string) => void;
  isTemplatePreview?: boolean;
}

export function GuideTemplateView({
  guide,
  isBookmarked = false,
  onToggleBookmark,
  isTemplatePreview = false,
}: GuideTemplateViewProps) {
  const category = GUIDE_CATEGORY_MAP[guide.categorySlug];

  // Collect related published guides only (never link to draft guides)
  const relatedGuides: GuideEntry[] = (() => {
    const explicit = (guide.relatedGuideSlugs || [])
      .map((slug) => PUBLISHED_GUIDES.find((g) => g.slug === slug && g.slug !== guide.slug))
      .filter((g): g is GuideEntry => Boolean(g));
    if (explicit.length >= 3) return explicit.slice(0, 3);
    const sameCategory = PUBLISHED_GUIDES.filter(
      (g) => g.categorySlug === guide.categorySlug && g.slug !== guide.slug && !explicit.some((e) => e.slug === g.slug)
    );
    return [...explicit, ...sameCategory].slice(0, 3);
  })();

  // Build Table of Contents dynamically from populated sections only
  const tocItems: { id: string; label: string }[] = [];
  if (guide.whatIsThisTool?.length) tocItems.push({ id: 'what-is-this-tool', label: 'What Is This Tool?' });
  if (guide.whatIsThisToolUsedFor?.length) tocItems.push({ id: 'what-is-it-used-for', label: 'What Is This Tool Used For?' });
  if (guide.whenShouldYouUseIt?.length) tocItems.push({ id: 'when-to-use', label: 'When Should You Use It?' });
  if (guide.requirementsBeforeUsing?.length) tocItems.push({ id: 'requirements', label: 'Requirements Before Using' });
  if (guide.stepByStepInstructions?.length) tocItems.push({ id: 'step-by-step', label: 'Step-by-Step Instructions' });
  if (guide.inputFieldExplanations?.length) tocItems.push({ id: 'input-fields', label: 'Input Field Explanation' });
  if (guide.howToEnterCorrectValues?.length) tocItems.push({ id: 'enter-values', label: 'How to Enter Correct Values' });
  if (guide.screenshots?.length) tocItems.push({ id: 'screenshots', label: 'Tool Screenshots & Visual Steps' });
  if (guide.practicalExample) tocItems.push({ id: 'practical-example', label: 'Practical Example' });
  if (guide.stepByStepExampleSolution?.length) tocItems.push({ id: 'example-solution', label: 'Step-by-Step Example Solution' });
  if (guide.howToUnderstandResult?.length) tocItems.push({ id: 'understand-result', label: 'How to Understand the Result' });
  if (guide.formulas?.length) tocItems.push({ id: 'formula-used', label: 'Formula Used' });
  if (guide.tables?.length) tocItems.push({ id: 'reference-tables', label: 'Reference Tables' });
  if (guide.mainArticleSections?.length) tocItems.push({ id: 'detailed-notes', label: 'Detailed Study Notes' });
  if (guide.commonMistakes?.length) tocItems.push({ id: 'common-mistakes', label: 'Common Mistakes' });
  if (guide.tipsForBetterResults?.length) tocItems.push({ id: 'tips', label: 'Tips for Better Results' });
  if (guide.faqs?.length) tocItems.push({ id: 'faqs', label: 'Frequently Asked Questions' });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-sm text-[#64708A] dark:text-[#9EB0D1] mb-6">
        <Link to="/" className="hover:text-[#2563EB] dark:hover:text-[#60A5FA] transition-colors">
          Home
        </Link>
        <ChevronRight className="w-4 h-4 shrink-0" />
        <Link to="/guides" className="hover:text-[#2563EB] dark:hover:text-[#60A5FA] transition-colors">
          All Guides
        </Link>
        {category && (
          <>
            <ChevronRight className="w-4 h-4 shrink-0" />
            <Link
              to={`/category/${category.slug}`}
              className="hover:text-[#2563EB] dark:hover:text-[#60A5FA] transition-colors"
            >
              {category.name}
            </Link>
          </>
        )}
        <ChevronRight className="w-4 h-4 shrink-0" />
        <span className="text-[#18213B] dark:text-[#F1F5FF] font-medium truncate max-w-[260px] sm:max-w-md">
          {guide.title}
        </span>
      </nav>

      {/* Non-indexed template preview banner when viewing /guide-template-preview */}
      {isTemplatePreview && (
        <div className="mb-6 rounded-2xl border border-[#EAB308]/50 bg-[#EAB308]/10 dark:bg-[#EAB308]/15 p-4 sm:p-5 flex items-start gap-3">
          <Info className="w-5 h-5 text-[#A16207] dark:text-[#FACC15] shrink-0 mt-0.5" />
          <div className="text-sm text-[#18213B] dark:text-[#F1F5FF] leading-relaxed">
            <strong className="font-bold">Reusable Guide Template Preview (Non-Indexed):</strong> This page demonstrates
            the complete 18-section RajMathBox.info guide layout, table formatting, formula cards, and optional screenshot
            gallery using clearly labeled structural placeholders. Real guides in <code className="font-mono text-xs px-1.5 py-0.5 rounded bg-white/80 dark:bg-[#121A33]">src/content/guides.ts</code>{' '}
            render only the sections populated by the author once marked <code className="font-mono text-xs px-1.5 py-0.5 rounded bg-white/80 dark:bg-[#121A33]">published</code>.
          </div>
        </div>
      )}

      {/* 1 & 2. Guide Title & Short Introduction Header Card */}
      <header className="rounded-3xl border border-[#DFE5F2] dark:border-[#243055] bg-white dark:bg-[#121A33] p-6 sm:p-8 lg:p-10 shadow-sm mb-8">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-5">
          <div className="flex flex-wrap items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-[#312E81]/[0.08] dark:bg-[#2563EB]/15 text-[#312E81] dark:text-[#60A5FA] flex items-center justify-center shrink-0">
              <MathIcon name={category?.iconName || 'BookOpen'} className="w-6 h-6" />
            </div>
            <div>
              {category && (
                <Link
                  to={`/category/${category.slug}`}
                  className="text-xs font-bold uppercase tracking-wider text-[#2563EB] dark:text-[#60A5FA] hover:underline"
                >
                  {category.name}
                </Link>
              )}
              <p className="text-xs text-[#64708A] dark:text-[#9EB0D1] mt-0.5">
                Guide Topic: {guide.toolName}
              </p>
            </div>
          </div>

          {onToggleBookmark && !isTemplatePreview && (
            <button
              type="button"
              onClick={() => onToggleBookmark(guide.slug)}
              className={`inline-flex items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                isBookmarked
                  ? 'border-[#EAB308] bg-[#EAB308]/10 text-[#A16207] dark:text-[#FACC15]'
                  : 'border-[#DFE5F2] dark:border-[#243055] bg-[#F5F7FF] dark:bg-[#1B2648] text-[#18213B] dark:text-[#F1F5FF] hover:border-[#2563EB]'
              }`}
            >
              <Bookmark className={`w-4 h-4 ${isBookmarked ? 'fill-current' : ''}`} />
              {isBookmarked ? 'Saved Guide' : 'Save Guide'}
            </button>
          )}
        </div>

        <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-[#18213B] dark:text-[#F1F5FF] leading-tight">
          {guide.title}
        </h1>

        {guide.shortIntroduction && (
          <p className="mt-4 text-base sm:text-lg text-[#64708A] dark:text-[#9EB0D1] leading-relaxed max-w-3xl">
            {guide.shortIntroduction}
          </p>
        )}

        <div className="mt-6 pt-5 border-t border-[#DFE5F2] dark:border-[#243055] flex flex-wrap items-center gap-x-6 gap-y-2 text-xs sm:text-sm text-[#64708A] dark:text-[#9EB0D1]">
          <span className="inline-flex items-center gap-1.5">
            <User className="w-4 h-4 text-[#312E81] dark:text-[#60A5FA]" />
            Author: <strong className="font-semibold text-[#18213B] dark:text-[#F1F5FF]">{guide.author}</strong>
          </span>
          {guide.updatedDate && (
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="w-4 h-4 text-[#312E81] dark:text-[#60A5FA]" />
              Updated: {guide.updatedDate}
            </span>
          )}
          {guide.readTime && (
            <span className="inline-flex items-center gap-1.5">
              <Clock className="w-4 h-4 text-[#312E81] dark:text-[#60A5FA]" />
              {guide.readTime}
            </span>
          )}
          <span className="inline-flex items-center gap-1.5">
            <BookOpen className="w-4 h-4 text-[#7C3AED] dark:text-[#A78BFA]" />
            Educational Guide Only
          </span>
        </div>
      </header>

      {/* Main Content Grid + Sticky Table of Contents Sidebar */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <article className="lg:col-span-8 space-y-8 min-w-0">
          {/* Optional Leading Educational Diagrams / Images */}
          {guide.images && guide.images.length > 0 && (
            <section className="rounded-2xl border border-[#DFE5F2] dark:border-[#243055] bg-white dark:bg-[#121A33] p-6 sm:p-7 shadow-sm">
              <div className="space-y-5">
                {guide.images.map((img, i) => (
                  <figure key={`${img.src}-${i}`} className="overflow-hidden rounded-2xl border border-[#DFE5F2] dark:border-[#243055] bg-[#F5F7FF] dark:bg-[#0B1020]">
                    <img
                      src={img.src}
                      alt={img.alt}
                      loading="lazy"
                      className="w-full h-auto max-h-[420px] object-cover"
                    />
                    {img.caption && (
                      <figcaption className="px-4 py-3 text-xs sm:text-sm text-[#64708A] dark:text-[#9EB0D1] border-t border-[#DFE5F2] dark:border-[#243055]">
                        {img.caption}
                      </figcaption>
                    )}
                  </figure>
                ))}
              </div>
            </section>
          )}

          {/* 3. What Is This Tool? */}
          {guide.whatIsThisTool && guide.whatIsThisTool.length > 0 && (
            <section id="what-is-this-tool" className="scroll-mt-24 rounded-2xl border border-[#DFE5F2] dark:border-[#243055] bg-white dark:bg-[#121A33] p-6 sm:p-8 shadow-sm">
              <h2 className="text-xl sm:text-2xl font-bold text-[#18213B] dark:text-[#F1F5FF] mb-4">
                What Is This Tool?
              </h2>
              <div className="space-y-3.5 text-[15px] sm:text-base text-[#64708A] dark:text-[#9EB0D1] leading-relaxed">
                {guide.whatIsThisTool.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
              </div>
            </section>
          )}

          {/* 4. What Is This Tool Used For? */}
          {guide.whatIsThisToolUsedFor && guide.whatIsThisToolUsedFor.length > 0 && (
            <section id="what-is-it-used-for" className="scroll-mt-24 rounded-2xl border border-[#DFE5F2] dark:border-[#243055] bg-white dark:bg-[#121A33] p-6 sm:p-8 shadow-sm">
              <h2 className="text-xl sm:text-2xl font-bold text-[#18213B] dark:text-[#F1F5FF] mb-4">
                What Is This Tool Used For?
              </h2>
              <ul className="space-y-3">
                {guide.whatIsThisToolUsedFor.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-[15px] sm:text-base text-[#64708A] dark:text-[#9EB0D1] leading-relaxed">
                    <CheckCircle2 className="w-5 h-5 text-[#2563EB] dark:text-[#60A5FA] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {/* 5. When Should You Use It? */}
          {guide.whenShouldYouUseIt && guide.whenShouldYouUseIt.length > 0 && (
            <section id="when-to-use" className="scroll-mt-24 rounded-2xl border border-[#DFE5F2] dark:border-[#243055] bg-white dark:bg-[#121A33] p-6 sm:p-8 shadow-sm">
              <h2 className="text-xl sm:text-2xl font-bold text-[#18213B] dark:text-[#F1F5FF] mb-4">
                When Should You Use It?
              </h2>
              <ul className="space-y-3">
                {guide.whenShouldYouUseIt.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-[15px] sm:text-base text-[#64708A] dark:text-[#9EB0D1] leading-relaxed">
                    <span className="w-2 h-2 rounded-full bg-[#7C3AED] dark:bg-[#A78BFA] shrink-0 mt-2.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {/* 6. Requirements Before Using the Tool */}
          {guide.requirementsBeforeUsing && guide.requirementsBeforeUsing.length > 0 && (
            <section id="requirements" className="scroll-mt-24 rounded-2xl border border-[#DFE5F2] dark:border-[#243055] bg-white dark:bg-[#121A33] p-6 sm:p-8 shadow-sm">
              <h2 className="text-xl sm:text-2xl font-bold text-[#18213B] dark:text-[#F1F5FF] mb-4 flex items-center gap-2.5">
                <ListChecks className="w-5 h-5 text-[#312E81] dark:text-[#60A5FA]" />
                Requirements Before Using the Tool
              </h2>
              <ul className="space-y-2.5">
                {guide.requirementsBeforeUsing.map((req, idx) => (
                  <li key={idx} className="flex items-start gap-3 rounded-xl bg-[#F5F7FF] dark:bg-[#0B1020]/70 border border-[#DFE5F2]/80 dark:border-[#243055] px-4 py-3 text-sm sm:text-[15px] text-[#18213B] dark:text-[#F1F5FF]">
                    <span className="font-mono text-xs font-bold text-[#2563EB] dark:text-[#60A5FA] mt-0.5">
                      0{idx + 1}
                    </span>
                    <span>{req}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {/* 7. Step-by-Step Instructions */}
          {guide.stepByStepInstructions && guide.stepByStepInstructions.length > 0 && (
            <section id="step-by-step" className="scroll-mt-24 rounded-2xl border border-[#DFE5F2] dark:border-[#243055] bg-white dark:bg-[#121A33] p-6 sm:p-8 shadow-sm">
              <h2 className="text-xl sm:text-2xl font-bold text-[#18213B] dark:text-[#F1F5FF] mb-5">
                Step-by-Step Instructions
              </h2>
              <ol className="space-y-4">
                {guide.stepByStepInstructions.map((step, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-4 rounded-2xl border border-[#DFE5F2] dark:border-[#243055] bg-[#F5F7FF]/60 dark:bg-[#0B1020]/50 p-4 sm:p-5"
                  >
                    <span className="w-8 h-8 rounded-xl bg-[#312E81] dark:bg-[#2563EB] text-white font-mono text-sm font-bold flex items-center justify-center shrink-0">
                      {idx + 1}
                    </span>
                    <div>
                      <h3 className="font-bold text-base text-[#18213B] dark:text-[#F1F5FF]">
                        {step.title}
                      </h3>
                      <p className="mt-1.5 text-sm sm:text-[15px] text-[#64708A] dark:text-[#9EB0D1] leading-relaxed">
                        {step.detail}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </section>
          )}

          {/* 8. Input Field Explanation */}
          {guide.inputFieldExplanations && guide.inputFieldExplanations.length > 0 && (
            <section id="input-fields" className="scroll-mt-24 rounded-2xl border border-[#DFE5F2] dark:border-[#243055] bg-white dark:bg-[#121A33] p-6 sm:p-8 shadow-sm">
              <h2 className="text-xl sm:text-2xl font-bold text-[#18213B] dark:text-[#F1F5FF] mb-4">
                Input Field Explanation
              </h2>
              <div className="overflow-x-auto rounded-xl border border-[#DFE5F2] dark:border-[#243055]">
                <table className="w-full text-left border-collapse text-sm">
                  <thead>
                    <tr className="bg-[#F5F7FF] dark:bg-[#1B2648] text-[#18213B] dark:text-[#F1F5FF]">
                      <th className="py-3 px-4 font-bold border-b border-[#DFE5F2] dark:border-[#243055]">Field Name</th>
                      <th className="py-3 px-4 font-bold border-b border-[#DFE5F2] dark:border-[#243055]">What It Represents</th>
                      <th className="py-3 px-4 font-bold border-b border-[#DFE5F2] dark:border-[#243055]">Format</th>
                      <th className="py-3 px-4 font-bold border-b border-[#DFE5F2] dark:border-[#243055]">Example</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#DFE5F2] dark:divide-[#243055] text-[#64708A] dark:text-[#9EB0D1]">
                    {guide.inputFieldExplanations.map((field, idx) => (
                      <tr key={idx} className="hover:bg-[#F5F7FF]/50 dark:hover:bg-[#182344]/40">
                        <td className="py-3 px-4 font-semibold text-[#18213B] dark:text-[#F1F5FF] whitespace-nowrap">
                          {field.fieldName}
                        </td>
                        <td className="py-3 px-4">{field.description}</td>
                        <td className="py-3 px-4 whitespace-nowrap">{field.acceptedFormat || '—'}</td>
                        <td className="py-3 px-4 font-mono text-xs text-[#312E81] dark:text-[#60A5FA] whitespace-nowrap">
                          {field.exampleValue || '—'}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          )}

          {/* 9. How to Enter Correct Values */}
          {guide.howToEnterCorrectValues && guide.howToEnterCorrectValues.length > 0 && (
            <section id="enter-values" className="scroll-mt-24 rounded-2xl border border-[#DFE5F2] dark:border-[#243055] bg-white dark:bg-[#121A33] p-6 sm:p-8 shadow-sm">
              <h2 className="text-xl sm:text-2xl font-bold text-[#18213B] dark:text-[#F1F5FF] mb-4">
                How to Enter Correct Values
              </h2>
              <ul className="space-y-3">
                {guide.howToEnterCorrectValues.map((tip, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-[15px] sm:text-base text-[#64708A] dark:text-[#9EB0D1] leading-relaxed">
                    <CheckCircle2 className="w-5 h-5 text-[#312E81] dark:text-[#60A5FA] shrink-0 mt-0.5" />
                    <span>{tip}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {/* Optional Author-Supplied Tool Screenshots Gallery */}
          {guide.screenshots && guide.screenshots.length > 0 && (
            <section id="screenshots" className="scroll-mt-24 rounded-2xl border border-[#DFE5F2] dark:border-[#243055] bg-white dark:bg-[#121A33] p-6 sm:p-8 shadow-sm">
              <h2 className="text-xl sm:text-2xl font-bold text-[#18213B] dark:text-[#F1F5FF] mb-5 flex items-center gap-2.5">
                <ImageIcon className="w-5 h-5 text-[#2563EB] dark:text-[#60A5FA]" />
                Tool Screenshots &amp; Visual Steps
              </h2>
              <div className="space-y-6">
                {guide.screenshots.map((shot, idx) => (
                  <figure
                    key={`${shot.src}-${idx}`}
                    className="overflow-hidden rounded-2xl border border-[#DFE5F2] dark:border-[#243055] bg-[#F5F7FF] dark:bg-[#0B1020]"
                  >
                    {shot.stepLabel && (
                      <div className="px-4 py-2.5 bg-[#312E81]/[0.06] dark:bg-[#1B2648] border-b border-[#DFE5F2] dark:border-[#243055] text-xs font-bold uppercase tracking-wider text-[#312E81] dark:text-[#60A5FA]">
                        {shot.stepLabel}
                      </div>
                    )}
                    <div className="p-3 sm:p-4">
                      <img
                        src={shot.src}
                        alt={shot.alt}
                        loading="lazy"
                        className="w-full h-auto rounded-xl border border-[#DFE5F2] dark:border-[#243055]"
                      />
                    </div>
                    {shot.caption && (
                      <figcaption className="px-4 pb-4 text-xs sm:text-sm text-[#64708A] dark:text-[#9EB0D1]">
                        {shot.caption}
                      </figcaption>
                    )}
                  </figure>
                ))}
              </div>
            </section>
          )}

          {/* 10. Practical Example */}
          {guide.practicalExample && (
            <section id="practical-example" className="scroll-mt-24 rounded-2xl border border-[#DFE5F2] dark:border-[#243055] bg-white dark:bg-[#121A33] p-6 sm:p-8 shadow-sm">
              <h2 className="text-xl sm:text-2xl font-bold text-[#18213B] dark:text-[#F1F5FF] mb-4">
                {guide.practicalExample.title || 'Practical Example'}
              </h2>
              <div className="rounded-2xl border border-[#2563EB]/25 bg-[#F5F7FF] dark:bg-[#0B1020] p-5">
                <p className="text-[15px] sm:text-base font-medium text-[#18213B] dark:text-[#F1F5FF] leading-relaxed">
                  {guide.practicalExample.problemStatement}
                </p>
                {guide.practicalExample.givenValues && guide.practicalExample.givenValues.length > 0 && (
                  <div className="mt-4 pt-4 border-t border-[#DFE5F2] dark:border-[#243055]">
                    <p className="text-xs font-bold uppercase tracking-wider text-[#2563EB] dark:text-[#60A5FA] mb-2">
                      Given Values
                    </p>
                    <ul className="space-y-1.5 font-mono text-sm text-[#18213B] dark:text-[#F1F5FF]">
                      {guide.practicalExample.givenValues.map((v, idx) => (
                        <li key={idx}>• {v}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </section>
          )}

          {/* 11. Step-by-Step Example Solution */}
          {guide.stepByStepExampleSolution && guide.stepByStepExampleSolution.length > 0 && (
            <section id="example-solution" className="scroll-mt-24 rounded-2xl border border-[#DFE5F2] dark:border-[#243055] bg-white dark:bg-[#121A33] p-6 sm:p-8 shadow-sm">
              <h2 className="text-xl sm:text-2xl font-bold text-[#18213B] dark:text-[#F1F5FF] mb-5">
                Step-by-Step Example Solution
              </h2>
              <div className="space-y-4">
                {guide.stepByStepExampleSolution.map((item, idx) => (
                  <div
                    key={idx}
                    className="rounded-2xl border border-[#DFE5F2] dark:border-[#243055] bg-[#F5F7FF]/50 dark:bg-[#0B1020]/60 p-4 sm:p-5"
                  >
                    <p className="text-xs font-bold uppercase tracking-wider text-[#7C3AED] dark:text-[#A78BFA] mb-1.5">
                      Step {idx + 1}: {item.stepTitle}
                    </p>
                    <div className="rounded-xl bg-white dark:bg-[#121A33] border border-[#DFE5F2] dark:border-[#243055] px-4 py-3 font-mono text-sm text-[#18213B] dark:text-[#F1F5FF] overflow-x-auto">
                      {item.working}
                    </div>
                    {item.explanation && (
                      <p className="mt-2.5 text-sm text-[#64708A] dark:text-[#9EB0D1] leading-relaxed">
                        {item.explanation}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* 12. How to Understand the Result */}
          {guide.howToUnderstandResult && guide.howToUnderstandResult.length > 0 && (
            <section id="understand-result" className="scroll-mt-24 rounded-2xl border border-[#DFE5F2] dark:border-[#243055] bg-white dark:bg-[#121A33] p-6 sm:p-8 shadow-sm">
              <h2 className="text-xl sm:text-2xl font-bold text-[#18213B] dark:text-[#F1F5FF] mb-4">
                How to Understand the Result
              </h2>
              <div className="space-y-3 text-[15px] sm:text-base text-[#64708A] dark:text-[#9EB0D1] leading-relaxed">
                {guide.howToUnderstandResult.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
              </div>
            </section>
          )}

          {/* 13. Formula Used */}
          {guide.formulas && guide.formulas.length > 0 && (
            <section id="formula-used" className="scroll-mt-24 rounded-2xl border border-[#DFE5F2] dark:border-[#243055] bg-white dark:bg-[#121A33] p-6 sm:p-8 shadow-sm">
              <h2 className="text-xl sm:text-2xl font-bold text-[#18213B] dark:text-[#F1F5FF] mb-5 flex items-center gap-2.5">
                <Sigma className="w-5 h-5 text-[#312E81] dark:text-[#EAB308]" />
                Formula Used
              </h2>
              <div className="space-y-4">
                {guide.formulas.map((f, idx) => (
                  <div
                    key={idx}
                    className="rounded-2xl border-l-4 border-l-[#EAB308] border border-[#DFE5F2] dark:border-[#243055] bg-[#F5F7FF] dark:bg-[#0B1020] p-5"
                  >
                    <p className="text-xs font-bold uppercase tracking-wider text-[#312E81] dark:text-[#60A5FA] mb-2">
                      {f.name}
                    </p>
                    <p className="font-mono text-base sm:text-lg font-semibold text-[#18213B] dark:text-[#F1F5FF] overflow-x-auto">
                      {f.expression}
                    </p>
                    {f.explanation && (
                      <p className="mt-2.5 text-sm text-[#64708A] dark:text-[#9EB0D1] leading-relaxed">
                        {f.explanation}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Optional Reference Tables */}
          {guide.tables && guide.tables.length > 0 && (
            <section id="reference-tables" className="scroll-mt-24 rounded-2xl border border-[#DFE5F2] dark:border-[#243055] bg-white dark:bg-[#121A33] p-6 sm:p-8 shadow-sm space-y-6">
              {guide.tables.map((table, tIdx) => (
                <div key={tIdx}>
                  {table.title && (
                    <h2 className="text-xl font-bold text-[#18213B] dark:text-[#F1F5FF] mb-4">
                      {table.title}
                    </h2>
                  )}
                  <div className="overflow-x-auto rounded-xl border border-[#DFE5F2] dark:border-[#243055]">
                    <table className="w-full text-left border-collapse text-sm">
                      <thead>
                        <tr className="bg-[#F5F7FF] dark:bg-[#1B2648] text-[#18213B] dark:text-[#F1F5FF]">
                          {table.headers.map((h, hIdx) => (
                            <th key={hIdx} className="py-3 px-4 font-bold border-b border-[#DFE5F2] dark:border-[#243055]">
                              {h}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#DFE5F2] dark:divide-[#243055] text-[#64708A] dark:text-[#9EB0D1]">
                        {table.rows.map((row, rIdx) => (
                          <tr key={rIdx} className="hover:bg-[#F5F7FF]/40 dark:hover:bg-[#182344]/40">
                            {row.map((cell, cIdx) => (
                              <td key={cIdx} className="py-3 px-4">
                                {cell}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              ))}
            </section>
          )}

          {/* Optional Main Article Sections */}
          {guide.mainArticleSections && guide.mainArticleSections.length > 0 && (
            <section id="detailed-notes" className="scroll-mt-24 rounded-2xl border border-[#DFE5F2] dark:border-[#243055] bg-white dark:bg-[#121A33] p-6 sm:p-8 shadow-sm space-y-6">
              {guide.mainArticleSections.map((sec, idx) => (
                <div key={idx}>
                  <h2 className="text-xl sm:text-2xl font-bold text-[#18213B] dark:text-[#F1F5FF]">
                    {sec.heading}
                  </h2>
                  {sec.subheading && (
                    <h3 className="mt-1.5 text-base font-semibold text-[#2563EB] dark:text-[#60A5FA]">
                      {sec.subheading}
                    </h3>
                  )}
                  <div className="mt-3 space-y-3 text-[15px] sm:text-base text-[#64708A] dark:text-[#9EB0D1] leading-relaxed">
                    {sec.paragraphs.map((p, pIdx) => (
                      <p key={pIdx}>{p}</p>
                    ))}
                  </div>
                </div>
              ))}
            </section>
          )}

          {/* 14. Common Mistakes */}
          {guide.commonMistakes && guide.commonMistakes.length > 0 && (
            <section id="common-mistakes" className="scroll-mt-24 rounded-2xl border border-[#DFE5F2] dark:border-[#243055] bg-white dark:bg-[#121A33] p-6 sm:p-8 shadow-sm">
              <h2 className="text-xl sm:text-2xl font-bold text-[#18213B] dark:text-[#F1F5FF] mb-5 flex items-center gap-2.5">
                <AlertTriangle className="w-5 h-5 text-[#EAB308]" />
                Common Mistakes to Avoid
              </h2>
              <div className="space-y-4">
                {guide.commonMistakes.map((item, idx) => (
                  <div
                    key={idx}
                    className="rounded-2xl border border-[#DFE5F2] dark:border-[#243055] bg-[#F5F7FF]/60 dark:bg-[#0B1020]/60 p-4 sm:p-5 grid grid-cols-1 sm:grid-cols-2 gap-4"
                  >
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-rose-600 dark:text-rose-400 mb-1">
                        Mistake
                      </p>
                      <p className="text-sm text-[#18213B] dark:text-[#F1F5FF] leading-relaxed">
                        {item.mistake}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-400 mb-1">
                        How to Fix It
                      </p>
                      <p className="text-sm text-[#64708A] dark:text-[#9EB0D1] leading-relaxed">
                        {item.correction}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* 15. Tips for Better Results */}
          {guide.tipsForBetterResults && guide.tipsForBetterResults.length > 0 && (
            <section id="tips" className="scroll-mt-24 rounded-2xl border border-[#DFE5F2] dark:border-[#243055] bg-white dark:bg-[#121A33] p-6 sm:p-8 shadow-sm">
              <h2 className="text-xl sm:text-2xl font-bold text-[#18213B] dark:text-[#F1F5FF] mb-4 flex items-center gap-2.5">
                <Lightbulb className="w-5 h-5 text-[#EAB308]" />
                Tips for Better Results
              </h2>
              <ul className="space-y-3">
                {guide.tipsForBetterResults.map((tip, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-[15px] sm:text-base text-[#64708A] dark:text-[#9EB0D1] leading-relaxed">
                    <CheckCircle2 className="w-5 h-5 text-[#7C3AED] dark:text-[#A78BFA] shrink-0 mt-0.5" />
                    <span>{tip}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {/* 16. FAQs */}
          {guide.faqs && guide.faqs.length > 0 && (
            <section id="faqs" className="scroll-mt-24">
              <h2 className="text-xl sm:text-2xl font-bold text-[#18213B] dark:text-[#F1F5FF] mb-4">
                Frequently Asked Questions
              </h2>
              <FaqAccordion items={guide.faqs} />
            </section>
          )}

          {/* 18. Related Tool Link (ONLY rendered when author supplies a real verified URL) */}
          {guide.relatedToolLink?.url && (
            <section className="rounded-2xl border border-[#2563EB]/30 bg-gradient-to-r from-[#312E81] to-[#2563EB] p-6 sm:p-8 text-white shadow-sm">
              <p className="text-xs font-bold uppercase tracking-wider text-[#EAB308] mb-2">
                Related Tool Reference
              </p>
              <h2 className="text-xl sm:text-2xl font-bold">{guide.relatedToolLink.label}</h2>
              {guide.relatedToolLink.description && (
                <p className="mt-2 text-sm sm:text-base text-white/85 max-w-2xl">
                  {guide.relatedToolLink.description}
                </p>
              )}
              <a
                href={guide.relatedToolLink.url}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex items-center gap-2 rounded-xl bg-white px-5 py-2.5 text-sm font-bold text-[#312E81] hover:bg-[#F5F7FF] transition-colors"
              >
                Open Related Tool
                <ExternalLink className="w-4 h-4" />
              </a>
            </section>
          )}
        </article>

        {/* Sticky Sidebar: Table of Contents + Guide Navigation */}
        <aside className="lg:col-span-4 space-y-6 lg:sticky lg:top-24">
          {tocItems.length > 0 && (
            <div className="rounded-2xl border border-[#DFE5F2] dark:border-[#243055] bg-white dark:bg-[#121A33] p-6 shadow-sm">
              <h2 className="text-xs font-bold uppercase tracking-wider text-[#2563EB] dark:text-[#60A5FA] mb-4">
                In This Guide
              </h2>
              <nav aria-label="Guide sections">
                <ul className="space-y-2">
                  {tocItems.map((item) => (
                    <li key={item.id}>
                      <a
                        href={`#${item.id}`}
                        className="block rounded-lg px-2.5 py-1.5 text-sm text-[#64708A] dark:text-[#9EB0D1] hover:bg-[#F5F7FF] dark:hover:bg-[#1B2648] hover:text-[#312E81] dark:hover:text-[#F1F5FF] transition-colors"
                      >
                        {item.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            </div>
          )}

          <div className="rounded-2xl border border-[#DFE5F2] dark:border-[#243055] bg-white dark:bg-[#121A33] p-6 shadow-sm">
            <h2 className="text-xs font-bold uppercase tracking-wider text-[#2563EB] dark:text-[#60A5FA] mb-3">
              Explore More Guides
            </h2>
            <p className="text-sm text-[#64708A] dark:text-[#9EB0D1] leading-relaxed mb-4">
              Browse all 20 mathematics guide categories and educational articles across RajMathBox.info.
            </p>
            <div className="flex flex-col gap-2.5">
              {category && (
                <Link
                  to={`/category/${category.slug}`}
                  className="inline-flex items-center justify-between rounded-xl border border-[#DFE5F2] dark:border-[#243055] bg-[#F5F7FF] dark:bg-[#0B1020] px-4 py-2.5 text-sm font-semibold text-[#18213B] dark:text-[#F1F5FF] hover:border-[#2563EB] transition-colors"
                >
                  <span className="truncate">{category.name}</span>
                  <ArrowRight className="w-4 h-4 shrink-0 text-[#2563EB] dark:text-[#60A5FA]" />
                </Link>
              )}
              <Link
                to="/categories"
                className="inline-flex items-center justify-between rounded-xl border border-[#DFE5F2] dark:border-[#243055] px-4 py-2.5 text-sm font-semibold text-[#18213B] dark:text-[#F1F5FF] hover:border-[#2563EB] transition-colors"
              >
                <span>All 20 Categories</span>
                <ArrowRight className="w-4 h-4 shrink-0 text-[#2563EB] dark:text-[#60A5FA]" />
              </Link>
              <Link
                to="/guides"
                className="inline-flex items-center justify-between rounded-xl border border-[#DFE5F2] dark:border-[#243055] px-4 py-2.5 text-sm font-semibold text-[#18213B] dark:text-[#F1F5FF] hover:border-[#2563EB] transition-colors"
              >
                <span>Guide Directory</span>
                <ArrowRight className="w-4 h-4 shrink-0 text-[#2563EB] dark:text-[#60A5FA]" />
              </Link>
            </div>
          </div>
        </aside>
      </div>

      {/* 17. Related Guides (published guides only) */}
      {relatedGuides.length > 0 && (
        <section className="mt-14 pt-10 border-t border-[#DFE5F2] dark:border-[#243055]">
          <div className="flex items-center justify-between gap-4 mb-6">
            <h2 className="text-2xl font-extrabold text-[#18213B] dark:text-[#F1F5FF]">
              Related Mathematics Guides
            </h2>
            <Link
              to="/guides"
              className="text-sm font-semibold text-[#2563EB] dark:text-[#60A5FA] hover:underline inline-flex items-center gap-1"
            >
              View All Guides
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {relatedGuides.map((rel) => (
              <GuideCard key={rel.slug} guide={rel} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
