'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowLeft, ArrowUpLeft, Layers, Sparkles } from 'lucide-react';
import type { CategoryItem } from '@/types';

interface CategorySectionProps {
  categories: CategoryItem[];
}

/**
 * Returns responsive grid span & aspect-ratio classes so the grid stays
 * visually balanced with zero orphan cards across mobile, tablet, and desktop.
 */
const getCardLayoutClasses = (index: number, total: number): string => {
  if (total === 5) {
    // Mobile (<640px): 1 featured wide card + 2x2 grid
    // Tablet/Laptop (640px-1279px): 2 wide cards (row 1) + 3 cards (row 2)
    // Desktop (1280px+): 5 equal cards in a single row
    if (index === 0) {
      return 'col-span-2 aspect-[16/9] sm:col-span-3 sm:aspect-[16/10] xl:col-span-1 xl:aspect-[3/4]';
    }
    if (index === 1) {
      return 'col-span-1 aspect-[4/5] sm:col-span-3 sm:aspect-[16/10] xl:col-span-1 xl:aspect-[3/4]';
    }
    return 'col-span-1 aspect-[4/5] sm:col-span-2 sm:aspect-[4/5] xl:col-span-1 xl:aspect-[3/4]';
  }

  // Fallback for any other category count
  const isOddTotal = total % 2 === 1;
  if (isOddTotal && index === 0) {
    return 'col-span-2 aspect-[16/9] sm:col-span-2 lg:col-span-1 lg:aspect-[3/4]';
  }
  return 'col-span-1 aspect-[4/5] xl:aspect-[3/4]';
};

