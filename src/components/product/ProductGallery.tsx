'use client';

import React, { useMemo, useRef, useState } from 'react';
import { Expand, X } from 'lucide-react';
import { Swiper, SwiperSlide } from 'swiper/react';
import type { Swiper as SwiperInstance } from 'swiper';
import 'swiper/css';

const FALLBACK_IMAGE = 'https://placehold.co/600x400/0d1825/f9c23f?text=Valiasr+Sport';

const normalizeImageUrl = (raw?: string | null): string => {
  if (!raw) return FALLBACK_IMAGE;
  const trimmed = raw.trim();
  if (!trimmed) return FALLBACK_IMAGE;
  return trimmed.startsWith('./') ? trimmed.substring(1) : trimmed;
};

const parseProductImages = (images?: string | null): string[] => {
  if (!images) return [FALLBACK_IMAGE];
  const parts = images
    .split(',')
    .map((item) => item.trim())
    .filter(Boolean)
    .map(normalizeImageUrl);

  const unique = Array.from(new Set(parts));
  return unique.length > 0 ? unique : [FALLBACK_IMAGE];
};

interface ProductGalleryProps {
  images?: string | null;
  productName: string;
  discountPercent?: number;
}

const ProductGallery: React.FC<ProductGalleryProps> = ({
  images,
  productName,
  discountPercent = 0,
}) => {
  const imageList = useMemo(() => parseProductImages(images), [images]);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);
  const [failedUrls, setFailedUrls] = useState<Record<number, boolean>>({});
  const swiperRef = useRef<SwiperInstance | null>(null);

  const safeIndex = activeIndex < imageList.length ? activeIndex : 0;
  const currentSrc = failedUrls[safeIndex] ? FALLBACK_IMAGE : imageList[safeIndex];
  const hasMultipleImages = imageList.length > 1;

  const handleSelectSlide = (index: number) => {
    setActiveIndex(index);
    swiperRef.current?.slideTo(index);
  };

  return (
    <div className="space-y-2 sm:space-y-3">
      {/* Main Image Showcase */}
      <div className="relative group rounded-xl sm:rounded-2xl bg-navy-900/60 sm:bg-navy-900/90 border border-white/[0.06] sm:border-white/[0.08] overflow-hidden">
        {/* Subtle studio radial backdrop so products stand out cleanly */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.05)_0%,rgba(13,24,37,0)_72%)]"
        />

        {hasMultipleImages ? (
          <Swiper
            dir="rtl"
            slidesPerView={1}
            spaceBetween={0}
            onSwiper={(swiper) => {
              swiperRef.current = swiper;
            }}
            onSlideChange={(swiper) => setActiveIndex(swiper.activeIndex)}
            className="w-full"
          >
            {imageList.map((imgUrl, index) => {
              const slideSrc = failedUrls[index] ? FALLBACK_IMAGE : imgUrl;
              return (
                <SwiperSlide key={`${imgUrl}-${index}`}>
                  <div className="relative flex items-center justify-center h-[250px] sm:h-[340px] md:h-[400px] lg:h-[460px] p-2 sm:p-6">
                    <img
                      src={slideSrc}
                      alt={`${productName} - نمای ${index + 1}`}
                      onError={() =>
                        setFailedUrls((prev) => ({ ...prev, [index]: true }))
                      }
                      className="max-h-full max-w-full w-auto h-auto object-contain rounded-lg sm:rounded-xl transition-transform duration-300 ease-out lg:group-hover:scale-[1.03]"
                    />
                  </div>
                </SwiperSlide>
              );
            })}
          </Swiper>
        ) : (
          <div className="relative flex items-center justify-center h-[250px] sm:h-[340px] md:h-[400px] lg:h-[460px] p-2 sm:p-6">
            <img
              key={currentSrc}
              src={currentSrc}
              alt={productName}
              onError={() =>
                setFailedUrls((prev) => ({ ...prev, [safeIndex]: true }))
              }
              className="max-h-full max-w-full w-auto h-auto object-contain rounded-lg sm:rounded-xl transition-transform duration-300 ease-out lg:group-hover:scale-[1.03]"
            />
          </div>
        )}

        {/* Discount Badge */}
        {discountPercent > 0 && (
          <div className="pointer-events-none absolute top-2.5 right-2.5 sm:top-4 sm:right-4 z-10 inline-flex items-center gap-1 rounded-full bg-gold-500 px-2 py-0.5 sm:px-2.5 sm:py-1 text-[11px] sm:text-sm font-DanaDemiBold text-navy-950">
            <span>{discountPercent.toLocaleString('fa-IR')}٪</span>
            <span>تخفیف</span>
          </div>
        )}

        {/* Pagination Dots for Multiple Images (compact mobile/slider indicator) */}
        {hasMultipleImages && (
          <div
            role="tablist"
            aria-label="اسلایدر تصاویر محصول"
            className="sm:hidden absolute bottom-2.5 inset-x-0 z-10 flex items-center justify-center gap-1.5"
          >
            {imageList.map((_, index) => {
              const isActive = index === safeIndex;
              return (
                <button
                  key={index}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-label={`تصویر ${index + 1} از ${imageList.length}`}
                  onClick={() => handleSelectSlide(index)}
                  className={`h-1.5 rounded-full transition-all duration-200 ${
                    isActive
                      ? 'w-5 bg-gold-400'
                      : 'w-1.5 bg-white/35 hover:bg-white/60'
                  }`}
                />
              );
            })}
          </div>
        )}

        {/* Zoom Trigger */}
        <button
          type="button"
          onClick={() => setIsLightboxOpen(true)}
          aria-label="بزرگنمایی تصویر محصول"
          className="absolute bottom-2.5 left-2.5 sm:bottom-4 sm:left-4 z-10 inline-flex h-8 w-8 sm:h-9 sm:w-9 items-center justify-center rounded-full bg-navy-950/70 text-slate-300 border border-white/10 backdrop-blur-sm hover:text-gold-400 hover:border-gold-400/40 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-400/60"
        >
          <Expand className="w-3.5 h-3.5 sm:w-4 sm:h-4" aria-hidden="true" />
        </button>
      </div>

      {/* Thumbnail Strip — rendered on sm+ when multiple real images exist */}
      {hasMultipleImages && (
        <div
          role="tablist"
          aria-label="گالری تصاویر محصول"
          className="hidden sm:flex items-center gap-2.5 overflow-x-auto no-scrollbar pb-1"
        >
          {imageList.map((imgUrl, index) => {
            const isActive = index === safeIndex;
            const thumbSrc = failedUrls[index] ? FALLBACK_IMAGE : imgUrl;

            return (
              <button
                key={`${imgUrl}-${index}`}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-label={`تصویر ${index + 1} از ${imageList.length}`}
                onClick={() => handleSelectSlide(index)}
                className={`relative shrink-0 w-20 h-20 rounded-xl bg-navy-900/80 p-1.5 border transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-400/60 ${
                  isActive
                    ? 'border-gold-400'
                    : 'border-white/[0.06] opacity-65 hover:opacity-100 hover:border-white/20'
                }`}
              >
                <img
                  src={thumbSrc}
                  alt={`${productName} - نمای ${index + 1}`}
                  onError={() =>
                    setFailedUrls((prev) => ({ ...prev, [index]: true }))
                  }
                  className="w-full h-full object-contain rounded-lg"
                />
              </button>
            );
          })}
        </div>
      )}

      {/* Clean Lightbox Modal */}
      {isLightboxOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`نمای بزرگ ${productName}`}
          onClick={() => setIsLightboxOpen(false)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-navy-950/90 backdrop-blur-md p-4 sm:p-8"
        >
          <button
            type="button"
            onClick={() => setIsLightboxOpen(false)}
            aria-label="بستن بزرگنمایی"
            className="absolute top-4 left-4 inline-flex h-10 w-10 items-center justify-center rounded-full bg-navy-800/90 text-white border border-white/15 hover:text-gold-400 transition-colors"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>

          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-4xl w-full max-h-[85vh] flex items-center justify-center rounded-2xl bg-navy-900 border border-white/10 p-4 sm:p-6"
          >
            <img
              src={currentSrc}
              alt={productName}
              className="max-h-[75vh] max-w-full w-auto h-auto object-contain rounded-xl"
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default ProductGallery;
