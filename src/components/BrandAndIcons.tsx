import React from 'react';
import {
  Percent,
  Divide,
  Sigma,
  Variable,
  Equal,
  Superscript,
  Braces,
  Binary,
  Hash,
  GitBranch,
  BarChart3,
  Scale,
  TrendingUp,
  Landmark,
  Square,
  Box,
  Compass,
  BookOpen,
  Layers,
  GraduationCap,
  Triangle,
  Sparkles,
  ScrollText,
  BookMarked,
  FileText,
} from 'lucide-react';
import { SITE_CONFIG } from '../data/siteConfig';

const ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  Percent,
  Divide,
  Sigma,
  Variable,
  Equal,
  Superscript,
  Braces,
  Binary,
  Hash,
  GitBranch,
  BarChart3,
  Scale,
  TrendingUp,
  Landmark,
  Square,
  Box,
  Compass,
  BookOpen,
  Layers,
  GraduationCap,
  Triangle,
  Sparkles,
  ScrollText,
  BookMarked,
  FileText,
};

export function MathIcon({
  name,
  className = 'w-5 h-5',
}: {
  name: string;
  className?: string;
}) {
  const IconComp = ICON_MAP[name] || BookOpen;
  return <IconComp className={className} aria-hidden="true" />;
}

/**
 * Unique RajMathBox.info emblem + wordmark matching the RajToolBox header & footer geometry.
 */
export function BrandLogo({ size = 'md' }: { size?: 'sm' | 'md' | 'lg' }) {
  const boxSize =
    size === 'sm' ? 'w-8 h-8 rounded-lg' : size === 'lg' ? 'w-11 h-11 rounded-2xl' : 'w-9 h-9 rounded-xl';
  const textSize =
    size === 'sm' ? 'text-base' : size === 'lg' ? 'text-2xl' : 'text-lg sm:text-xl';

  return (
    <span className="inline-flex items-center gap-2.5 select-none">
      <span
        className={`${boxSize} relative flex items-center justify-center bg-gradient-to-br from-[#312E81] via-[#2563EB] to-[#7C3AED] text-white shadow-sm ring-1 ring-[#312E81]/15 shrink-0`}
        aria-hidden="true"
      >
        <svg
          viewBox="0 0 32 32"
          fill="none"
          className="w-[70%] h-[70%]"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Open knowledge guide frame */}
          <rect
            x="4"
            y="5"
            width="24"
            height="22"
            rx="4.5"
            stroke="white"
            strokeWidth="2"
            strokeOpacity="0.92"
          />
          {/* Bold Mathematical Sigma symbol */}
          <path
            d="M21 10.5H11.5L16.8 16L11.5 21.5H21"
            stroke="#FFFFFF"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Knowledge Gold accent dot */}
          <circle cx="22.5" cy="10.5" r="2.2" fill="#EAB308" />
        </svg>
      </span>
      <span className={`${textSize} font-extrabold tracking-tight leading-none`}>
        <span className="text-[#18213B] dark:text-[#F1F5FF]">{SITE_CONFIG.brandPrefix}</span>
        <span className="text-[#2563EB] dark:text-[#60A5FA]">{SITE_CONFIG.brandAccent}</span>
        <span className="text-[#312E81] dark:text-[#EAB308] font-bold">{SITE_CONFIG.brandSuffix}</span>
      </span>
    </span>
  );
}
