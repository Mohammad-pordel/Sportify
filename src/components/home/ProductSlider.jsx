import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

import { NavLink, useNavigate } from 'react-router-dom';

const ProductSlider = ({
  title,
  subtitle,
  products,
  showDiscountBadge = false,
}) => {
  const navigate = useNavigate();

  const selectproduct = (id) => {
    navigate(`/product/${id}`);
  };

  const formatPrice = (price) => {
    return price
      .toString()
      .replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  };

  return (
    <section
      dir="rtl"
      className="product-showcase relative mx-auto w-full max-w-[1480px] overflow-hidden px-3 sm:px-4 md:px-6 lg:px-8 py-6 sm:py-8 md:py-10 lg:py-14"
    >
      {/* Subtle ambient light - hidden on mobile for performance */}
      <div className="pointer-events-none absolute -right-32 -top-32 h-72 w-72 rounded-full bg-gray-200/20 blur-[100px] hidden sm:block" />
      <div className="pointer-events-none absolute -left-32 bottom-0 h-72 w-72 rounded-full bg-gray-200/30 blur-[100px] hidden sm:block" />

      {/* ================= HEADER ================= */}
      <div className="relative z-10 mb-6 sm:mb-8 md:mb-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4 sm:gap-6">
        <div className="w-full sm:w-auto">
          {subtitle && (
            <div className="mb-2 sm:mb-3 flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-amber-500 flex-shrink-0" />
              <span className="text-[9px] sm:text-[10px] md:text-xs font-bold uppercase tracking-[0.2em] sm:tracking-[0.22em] text-gray-400">
                {subtitle}
              </span>
            </div>
          )}

          {title && (
            <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-[38px] font-black tracking-[-0.02em] sm:tracking-[-0.03em] text-gray-950 leading-tight">
              {title}
            </h2>
          )}

          <div className="mt-3 sm:mt-4 flex items-center gap-2">
            <span className="h-[2px] w-6 sm:w-8 bg-amber-400" />
            <span className="h-[2px] w-1.5 sm:w-2 bg-gray-200" />
          </div>
        </div>

        <NavLink
          to="/products"
          className="group hidden sm:flex items-center justify-center gap-2 rounded-full border border-gray-200 bg-white px-4 md:px-5 py-2 md:py-2.5 text-xs md:text-sm font-bold text-gray-700 shadow-[0_4px_20px_rgba(0,0,0,0.04)] transition-all duration-300 hover:border-gray-900 hover:bg-gray-950 hover:text-white flex-shrink-0 min-h-[44px]"
        >
          <span>مشاهده همه</span>
          <svg
            className="h-3.5 w-3.5 md:h-4 md:w-4 rotate-180 transition-transform duration-300 group-hover:-translate-x-1"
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
        </NavLink>
      </div>

      {/* ================= SLIDER ================= */}
      <div className="relative z-10">
        <Swiper
          modules={[Navigation, Pagination, Autoplay]}
          slidesPerView={1.1}
          spaceBetween={10}
          navigation={{
            nextEl: '.swiper-button-next-custom',
            prevEl: '.swiper-button-prev-custom',
          }}
          pagination={{
            clickable: true,
          }}
          autoplay={{
            delay: 4000,
            disableOnInteraction: true,
            pauseOnMouseEnter: true,
            stopOnLastSlide: false,
          }}
          speed={700}
          breakpoints={{
            380: {
              slidesPerView: 1.2,
              spaceBetween: 12,
            },
            480: {
              slidesPerView: 1.4,
              spaceBetween: 14,
            },
            640: {
              slidesPerView: 2,
              spaceBetween: 16,
            },
            768: {
              slidesPerView: 2.5,
              spaceBetween: 18,
            },
            1024: {
              slidesPerView: 3,
              spaceBetween: 20,
            },
            1280: {
              slidesPerView: 4,
              spaceBetween: 24,
            },
          }}
          className="premium-product-slider pb-8 sm:pb-10 md:pb-12 lg:pb-14"
        >
          {products.map((product) => (
            <SwiperSlide key={product.id} className="!h-auto">
              <article 
                className="product-item group relative flex h-full flex-col overflow-hidden rounded-xl sm:rounded-2xl md:rounded-[26px] border border-gray-200/60 bg-white transition-all duration-300 md:duration-500 hover:md:-translate-y-1.5 hover:md:border-gray-300 hover:md:shadow-[0_25px_70px_rgba(15,23,42,0.11)]"
                onClick={() => selectproduct(product.id)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    selectproduct(product.id);
                  }
                }}
              >
                
                {/* ================= IMAGE ================= */}
                <div className="product-visual relative aspect-[0.92] overflow-hidden bg-[#f3f3f1]">
                  <img
                    src={product.image}
                    alt={product.name}
                    loading="lazy"
                    className="product-visual-image h-full w-full object-cover transition-transform duration-[700ms] md:duration-[900ms] ease-[cubic-bezier(.2,.7,.2,1)] group-hover:md:scale-[1.055]"
                  />

                  {/* Cinematic overlay - lighter on mobile */}
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/15 md:from-black/25 via-transparent to-transparent opacity-60 md:opacity-70" />

                  {/* Mobile Overlay - Dark gray at bottom with content */}
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-[#1a1a1a] via-[#1a1a1a]/80 to-transparent p-4 md:hidden">
                    <div className="flex flex-col gap-1">
                      <h3 className="text-sm font-bold text-white line-clamp-1">
                        {product.name}
                      </h3>
                      <div className="flex items-end justify-between">
                        <div className="flex items-baseline gap-1">
                          <span className="text-base font-bold text-white">
                            {formatPrice(product.price)}
                          </span>
                          <span className="text-[9px] font-medium text-gray-300">
                            تومان
                          </span>
                        </div>
                        {product.oldPrice && (
                          <span className="text-xs text-gray-400 line-through">
                            {formatPrice(product.oldPrice)}
                          </span>
                        )}
                      </div>
                      {product.oldPrice && (
                        <span className="text-[10px] font-bold text-amber-400">
                          تخفیف ویژه
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Top badges and actions - Keep for all devices */}
                  <div className="absolute inset-x-2 sm:inset-x-3 md:inset-x-4 top-2 sm:top-3 md:top-4 flex items-center justify-between gap-2">
                    {showDiscountBadge && product.oldPrice ? (
                      <span className="rounded-full border border-white/30 bg-black/65 px-2 py-1 sm:px-2.5 sm:py-1.5 md:px-3 md:py-1.5 text-[8px] sm:text-[9px] md:text-[10px] font-bold text-white shadow-lg backdrop-blur-xl">
                        پیشنهاد ویژه
                      </span>
                    ) : (
                      <span />
                    )}

                    <button
                      type="button"
                      aria-label="مشاهده جزئیات"
                      onClick={(e) => {
                        e.stopPropagation();
                        selectproduct(product.id);
                      }}
                      className="product-icon-button flex h-9 w-9 sm:h-10 sm:w-10 md:h-10 md:w-10 items-center justify-center rounded-full border border-white/40 bg-white/80 md:bg-white/75 text-gray-900 shadow-lg backdrop-blur-xl transition-all duration-300 md:duration-500 hover:bg-white active:scale-95 touch-manipulation"
                    >
                      <svg
                        className="h-3.5 w-3.5 sm:h-4 sm:w-4"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={1.8}
                          d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                        />
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={1.8}
                          d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                        />
                      </svg>
                    </button>
                  </div>

                  {/* Quick action button - Only on desktop */}
                  <div className="absolute inset-x-2 sm:inset-x-3 md:inset-x-4 bottom-2 sm:bottom-3 md:bottom-4 hidden md:block">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        selectproduct(product.id);
                      }}
                      className="product-quick-button flex w-full items-center justify-between rounded-xl sm:rounded-2xl border border-white/20 bg-white/95 sm:bg-white/90 px-3 py-2.5 sm:px-3.5 sm:py-3 md:px-4 md:py-3 text-[10px] sm:text-xs md:text-xs font-bold text-gray-900 shadow-2xl backdrop-blur-xl transition-all duration-300 md:duration-500 hover:bg-white active:scale-[0.98] touch-manipulation min-h-[40px] sm:min-h-[44px]"
                    >
                      <span className="text-[10px] sm:text-xs">مشاهده محصول</span>
                      <span className="flex h-6 w-6 sm:h-7 sm:w-7 items-center justify-center rounded-full bg-gray-950 text-white flex-shrink-0">
                        <svg
                          className="h-3 w-3 sm:h-3.5 sm:w-3.5 rotate-180"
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
                    </button>
                  </div>
                </div>

                {/* ================= CONTENT ================= */}
                <div className="flex-1 flex-col px-3 sm:px-4 md:px-5 pb-3 sm:pb-4 md:pb-5 pt-3 sm:pt-4 md:pt-5 hidden md:flex">
                  
                  <div className="mb-2 sm:mb-3 flex items-start justify-between gap-2 sm:gap-3">
                    <h3 className="line-clamp-2 min-h-[36px] sm:min-h-[44px] md:min-h-[48px] flex-1 text-xs sm:text-sm md:text-[15px] font-extrabold leading-5 sm:leading-6 tracking-tight text-gray-900">
                      {product.name}
                    </h3>
                  </div>

                  {/* Divider */}
                  <div className="mb-2 sm:mb-3 md:mb-4 h-px w-full bg-gray-100" />

                  {/* Price */}
                  <div className="flex items-end justify-between gap-2">
                    <div className="flex-1 min-w-0">
                      {product.oldPrice && (
                        <div className="mb-0.5 sm:mb-1 text-[10px] sm:text-[11px] font-medium text-gray-400 line-through">
                          {formatPrice(product.oldPrice)}
                        </div>
                      )}

                      <div className="flex items-baseline gap-1 flex-wrap">
                        <span className="text-base sm:text-lg md:text-xl font-black tracking-tight text-gray-950">
                          {formatPrice(product.price)}
                        </span>
                        <span className="text-[9px] sm:text-[10px] font-medium text-gray-400">
                          تومان
                        </span>
                      </div>
                    </div>

                    {product.oldPrice && (
                      <span className="rounded-full bg-amber-50 px-2 py-0.5 sm:px-2.5 sm:py-1 text-[8px] sm:text-[9px] font-black text-amber-700 flex-shrink-0">
                        تخفیف
                      </span>
                    )}
                  </div>
                </div>
              </article>
            </SwiperSlide>
          ))}
        </Swiper>

        {/* Custom Navigation Buttons - Always visible on mobile */}
        <button
          className="swiper-button-next-custom absolute top-1/2 -translate-y-1/2 z-20 flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 md:w-11 md:h-11 rounded-full bg-white/95 border border-gray-200 shadow-lg backdrop-blur-xl transition-all duration-300 hover:bg-amber-400 hover:border-amber-400 active:scale-95 touch-manipulation"
          style={{ left: '4px', transform: 'translateY(-50%)' }}
          aria-label="Previous slide"
        >
          <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 19l-7-7 7-7" />
          </svg>
        </button>

        <button
          className="swiper-button-prev-custom absolute top-1/2 -translate-y-1/2 z-20 flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 md:w-11 md:h-11 rounded-full bg-white/95 border border-gray-200 shadow-lg backdrop-blur-xl transition-all duration-300 hover:bg-amber-400 hover:border-amber-400 active:scale-95 touch-manipulation"
          style={{ right: '4px', transform: 'translateY(-50%)' }}
          aria-label="Next slide"
        >
          <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </div>

      {/* Mobile all products - Improved touch target with reduced margin */}
      <NavLink
        to="/products"
        className="group relative z-10 mt-2 sm:mt-6 flex w-full items-center justify-center gap-2 rounded-xl sm:rounded-2xl border border-gray-200 bg-white py-3.5 sm:py-4 text-sm font-bold text-gray-700 shadow-sm transition-all duration-300 hover:bg-gray-950 hover:text-white active:scale-[0.98] touch-manipulation min-h-[48px] sm:hidden"
      >
        <span>مشاهده همه محصولات</span>
        <svg
          className="h-4 w-4 rotate-180 transition-transform group-hover:-translate-x-1"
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
      </NavLink>

      {/* ================= CUSTOM SWIPER CSS ================= */}
      <style>{`
        .premium-product-slider {
          overflow: visible !important;
        }

        /* Custom Navigation */
        .swiper-button-prev-custom,
        .swiper-button-next-custom {
          opacity: 0.85;
        }

        .swiper-button-prev-custom:hover,
        .swiper-button-next-custom:hover {
          opacity: 1;
        }

        .swiper-button-prev-custom:active,
        .swiper-button-next-custom:active {
          transform: translateY(-50%) scale(0.95);
        }

        @media (min-width: 640px) {
          .swiper-button-prev-custom {
            left: -8px !important;
          }
          .swiper-button-next-custom {
            right: -8px !important;
          }
        }

        @media (min-width: 1024px) {
          .swiper-button-prev-custom {
            left: -12px !important;
            width: 46px;
            height: 46px;
          }
          .swiper-button-next-custom {
            right: -12px !important;
            width: 46px;
            height: 46px;
          }
        }

        /* ===== PAGINATION - OPTIMIZED ===== */
        .premium-product-slider .swiper-pagination {
          position: relative !important;
          bottom: 0 !important;
          display: flex !important;
          align-items: center !important;
          justify-content: center !important;
          gap: 6px !important;
          padding: 6px 0 2px 0 !important;
          margin-top: 4px !important;
          width: 100% !important;
          min-height: 24px !important;
          flex-wrap: wrap !important;
        }

        .premium-product-slider .swiper-pagination-bullet {
          width: 7px !important;
          height: 7px !important;
          margin: 0 1px !important;
          border-radius: 50% !important;
          background: #d1d5db !important;
          opacity: 1 !important;
          transition: all 0.4s cubic-bezier(.2,.7,.2,1) !important;
          display: inline-block !important;
          flex-shrink: 0 !important;
        }

        .premium-product-slider .swiper-pagination-bullet-active {
          width: 20px !important;
          border-radius: 999px !important;
          background: #111827 !important;
        }

        /* Mobile specific - compact pagination */
        @media (max-width: 639px) {
          .premium-product-slider .swiper-pagination {
            gap: 4px !important;
            padding: 4px 0 0 0 !important;
            margin-top: 2px !important;
            min-height: 20px !important;
          }
          
          .premium-product-slider .swiper-pagination-bullet {
            width: 8px !important;
            height: 8px !important;
            margin: 0 1px !important;
          }
          
          .premium-product-slider .swiper-pagination-bullet-active {
            width: 22px !important;
          }
        }

        @media (min-width: 640px) {
          .premium-product-slider .swiper-pagination {
            gap: 8px !important;
            padding: 8px 0 2px 0 !important;
            margin-top: 6px !important;
          }
          
          .premium-product-slider .swiper-pagination-bullet-active {
            width: 24px !important;
          }
        }

        /* Image rendering */
        .product-visual-image {
          will-change: transform;
        }

        /* Card */
        .product-item {
          transform: translateZ(0);
          cursor: pointer;
        }

        /* Touch devices - always show actions */
        @media (hover: none) {
          .product-quick-button {
            opacity: 1;
            transform: none;
          }
          
          .product-icon-button {
            opacity: 1;
            transform: none;
          }
          
          .product-visual-image {
            transform: none !important;
          }
          
          .product-item:hover {
            transform: none !important;
          }
        }

        /* Desktop hover only */
        @media (hover: hover) {
          .product-quick-button {
            opacity: 0;
            transform: translateY(8px);
          }
          
          .product-icon-button {
            opacity: 0;
            transform: translateY(-4px);
          }
          
          .product-item:hover .product-quick-button {
            opacity: 1;
            transform: translateY(0);
          }
          
          .product-item:hover .product-icon-button {
            opacity: 1;
            transform: translateY(0);
          }
        }

        /* Performance */
        @media (prefers-reduced-motion: reduce) {
          .product-item,
          .product-visual-image,
          .product-quick-button,
          .product-icon-button,
          .swiper-button-prev-custom,
          .swiper-button-next-custom {
            transition: none !important;
          }
        }

        /* Accessibility */
        .product-item:focus-visible {
          outline: 2px solid #facc15;
          outline-offset: 2px;
        }
      `}</style>
    </section>
  );
};

export default ProductSlider;