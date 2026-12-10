import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import type { FaqItem } from './SeoHead';

export function FaqAccordion({ faqs }: { faqs: FaqItem[] }) {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <div className="space-y-3">
      {faqs.map((faq, idx) => {
        const isOpen = openIdx === idx;
        return (
          <div
            key={faq.question}
            className="rounded-2xl border border-amber-200/80 dark:border-amber-900/45 bg-white dark:bg-[#2C1C12] overflow-hidden"
          >
            <button
              type="button"
              onClick={() => setOpenIdx(isOpen ? null : idx)}
              aria-expanded={isOpen}
              className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left font-bold text-sm sm:text-base text-[#422006] dark:text-amber-50 hover:bg-amber-50/60 dark:hover:bg-[#352317] transition cursor-pointer"
            >
              <span>{faq.question}</span>
              <ChevronDown
                className={`w-5 h-5 text-[#EA580C] shrink-0 transition-transform duration-200 ${
                  isOpen ? 'rotate-180' : ''
                }`}
              />
            </button>
            {isOpen && (
              <div className="px-5 pb-4 pt-1 text-sm text-[#6B4423] dark:text-amber-200/80 leading-relaxed border-t border-amber-100/80 dark:border-amber-900/35">
                {faq.answer}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
