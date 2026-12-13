'use client';

import React, { useEffect, useId, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import type { SliderProduct } from '@/types';

const FAVORITES_STORAGE_KEY = 'valiasr_favorites';

const readFavorites = (): number[] => {
  if (typeof window === 'undefined') return [];
  try {
    const raw = localStorage.getItem(FAVORITES_STORAGE_KEY);
    return raw ? (JSON.parse(raw) as number[]) : [];
  } catch {
    return [];
  }
};

type SliderVariant = 'new' | 'discount' | 'popular';

interface PromoTheme {
  variant: SliderVariant;
  accentText: string;
  accentBar: string;
  dotColor: string;
  bulletActive: string;
  sectionGlow: string;
  cardBg: string;
  cardOverlay: string;
  imageSrc: string;
  badgeText: string;
  badgeClass: string;
  titleLine1: string;
  titleLine2: string;
  subtitleText: string;
  ctaBtnClass: string;
  ctaGlow: string;
  strokeColor: string;
}

const getSliderVariant = (title?: string): SliderVariant => {
  if (!title) return 'new';
  if (title.includes('تخفیف') || title.includes('ویژه')) return 'discount';
  if (title.includes('پرفروش') || title.includes('پرطرفدار')) return 'popular';
  return 'new';
};

const getPromoTheme = (title?: string): PromoTheme => {
  const variant = getSliderVariant(title);

  if (variant === 'discount') {
    return {
      variant: 'discount',
      accentText: 'text-amber-600',
      accentBar: 'bg-amber-500',
      dotColor: 'bg-amber-500',
      bulletActive: '#f59e0b',
      sectionGlow:
        'radial-gradient(circle at 90% 10%, rgba(254, 243, 199, 0.7) 0%, transparent 42%), radial-gradient(circle at 10% 90%, rgba(253, 230, 138, 0.35) 0%, transparent 40%), linear-gradient(180deg, #fffdf7 0%, #f8fafc 100%)',
      cardBg: 'bg-[#120e0a]',
      cardOverlay:
        'linear-gradient(180deg, rgba(15,12,10,0.94) 0%, rgba(28,20,12,0.72) 48%, rgba(15,12,10,0.38) 100%)',
      imageSrc: '/images/promo-dumbbell.webp',
      badgeText: 'پیشنهادهای شگفت‌انگیز',
      badgeClass: 'bg-amber-400/15 text-amber-300 border-amber-400/30',
      titleLine1: 'تمام تخفیف‌های',
      titleLine2: 'ویژه فروشگاه',
      subtitleText: 'فرصت محدود با قیمت استثنایی',
      ctaBtnClass:
        'bg-gradient-to-l from-amber-400 to-yellow-300 text-slate-950 shadow-[0_10px_28px_rgba(245,158,11,0.42)]',
      ctaGlow: 'bg-amber-400/30',
      strokeColor: '#fbbf24',
    };
  }

  if (variant === 'popular') {
    return {
      variant: 'popular',
      accentText: 'text-emerald-600',
      accentBar: 'bg-emerald-500',
      dotColor: 'bg-emerald-500',
      bulletActive: '#10b981',
      sectionGlow:
        'radial-gradient(circle at 90% 10%, rgba(209, 250, 229, 0.65) 0%, transparent 42%), radial-gradient(circle at 10% 90%, rgba(167, 243, 208, 0.35) 0%, transparent 40%), linear-gradient(180deg, #f6fdf9 0%, #f8fafc 100%)',
      cardBg: 'bg-[#051b1e]',
      cardOverlay:
        'linear-gradient(180deg, rgba(5,27,30,0.95) 0%, rgba(8,47,52,0.72) 48%, rgba(5,27,30,0.36) 100%)',
      imageSrc: '/images/hero/athlete-mobile.webp',
      badgeText: 'انتخاب ورزشکاران',
      badgeClass: 'bg-emerald-400/15 text-emerald-300 border-emerald-400/30',
      titleLine1: 'مشاهده همه',
      titleLine2: 'محصولات پرفروش',
      subtitleText: 'محبوب‌ترین تجهیزات نزد مشتریان',
      ctaBtnClass:
        'bg-gradient-to-l from-emerald-400 to-teal-300 text-slate-950 shadow-[0_10px_28px_rgba(16,185,129,0.42)]',
      ctaGlow: 'bg-emerald-400/30',
      strokeColor: '#34d399',
    };
  }

  return {
    variant: 'new',
    accentText: 'text-blue-600',
    accentBar: 'bg-blue-600',
    dotColor: 'bg-blue-600',
    bulletActive: '#2563eb',
    sectionGlow:
      'radial-gradient(circle at 90% 10%, rgba(219, 234, 254, 0.72) 0%, transparent 42%), radial-gradient(circle at 10% 90%, rgba(191, 219, 254, 0.4) 0%, transparent 40%), linear-gradient(180deg, #f7faff 0%, #f8fafc 100%)',
    cardBg: 'bg-[#06142e]',
    cardOverlay:
      'linear-gradient(180deg, rgba(6,20,46,0.95) 0%, rgba(11,34,77,0.72) 48%, rgba(6,20,46,0.36) 100%)',
    imageSrc: '/images/hero/product-mobile.webp',
    badgeText: 'کالکشن جدید فصل',
    badgeClass: 'bg-blue-400/15 text-blue-200 border-blue-400/30',
    titleLine1: 'مشاهده همه',
    titleLine2: 'محصولات جدید',
    subtitleText: 'تازه‌ترین تجهیزات ورزشی ولیعصر',
    ctaBtnClass:
      'bg-gradient-to-l from-blue-500 to-cyan-400 text-white shadow-[0_10px_28px_rgba(37,99,235,0.45)]',
    ctaGlow: 'bg-blue-400/35',
    strokeColor: '#60a5fa',
  };
};

const renderHighlightedTitle = (title?: string, accentClass = 'text-blue-600') => {
  if (!title) return null;
  const accentTargets = ['تخفیف ویژه', 'جدید و بروز', 'جدید', 'پرفروش', 'ویژه'];
  for (const target of accentTargets) {
    const idx = title.indexOf(target);
    if (idx !== -1) {
      return (
        <>
          {title.slice(0, idx)}
          <span className={accentClass}>{target}</span>
          {title.slice(idx + target.length)}
        </>
      );
    }
  }
  const parts = title.split(' ');
  if (parts.length <= 1) return title;
  return (
    <>
      {parts[0]} <span className={accentClass}>{parts[1]}</span>
      {parts.length > 2 ? ` ${parts.slice(2).join(' ')}` : ''}
    </>
  );
};

interface ProductSliderProps {
  title?: string;
  subtitle?: string;
  products?: SliderProduct[];
  showDiscountBadge?: boolean;
  viewAllHref?: string;
}

const ProductSlider: React.FC<ProductSliderProps> = ({
  title,
  subtitle,
  products = [],
  showDiscountBadge = false,
  viewAllHref = '/products',
}) => {
  const router = useRouter();
  const uid = useId().replace(/:/g, '');
  const prevClass = `vs-slider-prev-${uid}`;
  const nextClass = `vs-slider-next-${uid}`;
  const pagClass = `vs-slider-pag-${uid}`;

  const [favorites, setFavorites] = useState<number[]>([]);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    setFavorites(readFavorites());
  }, []);

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 767px)');
    const update = () => setIsMobile(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  const theme = getPromoTheme(title);
  const visibleProducts = products.slice(0, isMobile ? 5 : 6);

  const toggleFavorite = (e: React.MouseEvent, id: number) => {
    e.stopPropagation();
    setFavorites((prev) => {
      const exists = prev.includes(id);
      const next = exists ? prev.filter((item) => item !== id) : [...prev, id];
      try {
        localStorage.setItem(FAVORITES_STORAGE_KEY, JSON.stringify(next));
      } catch {}
      return next;
    });
  };

  const selectProduct = (id: number) => {
    router.push(`/product/${id}`);
  };

  const formatPrice = (price: number | null | undefined) => {
    if (price === null || price === undefined) return '0';
    return price.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  };

  return (
    <section
      dir="rtl"
      className="product-showcase relative mx-auto w-full max-w-[1480px] overflow-hidden rounded-3xl border border-slate-200/70 px-3.5 py-6 shadow-[0_12px_40px_rgba(15,23,42,0.04)] sm:px-6 sm:py-9 lg:px-10 lg:py-11"
      style={{ background: theme.sectionGlow }}
    >
      {/* Decorative subtle background rings */}
      <svg
        className="pointer-events-none absolute -top-12 -left-12 hidden h-64 w-64 opacity-20 md:block"
        viewBox="0 0 240 240"
        fill="none"
        aria-hidden="true"
      >
        <circle cx="40" cy="40" r="140" stroke={theme.strokeColor} strokeWidth="1.5" />
        <circle cx="40" cy="40" r="190" stroke={theme.strokeColor} strokeWidth="1" />
      </svg>

      {/* Header Row: Title on Right, "مشاهده همه" on Left in Mobile */}
      <div className="relative z-10 mb-5 flex items-end justify-between gap-3 sm:mb-7">
        <div className="flex flex-col items-start text-right min-w-0">
          {subtitle && (
            <div className="mb-1.5 flex items-center gap-2">
              <span className={`h-2 w-2 flex-shrink-0 rounded-full ${theme.dotColor}`} />
              <span className="text-[11px] font-semibold text-slate-500 sm:text-xs">
                {subtitle}
              </span>
            </div>
          )}

          {title && (
            <h2 className="text-[18px] font-extrabold leading-snug tracking-tight text-slate-950 sm:text-2xl md:text-[28px] lg:text-[32px]">
              {renderHighlightedTitle(title, theme.accentText)}
            </h2>
          )}

          <div className={`mt-2.5 h-[3px] w-9 rounded-full sm:w-11 ${theme.accentBar}`} />
        </div>

        {/* Mobile-only "مشاهده همه" opposite the title on the left */}
        <Link
          href={viewAllHref}
          className="flex md:hidden flex-shrink-0 items-center gap-1.5 rounded-full border border-slate-200/90 bg-white/90 px-3 py-1.5 text-[11.5px] font-bold text-slate-800 shadow-sm backdrop-blur-sm transition-all active:scale-95 hover:border-slate-300 hover:bg-white"
        >
          <span>مشاهده همه</span>
          <svg
            className={`h-3.5 w-3.5 ${theme.accentText}`}
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.4} d="M15 19l-7-7 7-7" />
          </svg>
        </Link>
      </div>

      {/* Swiper Container */}
      <div className="relative z-10 md:px-6 lg:px-7">
        <Swiper
          dir="rtl"
          modules={[Navigation, Pagination]}
          slidesPerView={1.68}
          spaceBetween={10}
          navigation={{
            prevEl: `.${prevClass}`,
            nextEl: `.${nextClass}`,
          }}
          pagination={{
            el: `.${pagClass}`,
            clickable: true,
          }}
          speed={600}
          breakpoints={{
            380: { slidesPerView: 1.85, spaceBetween: 12 },
            480: { slidesPerView: 2.2, spaceBetween: 14 },
            640: { slidesPerView: 2.7, spaceBetween: 16 },
            768: { slidesPerView: 3.3, spaceBetween: 16 },
            1024: { slidesPerView: 4.15, spaceBetween: 18 },
            1280: { slidesPerView: 5, spaceBetween: 20 },
          }}
          className="vs-showcase-swiper"
        >
          {visibleProducts.map((product) => {
            const isFav = favorites.includes(product.id);
            const discountPercent =
              product.discountPercent ??
              (product.oldPrice && product.oldPrice > product.price
                ? Math.round((1 - product.price / product.oldPrice) * 100)
                : null);

            return (
              <SwiperSlide key={product.id} className="!h-auto">
                <article
                  className="product-item group relative flex h-full cursor-pointer flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-[0_4px_18px_rgba(15,23,42,0.04)] transition-all duration-300 hover:-translate-y-1.5 hover:border-slate-300/90 hover:shadow-[0_18px_36px_rgba(15,23,42,0.09)] md:rounded-[22px]"
                  onClick={() => selectProduct(product.id)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      selectProduct(product.id);
                    }
                  }}
                >
                  {/* Image Stage */}
                  <div className="relative aspect-square overflow-hidden bg-gradient-to-b from-slate-50 to-[#f1f5f9] p-3.5 sm:p-4">
                    <img
                      src={product.image || '/images/product/top4.jpg'}
                      alt={product.name}
                      loading="lazy"
                      className="h-full w-full object-contain mix-blend-multiply transition-transform duration-500 ease-out group-hover:scale-105"
                      onError={(e) => {
                        e.currentTarget.onerror = null;
                        e.currentTarget.src = '/images/product/top4.jpg';
                      }}
                    />

                    {/* Discount Pill Badge (Top Right) */}
                    {showDiscountBadge && product.oldPrice && discountPercent && discountPercent > 0 && (
                      <span className="absolute top-2.5 right-2.5 z-10 inline-flex items-center rounded-full bg-rose-500 px-2 py-0.5 text-[10px] font-extrabold text-white shadow-sm sm:top-3 sm:right-3 sm:px-2.5 sm:text-[11px]">
                        ٪{discountPercent}
                      </span>
                    )}

                    {/* Favorite Button (Top Left) */}
                    <button
                      type="button"
                      aria-label={isFav ? 'حذف از علاقه‌مندی‌ها' : 'افزودن به علاقه‌مندی‌ها'}
                      aria-pressed={isFav}
                      onClick={(e) => toggleFavorite(e, product.id)}
                      className={`absolute top-2.5 left-2.5 z-10 flex h-7 w-7 items-center justify-center rounded-full border border-slate-200/70 bg-white/95 shadow-sm backdrop-blur-sm transition-all duration-200 hover:scale-110 active:scale-95 sm:top-3 sm:left-3 sm:h-8 sm:w-8 ${
                        isFav ? 'text-rose-500 border-rose-200' : 'text-slate-400 hover:text-rose-500'
                      }`}
                    >
                      <svg
                        className="h-3.5 w-3.5 sm:h-4 sm:w-4"
                        viewBox="0 0 24 24"
                        fill={isFav ? 'currentColor' : 'none'}
                        stroke="currentColor"
                        strokeWidth={1.9}
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                        />
                      </svg>
                    </button>

                    {/* Desktop Hover Quick View Pill */}
                    <div className="pointer-events-none absolute inset-x-3 bottom-2.5 hidden justify-center opacity-0 translate-y-1.5 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100 md:flex">
                      <span className="rounded-full border border-slate-200/80 bg-white/95 px-3.5 py-1 text-[11px] font-bold text-slate-800 shadow-md backdrop-blur-sm">
                        مشاهده محصول
                      </span>
                    </div>
                  </div>

                  {/* Card Details */}
                  <div className="flex flex-1 flex-col justify-between px-3 py-3 text-right sm:px-4 sm:py-3.5">
                    <h3 className="mb-2.5 min-h-[38px] text-[12.5px] font-bold leading-[1.45] text-slate-900 line-clamp-2 sm:mb-3 sm:min-h-[42px] sm:text-[13.5px] lg:text-sm">
                      {product.name}
                    </h3>

                    <div className="flex items-end justify-between gap-2 border-t border-slate-100 pt-2.5">
                      <div className="min-w-0">
                        {product.oldPrice && (
                          <div className="mb-0.5 text-[10px] font-medium leading-none text-slate-400 line-through sm:text-[11px]">
                            {formatPrice(product.oldPrice)}
                          </div>
                        )}

                        <div className="flex items-baseline gap-1">
                          <span className="text-[13.5px] font-extrabold tracking-tight text-slate-950 sm:text-[15px] lg:text-base">
                            {formatPrice(product.price)}
                          </span>
                          <span className="text-[10px] font-medium text-slate-500 sm:text-[11px]">
                            تومان
                          </span>
                        </div>
                      </div>

                      <span className="flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full bg-slate-100 text-slate-600 transition-all duration-300 group-hover:bg-slate-900 group-hover:text-white sm:h-8 sm:w-8">
                        <svg className="h-3.5 w-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.2} d="M15 19l-7-7 7-7" />
                        </svg>
                      </span>
                    </div>
                  </div>
                </article>
              </SwiperSlide>
            );
          })}

          {/* Last Card: Dynamic Graphic "View All" Promo Card */}
          <SwiperSlide className="!h-auto">
            <Link
              href={viewAllHref}
              aria-label={`مشاهده همه ${title || 'محصولات فروشگاه'}`}
              className={`vs-promo-card group relative flex h-full min-h-[255px] flex-col justify-between overflow-hidden rounded-2xl p-4 shadow-[0_14px_34px_rgba(6,20,46,0.24)] transition-all duration-300 hover:-translate-y-1.5 sm:min-h-[300px] sm:p-5 md:rounded-[22px] lg:p-6 ${theme.cardBg}`}
            >
              {/* Background Theme Image */}
              <img
                src={theme.imageSrc}
                alt=""
                aria-hidden="true"
                loading="lazy"
                className="pointer-events-none absolute inset-0 h-full w-full object-cover object-bottom opacity-85 transition-transform duration-700 ease-out group-hover:scale-110"
              />

              {/* Rich Gradient Overlay */}
              <div
                className="pointer-events-none absolute inset-0"
                style={{ background: theme.cardOverlay }}
              />

              {/* Distinct Bespoke SVG Graphic Layer per Theme */}
              {theme.variant === 'discount' && (
                <svg
                  className="pointer-events-none absolute inset-0 h-full w-full opacity-75"
                  viewBox="0 0 260 360"
                  fill="none"
                  aria-hidden="true"
                >
                  <circle cx="215" cy="70" r="95" stroke="#fbbf24" strokeOpacity="0.16" strokeWidth="1.2" strokeDasharray="5 5" />
                  <circle cx="55" cy="275" r="78" stroke="#f59e0b" strokeOpacity="0.24" strokeWidth="1.5" />
                  <path d="M-15 245 Q 130 185 275 235" stroke="#fbbf24" strokeOpacity="0.35" strokeWidth="1.5" />
                  <path d="M25 320 L 235 160" stroke="#fde68a" strokeOpacity="0.14" strokeWidth="1" />
                </svg>
              )}

              {theme.variant === 'popular' && (
                <svg
                  className="pointer-events-none absolute inset-0 h-full w-full opacity-75"
                  viewBox="0 0 260 360"
                  fill="none"
                  aria-hidden="true"
                >
                  <circle cx="195" cy="145" r="90" stroke="#34d399" strokeOpacity="0.2" strokeWidth="1.2" />
                  <circle cx="195" cy="145" r="125" stroke="#2dd4bf" strokeOpacity="0.12" strokeWidth="1" />
                  <path d="M-20 295 C 70 215, 175 275, 280 195" stroke="#34d399" strokeOpacity="0.4" strokeWidth="1.6" />
                  <path d="M-20 325 C 80 245, 185 305, 280 225" stroke="#5eead4" strokeOpacity="0.2" strokeWidth="1" />
                </svg>
              )}

              {theme.variant === 'new' && (
                <svg
                  className="pointer-events-none absolute inset-0 h-full w-full opacity-75"
                  viewBox="0 0 260 360"
                  fill="none"
                  aria-hidden="true"
                >
                  <path d="M-20 290 Q 120 205 280 250" stroke="#38bdf8" strokeOpacity="0.45" strokeWidth="1.6" />
                  <path d="M-10 330 Q 130 245 280 290" stroke="#60a5fa" strokeOpacity="0.22" strokeWidth="1.2" />
                  <circle cx="205" cy="150" r="76" stroke="#60a5fa" strokeOpacity="0.22" strokeWidth="1.2" />
                  <circle cx="205" cy="150" r="46" stroke="#38bdf8" strokeOpacity="0.3" strokeWidth="1" strokeDasharray="4 4" />
                </svg>
              )}

              {/* Top Content */}
              <div className="relative z-10 text-right">
                <span
                  className={`mb-3 inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[10px] font-bold backdrop-blur-md sm:text-[11px] ${theme.badgeClass}`}
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-current" />
                  {theme.badgeText}
                </span>

                <h3 className="text-[17px] font-extrabold leading-[1.35] text-white sm:text-xl lg:text-[22px]">
                  {theme.titleLine1}
                  <span className="block">{theme.titleLine2}</span>
                </h3>

                <p className="mt-1.5 text-[11px] font-medium text-white/70 sm:text-xs">
                  {theme.subtitleText}
                </p>
              </div>

              {/* Bottom Graphic CTA Button */}
              <div className="relative z-10 mt-5 flex items-center justify-between">
                <div className="relative inline-flex items-center">
                  <span
                    className={`pointer-events-none absolute -inset-1 rounded-full blur-md opacity-60 transition-opacity duration-300 group-hover:opacity-100 ${theme.ctaGlow}`}
                  />
                  <span
                    className={`relative inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-extrabold transition-transform duration-300 group-hover:scale-105 sm:px-5 sm:py-2.5 sm:text-[13px] ${theme.ctaBtnClass}`}
                  >
                    <span>مشاهده همه</span>
                    <svg
                      className="h-4 w-4 transition-transform duration-300 group-hover:-translate-x-1"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 19l-7-7 7-7" />
                    </svg>
                  </span>
                </div>
              </div>
            </Link>
          </SwiperSlide>
        </Swiper>

        {/* Desktop Navigation Buttons */}
        <button
          type="button"
          className={`${prevClass} vs-nav-btn absolute right-0 top-1/2 z-20 hidden h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-slate-200/80 bg-white/95 text-slate-800 shadow-[0_8px_22px_rgba(15,23,42,0.12)] backdrop-blur-md transition-all duration-200 hover:scale-105 hover:bg-slate-900 hover:text-white active:scale-95 md:flex lg:h-11 lg:w-11`}
          aria-label="محصول قبلی"
        >
          <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.3} d="M9 5l7 7-7 7" />
          </svg>
        </button>

        <button
          type="button"
          className={`${nextClass} vs-nav-btn absolute left-0 top-1/2 z-20 hidden h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-slate-200/80 bg-white/95 text-slate-800 shadow-[0_8px_22px_rgba(15,23,42,0.12)] backdrop-blur-md transition-all duration-200 hover:scale-105 hover:bg-slate-900 hover:text-white active:scale-95 md:flex lg:h-11 lg:w-11`}
          aria-label="محصول بعدی"
        >
          <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.3} d="M15 19l-7-7 7-7" />
          </svg>
        </button>

        {/* Pagination Dots */}
        <div
          className={`${pagClass} vs-showcase-pagination mt-4 flex items-center justify-center gap-1.5 sm:mt-5`}
          style={{ ['--vs-bullet-active' as string]: theme.bulletActive }}
        />
      </div>

      <style jsx global>{`
        .vs-showcase-swiper {
          padding-block: 8px;
        }
        .vs-showcase-pagination .swiper-pagination-bullet {
          width: 7px;
          height: 7px;
          border-radius: 9999px;
          background: #cbd5e1;
          opacity: 1;
          margin: 0 !important;
          transition: width 250ms ease, background-color 250ms ease;
          cursor: pointer;
        }
        .vs-showcase-pagination .swiper-pagination-bullet-active {
          width: 22px;
          background: var(--vs-bullet-active, #2563eb);
        }
        .vs-nav-btn.swiper-button-disabled {
          cursor: default;
          pointer-events: none;
          opacity: 0.45;
        }
        .product-item:focus-visible,
        .vs-promo-card:focus-visible {
          outline: 2px solid #2563eb;
          outline-offset: 2px;
        }
        @media (prefers-reduced-motion: reduce) {
          .product-item,
          .product-item img,
          .vs-promo-card,
          .vs-promo-card img {
            transition: none !important;
          }
        }
      `}</style>
    </section>
  );
};

export default ProductSlider;
