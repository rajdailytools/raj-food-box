import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import type { FaqItem } from './SeoHead';

export function FaqAccordion({ items }: { items: FaqItem[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  if (!items.length) return null;

  return (
    <div className="space-y-3">
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div
            key={item.question}
            className="rounded-2xl border border-[#DFE5F2] dark:border-[#243055] bg-white dark:bg-[#121A33] overflow-hidden transition-colors"
          >
            <button
              type="button"
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              aria-expanded={isOpen}
              className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left hover:bg-[#F5F7FF]/70 dark:hover:bg-[#182344]/60 transition-colors cursor-pointer"
            >
              <span className="font-semibold text-[15px] sm:text-base text-[#18213B] dark:text-[#F1F5FF] leading-snug">
                {item.question}
              </span>
              <span
                className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 transition-transform duration-200 ${
                  isOpen
                    ? 'bg-[#312E81] text-white dark:bg-[#2563EB] rotate-180'
                    : 'bg-[#F5F7FF] dark:bg-[#1B2648] text-[#312E81] dark:text-[#9EB0D1]'
                }`}
              >
                <ChevronDown className="w-4 h-4" />
              </span>
            </button>
            {isOpen && (
              <div className="px-5 pb-5 pt-1 text-sm sm:text-[15px] text-[#64708A] dark:text-[#9EB0D1] leading-relaxed border-t border-[#DFE5F2]/60 dark:border-[#243055]/80">
                {item.answer}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
