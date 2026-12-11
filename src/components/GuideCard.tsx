import { Link } from 'react-router-dom';
import { ArrowRight, Bookmark, Clock, FileEdit } from 'lucide-react';
import { GUIDE_CATEGORY_MAP } from '../content/categories';
import type { GuideEntry } from '../content/types';
import { MathIcon } from './BrandAndIcons';

interface GuideCardProps {
  guide: GuideEntry;
  isBookmarked?: boolean;
  onToggleBookmark?: (slug: string) => void;
}

/**
 * Exact RajToolBox-matched Guide Card:
 * - Published guides link to `/guides/:slug`, support bookmarks, and show "Read Guide →".
 * - Draft guides never link to empty/fake articles; they cleanly display Draft status.
 */
export function GuideCard({ guide, isBookmarked = false, onToggleBookmark }: GuideCardProps) {
  const category = GUIDE_CATEGORY_MAP[guide.categorySlug];
  const categoryLabel = category?.shortLabel || 'MATH GUIDE';
  const iconName = category?.iconName || 'BookOpen';

  if (guide.status !== 'published') {
    return (
      <article className="group rounded-2xl border border-[#DFE5F2] dark:border-[#243055] bg-white dark:bg-[#121A33] p-6 shadow-sm flex flex-col justify-between transition-colors">
        <div>
          <div className="flex items-start justify-between gap-3">
            <div className="w-12 h-12 rounded-2xl bg-[#312E81]/[0.07] dark:bg-[#2563EB]/15 text-[#312E81] dark:text-[#60A5FA] flex items-center justify-center shrink-0">
              <MathIcon name={iconName} className="w-6 h-6" />
            </div>
            <div className="flex items-center gap-2 pt-1">
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#2563EB] dark:text-[#60A5FA]">
                {categoryLabel}
              </span>
              <span
                className="inline-flex items-center gap-1 rounded-md bg-[#F5F7FF] dark:bg-[#1B2648] border border-[#DFE5F2] dark:border-[#243055] px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#64708A] dark:text-[#9EB0D1]"
                title="Draft topic awaiting author-verified content"
              >
                <FileEdit className="w-3 h-3" />
                Draft
              </span>
            </div>
          </div>

          <h3 className="mt-5 text-lg font-bold text-[#18213B] dark:text-[#F1F5FF] leading-snug">
            {guide.title}
          </h3>
          <p className="mt-2 text-sm text-[#64708A] dark:text-[#9EB0D1] leading-relaxed line-clamp-2">
            {guide.shortDescription}
          </p>
        </div>

        <div className="mt-5 pt-4 border-t border-[#DFE5F2]/80 dark:border-[#243055] flex items-center justify-between gap-2">
          <span className="text-xs font-semibold text-[#312E81] dark:text-[#A5B4FC]">
            Awaiting Author Content
          </span>
          <span className="text-[11px] font-semibold uppercase tracking-wider text-[#64708A] dark:text-[#9EB0D1]">
            Planned Guide
          </span>
        </div>
      </article>
    );
  }

  return (
    <article className="group rounded-2xl border border-[#DFE5F2] dark:border-[#243055] bg-white dark:bg-[#121A33] p-6 shadow-sm hover:shadow-md hover:border-[#2563EB]/45 dark:hover:border-[#60A5FA]/45 transition-all flex flex-col justify-between">
      <div>
        <div className="flex items-start justify-between gap-3">
          <Link
            to={`/guides/${guide.slug}`}
            className="w-12 h-12 rounded-2xl bg-[#312E81]/[0.08] dark:bg-[#2563EB]/15 text-[#312E81] dark:text-[#60A5FA] group-hover:bg-[#312E81] group-hover:text-white dark:group-hover:bg-[#2563EB] flex items-center justify-center shrink-0 transition-colors"
            aria-label={guide.title}
          >
            <MathIcon name={iconName} className="w-6 h-6" />
          </Link>

          <div className="flex items-center gap-2.5 pt-1">
            <Link
              to={`/category/${guide.categorySlug}`}
              className="text-[11px] font-bold uppercase tracking-wider text-[#2563EB] dark:text-[#60A5FA] hover:underline"
            >
              {categoryLabel}
            </Link>
            {onToggleBookmark && (
              <button
                type="button"
                onClick={() => onToggleBookmark(guide.slug)}
                aria-label={isBookmarked ? `Remove ${guide.title} from saved guides` : `Save ${guide.title}`}
                aria-pressed={isBookmarked}
                className={`p-1 rounded-lg transition-colors cursor-pointer ${
                  isBookmarked
                    ? 'text-[#EAB308]'
                    : 'text-[#64708A] dark:text-[#9EB0D1] hover:text-[#312E81] dark:hover:text-[#F1F5FF]'
                }`}
              >
                <Bookmark className={`w-4 h-4 ${isBookmarked ? 'fill-current' : ''}`} />
              </button>
            )}
          </div>
        </div>

        <Link to={`/guides/${guide.slug}`} className="block mt-5">
          <h3 className="text-lg font-bold text-[#18213B] dark:text-[#F1F5FF] group-hover:text-[#2563EB] dark:group-hover:text-[#60A5FA] transition-colors leading-snug">
            {guide.title}
          </h3>
          <p className="mt-2 text-sm text-[#64708A] dark:text-[#9EB0D1] leading-relaxed line-clamp-2">
            {guide.shortDescription}
          </p>
        </Link>
      </div>

      <div className="mt-5 pt-4 border-t border-[#DFE5F2]/80 dark:border-[#243055] flex items-center justify-between gap-2">
        <Link
          to={`/guides/${guide.slug}`}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2563EB] dark:text-[#60A5FA] group-hover:gap-2 transition-all"
        >
          Read Guide
          <ArrowRight className="w-4 h-4" />
        </Link>

        <span className="inline-flex items-center gap-1 text-[11px] font-semibold uppercase tracking-wider text-[#64708A] dark:text-[#9EB0D1]">
          {guide.readTime ? (
            <>
              <Clock className="w-3 h-3" />
              {guide.readTime}
            </>
          ) : (
            'FREE GUIDE'
          )}
        </span>
      </div>
    </article>
  );
}
