import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Bookmark } from 'lucide-react';
import type { ToolDefinition } from '../data/toolsData';
import { CATEGORY_MAP } from '../data/siteConfig';
import { ToolIcon } from './BrandAndIcons';

interface ToolCardProps {
  tool: ToolDefinition;
  bookmarked?: boolean;
  onToggleBookmark?: (slug: string) => void;
}

export function ToolCard({ tool, bookmarked = false, onToggleBookmark }: ToolCardProps) {
  const category = CATEGORY_MAP[tool.categoryId];

  return (
    <article className="group relative flex flex-col justify-between rounded-3xl bg-white dark:bg-[#2C1C12] border border-amber-200/75 dark:border-amber-900/45 shadow-xs hover:shadow-md hover:border-[#EA580C]/45 transition-all duration-200 p-6">
      <div>
        {/* Exact RajToolBox top row: tinted icon box on left, uppercase category text + bookmark on right */}
        <div className="flex items-start justify-between gap-3">
          <div className="w-14 h-14 rounded-2xl bg-orange-50 dark:bg-orange-950/50 text-[#EA580C] flex items-center justify-center shrink-0 group-hover:bg-[#EA580C] group-hover:text-white transition-colors duration-200">
            <ToolIcon name={tool.iconName} className="w-6 h-6" />
          </div>
          <div className="flex items-center gap-2.5 pt-1">
            <span className="text-xs font-bold tracking-wider uppercase text-[#EA580C]">
              {category?.shortLabel ?? 'FOOD TOOL'}
            </span>
            {onToggleBookmark && (
              <button
                type="button"
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  onToggleBookmark(tool.slug);
                }}
                aria-label={bookmarked ? `Remove ${tool.name} from bookmarks` : `Bookmark ${tool.name}`}
                className={`p-1.5 rounded-lg transition cursor-pointer ${
                  bookmarked
                    ? 'text-[#EA580C] bg-orange-50 dark:bg-orange-950/60'
                    : 'text-stone-400 hover:text-[#EA580C] hover:bg-amber-50 dark:hover:bg-[#3A2619]'
                }`}
              >
                <Bookmark className={`w-4 h-4 ${bookmarked ? 'fill-current' : ''}`} />
              </button>
            )}
          </div>
        </div>

        {/* Tool Title & Description */}
        <h3 className="mt-5 text-lg sm:text-xl font-bold text-[#422006] dark:text-amber-50 group-hover:text-[#EA580C] transition-colors">
          <Link to={`/${tool.slug}`} className="focus:outline-none">
            <span className="absolute inset-0 rounded-3xl" aria-hidden="true" />
            {tool.name}
          </Link>
        </h3>
        <p className="mt-2 text-sm text-[#6B4423] dark:text-amber-200/75 leading-relaxed line-clamp-2">
          {tool.shortDescription}
        </p>
      </div>

      {/* Exact RajToolBox bottom bar: Open Tool -> on left, 100% FREE on right */}
      <div className="mt-5 pt-4 border-t border-amber-100 dark:border-amber-900/40 flex items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#EA580C]">
          Open Tool
          <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
        </span>
        <span className="text-[11px] font-semibold tracking-wider uppercase text-stone-400 dark:text-amber-200/45">
          100% FREE
        </span>
      </div>
    </article>
  );
}
