'use client';

import React from 'react';
import { Heart, RotateCcw, Tag, type LucideIcon } from 'lucide-react';

export interface FilterCategoryOption {
  id: string;
  name: string;
  Icon?: LucideIcon;
}

interface FilterPanelProps {
  categories: FilterCategoryOption[];
  selectedCategory: string;
  onSelectCategory: (categoryId: string) => void;
  minPrice: number | '';
  maxPrice: number | '';
  priceBounds: { min: number; max: number };
  onPriceChange: (range: { min: number | ''; max: number | '' }) => void;
  onlyDiscounted: boolean;
  onToggleDiscounted: () => void;
  onlyFavorites: boolean;
  onToggleFavorites: () => void;
  onReset: () => void;
  hasActiveFilters: boolean;
  compact?: boolean;
}

const formatPrice = (value: number): string => {
  const num = Number(value) || 0;
  return num.toLocaleString('fa-IR');
};

const FilterPanel: React.FC<FilterPanelProps> = ({
  categories,
  selectedCategory,
  onSelectCategory,
  minPrice,
  maxPrice,
  priceBounds,
  onPriceChange,
  onlyDiscounted,
  onToggleDiscounted,
  onlyFavorites,
  onToggleFavorites,
  onReset,
  hasActiveFilters,
  compact = false,
}) => {
  const handleMinInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const raw = e.target.value.replace(/[^\d]/g, '');
    onPriceChange({
      min: raw === '' ? '' : Number(raw),
      max: maxPrice,
    });
  };

  const handleMaxInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const raw = e.target.value.replace(/[^\d]/g, '');
    onPriceChange({
      min: minPrice,
      max: raw === '' ? '' : Number(raw),
    });
  };

  return (
    <div className="space-y-5 text-right" dir="rtl">
      {!compact && (
        <div className="flex items-center justify-between border-b border-white/[0.08] pb-3.5">
          <h2 className="text-sm font-bold text-white">فیلتر محصولات</h2>
          {hasActiveFilters && (
            <button
              type="button"
              onClick={onReset}
              className="inline-flex items-center gap-1 text-xs font-medium text-[#FFC83D] transition-colors hover:text-[#fbd679]"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>بازنشانی</span>
            </button>
          )}
        </div>
      )}

      <div>
        <h3 className="mb-2.5 text-xs font-semibold text-slate-300">دسته‌بندی</h3>
        <div className="space-y-1">
          {categories.map((cat) => {
            const isSelected = selectedCategory === cat.id;
            const Icon = cat.Icon;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => onSelectCategory(cat.id)}
                className={`flex w-full items-center justify-between rounded-xl px-3 py-2 text-xs transition-colors duration-150 ${
                  isSelected
                    ? 'bg-[#FFC83D] font-semibold text-[#0B1220]'
                    : 'text-slate-300 hover:bg-white/[0.05] hover:text-white'
                }`}
              >
                <span className="flex items-center gap-2">
                  {Icon && (
                    <Icon
                      className={`h-3.5 w-3.5 ${isSelected ? 'text-[#0B1220]' : 'text-slate-400'}`}
                      strokeWidth={1.8}
                    />
                  )}
                  <span>{cat.name}</span>
                </span>
                {isSelected && <span className="h-1.5 w-1.5 rounded-full bg-[#0B1220]" />}
              </button>
            );
          })}
        </div>
      </div>

      <div className="border-t border-white/[0.08] pt-4">
        <div className="mb-2.5 flex items-center justify-between">
          <h3 className="text-xs font-semibold text-slate-300">محدوده قیمت (تومان)</h3>
          {priceBounds.max > 0 && (
            <span className="text-[11px] text-slate-400">
              تا {formatPrice(priceBounds.max)}
            </span>
          )}
        </div>

        <div className="grid grid-cols-2 gap-2">
          <div className="min-w-0">
            <label className="mb-1 block text-[11px] text-slate-400">از</label>
            <input
              type="text"
              inputMode="numeric"
              value={minPrice === '' ? '' : minPrice}
              onChange={handleMinInput}
              placeholder={priceBounds.min ? formatPrice(priceBounds.min) : '۰'}
              className="w-full min-w-0 rounded-xl border border-white/[0.1] bg-[#0B1220] px-2.5 py-2 text-xs text-white placeholder-slate-500 focus:border-[#FFC83D]/60 focus:outline-none"
            />
          </div>
          <div className="min-w-0">
            <label className="mb-1 block text-[11px] text-slate-400">تا</label>
            <input
              type="text"
              inputMode="numeric"
              value={maxPrice === '' ? '' : maxPrice}
              onChange={handleMaxInput}
              placeholder={priceBounds.max ? formatPrice(priceBounds.max) : 'نامحدود'}
              className="w-full min-w-0 rounded-xl border border-white/[0.1] bg-[#0B1220] px-2.5 py-2 text-xs text-white placeholder-slate-500 focus:border-[#FFC83D]/60 focus:outline-none"
            />
          </div>
        </div>
      </div>

      <div className="space-y-2.5 border-t border-white/[0.08] pt-4">
        <button
          type="button"
          onClick={onToggleDiscounted}
          aria-pressed={onlyDiscounted}
          className={`flex w-full items-center justify-between rounded-xl border px-3 py-2.5 text-xs transition-colors ${
            onlyDiscounted
              ? 'border-[#FFC83D]/60 bg-[#FFC83D]/10 text-[#FFC83D]'
              : 'border-white/[0.08] bg-[#0B1220]/60 text-slate-300 hover:border-white/20'
          }`}
        >
          <span className="flex items-center gap-2 font-medium">
            <Tag className="h-3.5 w-3.5" strokeWidth={1.8} />
            <span>فقط کالاهای تخفیف‌دار</span>
          </span>
          <span
            className={`relative inline-flex h-5 w-9 flex-shrink-0 items-center rounded-full transition-colors ${
              onlyDiscounted ? 'bg-[#FFC83D]' : 'bg-slate-600'
            }`}
          >
            <span
              className={`inline-block h-3.5 w-3.5 transform rounded-full bg-[#0B1220] transition-transform ${
                onlyDiscounted ? '-translate-x-4' : '-translate-x-1'
              }`}
            />
          </span>
        </button>

        <button
          type="button"
          onClick={onToggleFavorites}
          aria-pressed={onlyFavorites}
          className={`flex w-full items-center justify-between rounded-xl border px-3 py-2.5 text-xs transition-colors ${
            onlyFavorites
              ? 'border-[#FFC83D]/60 bg-[#FFC83D]/10 text-[#FFC83D]'
              : 'border-white/[0.08] bg-[#0B1220]/60 text-slate-300 hover:border-white/20'
          }`}
        >
          <span className="flex items-center gap-2 font-medium">
            <Heart className="h-3.5 w-3.5" strokeWidth={1.8} />
            <span>فقط پسندیده‌ها</span>
          </span>
          <span
            className={`relative inline-flex h-5 w-9 flex-shrink-0 items-center rounded-full transition-colors ${
              onlyFavorites ? 'bg-[#FFC83D]' : 'bg-slate-600'
            }`}
          >
            <span
              className={`inline-block h-3.5 w-3.5 transform rounded-full bg-[#0B1220] transition-transform ${
                onlyFavorites ? '-translate-x-4' : '-translate-x-1'
              }`}
            />
          </span>
        </button>
      </div>
    </div>
  );
};

export default FilterPanel;
