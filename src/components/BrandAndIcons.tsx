import React from 'react';
import {
  Utensils,
  Users,
  Beaker,
  Scale,
  ArrowLeftRight,
  Thermometer,
  Clock,
  Coins,
  Receipt,
  ClipboardList,
  CalendarDays,
  ShoppingBasket,
  Sliders,
  Ruler,
  PieChart,
  Croissant,
  Apple,
  Timer,
} from 'lucide-react';

export function RajFoodBoxLogo({ size = 'md' }: { size?: 'sm' | 'md' | 'lg' }) {
  const boxCls =
    size === 'lg'
      ? 'w-11 h-11 rounded-2xl'
      : size === 'sm'
      ? 'w-8 h-8 rounded-xl'
      : 'w-9 h-9 rounded-xl';
  const textCls =
    size === 'lg' ? 'text-2xl' : size === 'sm' ? 'text-lg' : 'text-xl';

  return (
    <span className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 select-none">
      <span
        className={`${boxCls} bg-gradient-to-br from-[#EA580C] to-[#D97706] flex items-center justify-center shadow-xs shrink-0`}
        aria-hidden="true"
      >
        {/* Custom Chef Hat + Fork/Spoon Bowl Emblem */}
        <svg viewBox="0 0 32 32" className="w-6 h-6 text-white" fill="none">
          <path
            d="M9.5 16.5C7.3 16.5 5.5 14.8 5.5 12.6C5.5 10.6 7.0 9.0 9.0 8.8C9.8 6.6 12.6 5.2 16 5.2C19.4 5.2 22.2 6.6 23.0 8.8C25.0 9.0 26.5 10.6 26.5 12.6C26.5 14.8 24.7 16.5 22.5 16.5H9.5Z"
            fill="currentColor"
          />
          <rect x="9.5" y="18" width="13" height="2.4" rx="1.2" fill="#FFFBEB" />
          <path
            d="M11 22.2H21C20.5 25.2 18.4 26.8 16 26.8C13.6 26.8 11.5 25.2 11 22.2Z"
            fill="#FDE68A"
          />
        </svg>
      </span>
      <span className={`${textCls} font-extrabold tracking-tight leading-none`}>
        <span className="text-[#422006] dark:text-amber-50">Raj</span>
        <span className="text-[#EA580C]">FoodBox</span>
      </span>
    </span>
  );
}

const ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  Utensils,
  Users,
  Beaker,
  Scale,
  ArrowLeftRight,
  Thermometer,
  Clock,
  Coins,
  Receipt,
  ClipboardList,
  CalendarDays,
  ShoppingBasket,
  Sliders,
  Ruler,
  PieChart,
  Croissant,
  Apple,
  Timer,
};

export function ToolIcon({ name, className = 'w-6 h-6' }: { name: string; className?: string }) {
  const Icon = ICON_MAP[name] ?? Utensils;
  return <Icon className={className} />;
}
