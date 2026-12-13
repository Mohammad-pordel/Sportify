'use client';

import React from 'react';
import { Check } from 'lucide-react';

interface ColorOptionConfig {
  bgClass: string;
  isLight?: boolean;
}

const COLOR_MAP: Record<string, ColorOptionConfig> = {
  مشکی: { bgClass: 'bg-neutral-900' },
  سفید: { bgClass: 'bg-white', isLight: true },
  قرمز: { bgClass: 'bg-red-600' },
  آبی: { bgClass: 'bg-blue-600' },
  سبز: { bgClass: 'bg-emerald-600' },
  زرد: { bgClass: 'bg-yellow-400', isLight: true },
  نارنجی: { bgClass: 'bg-orange-500' },
  بنفش: { bgClass: 'bg-purple-600' },
  صورتی: { bgClass: 'bg-pink-500' },
  طلایی: { bgClass: 'bg-gold-500', isLight: true },
  نقره‌ای: { bgClass: 'bg-slate-300', isLight: true },
  خاکستری: { bgClass: 'bg-slate-500' },
  سرمه‌ای: { bgClass: 'bg-indigo-900' },
  طوسی: { bgClass: 'bg-slate-400', isLight: true },
};

interface ColorSelectorProps {
  colors: string[];
  selectedColor: string;
  onSelectColor: (color: string) => void;
  unavailableColors?: string[];
}

const ColorSelector: React.FC<ColorSelectorProps> = ({
  colors,
  selectedColor,
  onSelectColor,
  unavailableColors = [],
}) => {
  if (colors.length === 0) return null;

  return (
    <div className="space-y-1.5 sm:space-y-2.5">
      <div className="flex items-center justify-between text-xs sm:text-sm">
        <span className="text-slate-400 sm:text-slate-300 font-DanaMedium">رنگ:</span>
        <span className="text-white font-DanaDemiBold">{selectedColor || colors[0]}</span>
      </div>

      <div
        role="radiogroup"
        aria-label="انتخاب رنگ محصول"
        className="flex flex-wrap gap-1.5 sm:gap-2.5"
      >
        {colors.map((color) => {
          const isSelected = selectedColor === color;
          const isUnavailable = unavailableColors.includes(color);
          const style = COLOR_MAP[color] || { bgClass: 'bg-slate-500' };

          return (
            <button
              key={color}
              type="button"
              role="radio"
              aria-checked={isSelected}
              aria-disabled={isUnavailable}
              disabled={isUnavailable}
              aria-label={`رنگ ${color}${isUnavailable ? ' (ناموجود)' : ''}`}
              onClick={() => !isUnavailable && onSelectColor(color)}
              className={`group relative inline-flex items-center gap-1.5 sm:gap-2 rounded-lg sm:rounded-full px-2.5 py-1.5 sm:px-3.5 sm:py-2 min-h-[34px] sm:min-h-[42px] text-xs sm:text-sm font-DanaMedium transition-all duration-200 touch-manipulation focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-400/70 ${
                isUnavailable
                  ? 'opacity-40 cursor-not-allowed bg-navy-800/40 text-slate-500 border border-white/5 line-through'
                  : isSelected
                    ? 'bg-navy-800 text-white border border-gold-400'
                    : 'bg-navy-900/60 sm:bg-navy-800/60 text-slate-300 border border-white/[0.06] hover:border-white/25 hover:text-white'
              }`}
            >
              <span
                className={`relative flex h-3.5 w-3.5 sm:h-4 sm:w-4 shrink-0 items-center justify-center rounded-full border border-white/20 transition-transform duration-200 ${
                  style.bgClass
                } ${isSelected ? 'scale-105' : 'group-hover:scale-105'}`}
              >
                {isSelected && (
                  <Check
                    className={`w-2 h-2 sm:w-2.5 sm:h-2.5 ${
                      style.isLight ? 'text-navy-950' : 'text-white'
                    }`}
                    strokeWidth={3}
                    aria-hidden="true"
                  />
                )}
              </span>
              <span>{color}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default ColorSelector;