const CategorySection: React.FC<CategorySectionProps> = ({ categories }) => {
  const hasCategories = Boolean(categories && categories.length > 0);

  return (
    <section
      dir="rtl"
      aria-labelledby="category-section-heading"
      className="relative mx-auto w-full max-w-[1440px] overflow-hidden px-4 py-10 sm:px-6 sm:py-14 lg:px-8 lg:py-20"
    >
      {/* Subtle ambient background accents */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 top-8 hidden h-72 w-72 rounded-full bg-amber-200/30 blur-[110px] sm:block"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 bottom-4 hidden h-72 w-72 rounded-full bg-navy-200/25 blur-[110px] sm:block"
      />

      {/* Section Header */}
      <div className="relative z-10 mb-6 flex flex-col gap-4 sm:mb-10 md:flex-row md:items-end md:justify-between">
        <div className="max-w-xl">
          <div className="mb-2.5 inline-flex items-center gap-2 rounded-full border border-amber-200/80 bg-amber-50/90 px-3 py-1 text-[11px] font-bold text-amber-800 shadow-sm sm:text-xs">
            <Sparkles className="h-3.5 w-3.5 text-amber-500" />
            <span>دسته‌بندی محصولات</span>
          </div>

          <h2
            id="category-section-heading"
            className="text-2xl font-black tracking-tight text-slate-900 sm:text-3xl lg:text-[38px] lg:leading-tight"
          >
            چه چیزی نیاز دارید؟
          </h2>

          <p className="mt-2 text-xs leading-6 text-slate-500 sm:mt-2.5 sm:text-sm lg:text-base">
            تجهیزات و پوشاک ورزشی مورد نظر خود را سریع‌تر از میان دسته‌بندی‌های تخصصی پیدا کنید.
          </p>
        </div>

        <Link
          href="/products"
          className="group inline-flex w-fit items-center gap-2.5 self-start rounded-2xl border border-slate-200/90 bg-white px-4 py-2.5 text-xs font-bold text-slate-800 shadow-sm transition-all duration-300 hover:border-amber-300 hover:bg-amber-50/60 hover:text-slate-950 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 focus-visible:ring-offset-2 sm:px-5 sm:py-3 sm:text-sm md:self-auto"
        >
          <span>مشاهده همه محصولات</span>
          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-slate-100 text-slate-700 transition-all duration-300 group-hover:-translate-x-0.5 group-hover:bg-amber-400 group-hover:text-slate-950">
            <ArrowLeft className="h-3.5 w-3.5" />
          </span>
        </Link>
      </div>

      {/* Category Bento / Responsive Grid */}
      {hasCategories ? (
        <div
          className={`relative z-10 grid grid-cols-2 gap-3 sm:gap-4 lg:gap-5 ${
            categories.length === 5
              ? 'sm:grid-cols-6 xl:grid-cols-5'
              : 'sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5'
          }`}
        >
          {categories.map((category, index) => {
            const isFeaturedMobile = categories.length === 5 && index === 0;
            const layoutClasses = getCardLayoutClasses(index, categories.length);

            return (
              <Link
                key={category.id}
                href={`/products?category=${encodeURIComponent(category.name)}`}
                className={`category-card group relative block overflow-hidden rounded-2xl bg-slate-900 shadow-[0_8px_24px_rgba(15,23,42,0.08)] ring-1 ring-slate-200/80 transition-all duration-500 hover:-translate-y-1.5 hover:shadow-[0_22px_48px_rgba(15,23,42,0.18)] hover:ring-amber-400/70 active:scale-[0.985] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 focus-visible:ring-offset-2 sm:rounded-3xl ${layoutClasses}`}
              >
                {/* Product/Category Image */}
                <img
                  src={category.image}
                  alt={category.name}
                  loading="lazy"
                  className="category-image h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  onError={(e) => {
                    e.currentTarget.src = `https://placehold.co/600x800/0f172a/e2e8f0?text=${encodeURIComponent(
                      category.name
                    )}`;
                  }}
                />

                {/* Editorial Contrast Overlays */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/95 via-slate-950/35 to-slate-950/15 transition-opacity duration-500 group-hover:opacity-95"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-navy-950/85 via-navy-950/20 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                />

                {/* Top Bar: Count Pill + Direction Icon */}
                <div className="absolute inset-x-0 top-0 z-10 flex items-center justify-between p-3 sm:p-4">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-slate-950/45 px-2.5 py-1 text-[10px] font-semibold text-white/95 backdrop-blur-md sm:px-3 sm:py-1 sm:text-xs">
                    <span className="h-1.5 w-1.5 rounded-full bg-amber-400" />
                    <span>{category.count}</span>
                  </span>

                  <span className="flex h-8 w-8 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white backdrop-blur-md transition-all duration-300 group-hover:border-amber-300/60 group-hover:bg-amber-400 group-hover:text-slate-950 sm:h-9 sm:w-9">
                    <ArrowUpLeft className="h-4 w-4 transition-transform duration-300 group-hover:-translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </div>

                {/* Bottom Content */}
                <div className="absolute inset-x-0 bottom-0 z-10 p-3.5 sm:p-5">
                  <div className="flex items-end justify-between gap-2">
                    <div className="min-w-0">
                      <div className="mb-1.5 flex items-center gap-1.5">
                        <span className="h-[2px] w-5 rounded-full bg-amber-400 transition-all duration-500 group-hover:w-10" />
                        {isFeaturedMobile && (
                          <span className="text-[10px] font-bold text-amber-300 sm:hidden">
                            پرطرفدار
                          </span>
                        )}
                      </div>

                      <h3
                        className={`truncate font-black tracking-tight text-white drop-shadow-sm ${
                          isFeaturedMobile
                            ? 'text-lg sm:text-xl xl:text-[22px]'
                            : 'text-base sm:text-xl xl:text-[22px]'
                        }`}
                      >
                        {category.name}
                      </h3>

                      <p className="mt-1 flex items-center gap-1.5 text-[11px] font-medium text-slate-200/85 transition-colors duration-300 group-hover:text-amber-300 sm:text-xs">
                        <span>مشاهده محصولات</span>
                        <ArrowLeft className="h-3 w-3 transition-transform duration-300 group-hover:-translate-x-1" />
                      </p>
                    </div>
                  </div>
                </div>

                {/* Inner hairline border */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 rounded-[inherit] ring-1 ring-inset ring-white/15 transition-all duration-500 group-hover:ring-white/30"
                />
              </Link>
            );
          })}
        </div>
      ) : (
        <div className="relative z-10 flex min-h-[220px] flex-col items-center justify-center gap-2 rounded-3xl border border-dashed border-slate-200 bg-white/80 p-6 text-center">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-slate-100 text-slate-400">
            <Layers className="h-5 w-5" />
          </div>
          <p className="text-sm font-semibold text-slate-500">
            دسته‌بندی‌ای برای نمایش وجود ندارد
          </p>
        </div>
      )}

      <style jsx>{`
        .category-card {
          transform: translateZ(0);
          backface-visibility: hidden;
          -webkit-backface-visibility: hidden;
        }
        .category-image {
          will-change: transform;
        }
        @media (hover: none) {
          .category-card:hover {
            transform: none;
          }
          .category-image {
            transform: none !important;
          }
        }
        @media (prefers-reduced-motion: reduce) {
          .category-card,
          .category-card *,
          .category-image {
            transition: none !important;
          }
        }
      `}</style>
    </section>
  );
};

export default CategorySection;
