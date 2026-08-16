// src/components/home/CategorySection.js

import React from 'react';
import { useNavigate } from 'react-router-dom';

const CategorySection = ({ categories }) => {
  const navigate = useNavigate();

  const handleCategoryClick = (categoryName) => {
    navigate(`/products?category=${encodeURIComponent(categoryName)}`);
  };

  return (
    <section
      dir="rtl"
      className="relative mx-auto w-full max-w-[1480px] overflow-hidden px-4 py-10 sm:px-6 sm:py-14 lg:px-8 lg:py-16"
    >
      {/* Ambient background light */}
      <div className="pointer-events-none absolute -right-40 top-20 h-80 w-80 rounded-full bg-amber-100/30 blur-[120px]" />
      <div className="pointer-events-none absolute -left-40 bottom-10 h-80 w-80 rounded-full bg-gray-100/50 blur-[120px]" />

      {/* ================= HEADER ================= */}
      <div className="relative z-10 mb-9 flex flex-col gap-5 sm:mb-11 md:flex-row md:items-end md:justify-between">
        <div>
          <div className="mb-3 flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-amber-500" />
            <span className="text-[10px] font-bold tracking-[0.22em] text-gray-400 sm:text-xs">
              دسته‌بندی محصولات
            </span>
          </div>

          <h2 className="text-2xl font-black tracking-[-0.04em] text-gray-950 sm:text-3xl md:text-4xl lg:text-[42px]">
            چه چیزی نیاز دارید؟
          </h2>

          <div className="mt-4 flex items-center gap-2">
            <span className="h-[2px] w-10 bg-amber-400" />
            <span className="h-[2px] w-2 bg-gray-200" />
          </div>
        </div>

        <p className="md:hidden max-w-lg text-sm leading-7 text-gray-500 sm:text-base">
          محصولات موردنظر خود را از میان دسته‌بندی‌های مختلف پیدا کنید.
        </p>
      </div>

      {/* ================= CATEGORY GRID ================= */}
      <div className="relative z-10 grid grid-cols-2 gap-3 sm:grid-cols-2 sm:gap-5 lg:grid-cols-5 lg:gap-5">
        {categories?.map((category, index) => (
          <article
            key={category.id}
            onClick={() => handleCategoryClick(category.name)}
            className="category-card group relative cursor-pointer overflow-hidden rounded-[22px] border border-gray-200/70 bg-white shadow-[0_8px_30px_rgba(15,23,42,0.06)] transition-all duration-500 hover:-translate-y-2 hover:border-gray-300 hover:shadow-[0_28px_65px_rgba(15,23,42,0.14)] sm:rounded-[26px]"
          >
            {/* ================= IMAGE ================= */}
            <div className="relative aspect-[0.76] overflow-hidden bg-gray-100 sm:aspect-[0.80] lg:aspect-[0.72]">
              <img
                src={category.image}
                alt={category.name}
                loading="lazy"
                className="category-image h-full w-full object-cover transition-transform duration-[1000ms] ease-[cubic-bezier(.2,.7,.2,1)] group-hover:scale-[1.07]"
                onError={(e) => {
                  e.currentTarget.src = `https://placehold.co/600x800/f3f3f1/555?text=${encodeURIComponent(
                    category.name
                  )}`;
                }}
              />

              {/* =========================================
                  CINEMATIC BOTTOM LIGHT - GRAY VERSION
                 ========================================= */}

              {/* Deep bottom shadow - darker gray */}
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[58%] bg-gradient-to-t from-gray-950/90 via-gray-800/55 to-transparent" />

              {/* Secondary soft glow - medium gray */}
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[72%] bg-gradient-to-t from-gray-900/70 via-gray-700/15 to-transparent opacity-80 transition-opacity duration-500 group-hover:opacity-95" />

              {/* Warm light at very bottom - changed to cool gray glow */}
              <div className="pointer-events-none absolute bottom-[-25%] left-1/2 h-[45%] w-[120%] -translate-x-1/2 rounded-[50%] bg-gray-400/20 blur-[55px] transition-all duration-700 group-hover:bg-gray-300/30 group-hover:blur-[45px]" />

              {/* Subtle white glow from center - kept as is */}
              <div className="pointer-events-none absolute bottom-[18%] left-1/2 h-24 w-24 -translate-x-1/2 rounded-full bg-white/5 blur-3xl opacity-0 transition-opacity duration-700 group-hover:opacity-100" />

              {/* Top dark vignette - lighter for gray scheme */}
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/5 via-transparent to-transparent" />

              {/* =========================================
                  TOP CONTROLS
                 ========================================= */}



              <div className="absolute right-3 top-3 z-10 sm:right-4 sm:top-4">
                <div className="flex h-9 w-9 translate-y-[-5px] items-center justify-center rounded-full border border-white/20 bg-white/10 text-white opacity-0 shadow-xl backdrop-blur-xl transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                  <svg
                    className="h-4 w-4 rotate-180"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1.8}
                      d="M9 5l7 7-7 7"
                    />
                  </svg>
                </div>
              </div>

              {/* =========================================
                  CONTENT
                 ========================================= */}

              <div className="absolute inset-x-0 bottom-0 z-10 p-4 sm:p-5">
                <div className="translate-y-1 transition-transform duration-500 group-hover:translate-y-0">
                  {/* Category name */}
                  <h3 className="text-[18px] font-black tracking-tight text-white drop-shadow-[0_3px_10px_rgba(0,0,0,0.4)] sm:text-xl lg:text-[22px]">
                    {category.name}
                  </h3>

                  {/* Count */}
                  <p className="mt-1 text-[10px] font-medium text-white/65 sm:text-xs">
                    {category.count}
                  </p>

                  {/* Divider */}
                  <div className="my-3 h-px w-full bg-white/15" />

                  {/* Action */}
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-bold text-white/80 sm:text-xs">
                      مشاهده محصولات
                    </span>

                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-gray-950 shadow-lg transition-all duration-300 group-hover:bg-amber-400 group-hover:scale-110">
                      <svg
                        className="h-3.5 w-3.5 rotate-180"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M9 5l7 7-7 7"
                        />
                      </svg>
                    </span>
                  </div>
                </div>
              </div>

              {/* Outer highlight */}
              <div className="pointer-events-none absolute inset-0 rounded-[inherit] border border-white/0 transition-all duration-500 group-hover:border-white/15" />
            </div>
          </article>
        ))}
      </div>

      {/* Empty state */}
      {(!categories || categories.length === 0) && (
        <div className="relative z-10 flex min-h-[200px] items-center justify-center rounded-[26px] border border-dashed border-gray-200 bg-gray-50">
          <p className="text-sm font-medium text-gray-400">
            دسته‌بندی‌ای برای نمایش وجود ندارد
          </p>
        </div>
      )}

      <style>{`
        .category-card {
          transform: translateZ(0);
          backface-visibility: hidden;
          -webkit-backface-visibility: hidden;
        }

        .category-image {
          will-change: transform;
        }

        /* Premium inner border */
        .category-card::after {
          content: "";
          position: absolute;
          inset: 0;
          pointer-events: none;
          border-radius: inherit;
          box-shadow:
            inset 0 0 0 1px rgba(255, 255, 255, 0.06);
          transition:
            box-shadow 0.5s ease;
        }

        .category-card:hover::after {
          box-shadow:
            inset 0 0 0 1px rgba(255, 255, 255, 0.16);
        }

        /* Mobile */
        @media (max-width: 639px) {
          .category-card {
            border-radius: 20px;
          }

          .category-card h3 {
            font-size: 16px;
          }

          .category-image {
            aspect-ratio: 0.76;
          }
        }

        /* Touch devices */
        @media (hover: none) {
          .category-card:hover {
            transform: none;
          }

          .category-image {
            transform: none !important;
          }
        }

        /* Reduced motion */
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