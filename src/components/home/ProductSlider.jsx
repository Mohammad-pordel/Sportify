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
      className="product-showcase relative mx-auto my-8 w-full max-w-[1480px] overflow-hidden px-4 py-8 sm:my-12 sm:px-6 sm:py-10 lg:px-8 lg:py-14"
    >
      {/* subtle ambient light */}
      <div className="pointer-events-none absolute -right-32 -top-32 h-72 w-72 rounded-full bg-gray-200/20 blur-[100px]" />
      <div className="pointer-events-none absolute -left-32 bottom-0 h-72 w-72 rounded-full bg-gray-200/30 blur-[100px]" />

      {/* ================= HEADER ================= */}
      <div className="relative z-10 mb-8 flex items-end justify-between gap-6 sm:mb-10">
        <div>
          {subtitle && (
            <div className="mb-3 flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-amber-500" />

              <span className="text-[10px] font-bold uppercase tracking-[0.22em] text-gray-400 sm:text-xs">
                {subtitle}
              </span>
            </div>
          )}

          {title && (
            <h2 className="text-2xl font-black tracking-[-0.03em] text-gray-950 sm:text-3xl lg:text-[38px]">
              {title}
            </h2>
          )}

          <div className="mt-4 flex items-center gap-2">
            <span className="h-[2px] w-8 bg-amber-400" />
            <span className="h-[2px] w-2 bg-gray-200" />
          </div>
        </div>

        <NavLink
          to="/products"
          className="group hidden items-center gap-2 rounded-full border border-gray-200 bg-white px-5 py-2.5 text-sm font-bold text-gray-700 shadow-[0_4px_20px_rgba(0,0,0,0.04)] transition-all duration-300 hover:border-gray-900 hover:bg-gray-950 hover:text-white sm:flex"
        >
          <span>مشاهده همه</span>

          <svg
            className="h-4 w-4 rotate-180 transition-transform duration-300 group-hover:-translate-x-1"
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
          slidesPerView={1.15}
          spaceBetween={14}
          navigation
          pagination={{
            clickable: true,
          }}
          autoplay={{
            delay: 3800,
            disableOnInteraction: false,
            pauseOnMouseEnter: true,
          }}
          speed={800}
          breakpoints={{
            480: {
              slidesPerView: 1.35,
              spaceBetween: 16,
            },

            640: {
              slidesPerView: 2,
              spaceBetween: 18,
            },

            768: {
              slidesPerView: 2.5,
              spaceBetween: 20,
            },

            1024: {
              slidesPerView: 3,
              spaceBetween: 22,
            },

            1280: {
              slidesPerView: 4,
              spaceBetween: 24,
            },
          }}
          className="premium-product-slider !pb-14 sm:!pb-16"
        >
          {products.map((product) => (
            <SwiperSlide key={product.id} className="!h-auto">
              <article className="product-item group relative flex h-full flex-col overflow-hidden rounded-[26px] border border-gray-200/70 bg-white transition-all duration-500 hover:-translate-y-1.5 hover:border-gray-300 hover:shadow-[0_25px_70px_rgba(15,23,42,0.11)]">
                
                {/* ================= IMAGE ================= */}
                <div className="product-visual relative aspect-[0.92] overflow-hidden bg-[#f3f3f1]">
                  
                  <img
                    src={product.image}
                    alt={product.name}
                    loading="lazy"
                    className="product-visual-image h-full w-full object-cover transition-transform duration-[900ms] ease-[cubic-bezier(.2,.7,.2,1)] group-hover:scale-[1.055]"
                  />

                  {/* cinematic overlay */}
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent opacity-70" />

                  {/* subtle top glass */}
                  <div className="absolute inset-x-4 top-4 flex items-center justify-between">
                    {showDiscountBadge && product.oldPrice ? (
                      <span className="rounded-full border border-white/30 bg-black/65 px-3 py-1.5 text-[10px] font-bold text-white shadow-lg backdrop-blur-xl">
                        پیشنهاد ویژه
                      </span>
                    ) : (
                      <span />
                    )}

                    <button
                      type="button"
                      aria-label="مشاهده جزئیات"
                      onClick={() => selectproduct(product.id)}
                      className="product-icon-button flex h-10 w-10 translate-y-[-4px] items-center justify-center rounded-full border border-white/40 bg-white/75 text-gray-900 opacity-0 shadow-lg backdrop-blur-xl transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100 hover:bg-white"
                    >
                      <svg
                        className="h-4 w-4"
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

                  {/* hover bottom action */}
                  <div className="absolute inset-x-4 bottom-4">
                    <button
                      type="button"
                      onClick={() => selectproduct(product.id)}
                      className="product-quick-button flex w-full translate-y-4 items-center justify-between rounded-2xl border border-white/20 bg-white/90 px-4 py-3 text-xs font-bold text-gray-900 opacity-0 shadow-2xl backdrop-blur-xl transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100 sm:text-sm"
                    >
                      <span>مشاهده محصول</span>

                      <span className="flex h-7 w-7 items-center justify-center rounded-full bg-gray-950 text-white">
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
                    </button>
                  </div>
                </div>

                {/* ================= CONTENT ================= */}
                <div className="flex flex-1 flex-col px-4 pb-4 pt-5 sm:px-5 sm:pb-5">
                  
                  <div className="mb-3 flex items-start justify-between gap-3">
                    <h3 className="line-clamp-2 min-h-[48px] flex-1 text-sm font-extrabold leading-6 tracking-tight text-gray-900 sm:text-[15px]">
                      {product.name}
                    </h3>
                  </div>

                  {/* divider */}
                  <div className="mb-4 h-px w-full bg-gray-100" />

                  {/* price */}
                  <div className="mb-4 flex items-end justify-between gap-2">
                    <div>
                      {product.oldPrice && (
                        <div className="mb-1 text-[11px] font-medium text-gray-400 line-through">
                          {formatPrice(product.oldPrice)}
                        </div>
                      )}

                      <div className="flex items-baseline gap-1">
                        <span className="text-lg font-black tracking-tight text-gray-950 sm:text-xl">
                          {formatPrice(product.price)}
                        </span>

                        <span className="text-[10px] font-medium text-gray-400">
                          تومان
                        </span>
                      </div>
                    </div>

                    {product.oldPrice && (
                      <span className="rounded-full bg-amber-50 px-2.5 py-1 text-[9px] font-black text-amber-700">
                        تخفیف
                      </span>
                    )}
                  </div>

                  {/* CTA */}

                </div>
              </article>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      {/* Mobile all products */}
      <NavLink
        to="/products"
        className="group relative z-10 mt-2 flex w-full items-center justify-center gap-2 rounded-2xl border border-gray-200 bg-white py-3.5 text-sm font-bold text-gray-700 shadow-sm transition-all duration-300 hover:bg-gray-950 hover:text-white sm:hidden"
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

        /* Navigation */

        .premium-product-slider .swiper-button-next,
        .premium-product-slider .swiper-button-prev {
          width: 46px;
          height: 46px;
          border-radius: 50%;
          margin-top: -30px;

          color: #111827;

          background: rgba(255, 255, 255, 0.92);

          border: 1px solid rgba(229, 231, 235, 0.9);

          box-shadow:
            0 8px 25px rgba(15, 23, 42, 0.08),
            0 2px 6px rgba(15, 23, 42, 0.05);

          backdrop-filter: blur(16px);
          -webkit-backdrop-filter: blur(16px);

          transition:
            all 0.35s cubic-bezier(.2,.7,.2,1);
        }

        .premium-product-slider .swiper-button-next:hover,
        .premium-product-slider .swiper-button-prev:hover {
          color: #111827;
          background: #facc15;
          border-color: #facc15;

          transform: translateY(-2px);

          box-shadow:
            0 12px 30px rgba(234, 179, 8, 0.18);
        }

        .premium-product-slider .swiper-button-next::after,
        .premium-product-slider .swiper-button-prev::after {
          font-size: 13px;
          font-weight: 900;
        }

/* RTL Navigation */
@media (min-width: 1024px) {
  .premium-product-slider .swiper-button-next {
    left: -8px !important;
    right: auto !important;
  }

  .premium-product-slider .swiper-button-prev {
    right: -8px !important;
    left: auto !important;
  }
}

        /* Pagination */

        .premium-product-slider .swiper-pagination {
          bottom: 2px !important;

          display: flex;
          align-items: center;
          justify-content: center;

          gap: 5px;
        }

        .premium-product-slider .swiper-pagination-bullet {
          width: 5px;
          height: 5px;

          margin: 0 !important;

          border-radius: 999px;

          background: #d1d5db;

          opacity: 1;

          transition:
            width 0.45s cubic-bezier(.2,.7,.2,1),
            background-color 0.3s ease;
        }

        .premium-product-slider .swiper-pagination-bullet-active {
          width: 24px;
          background: #111827;
        }

        /* Image rendering */

        .product-visual-image {
          will-change: transform;
        }

        /* Card */

        .product-item {
          transform: translateZ(0);
        }

        /* Desktop */

        @media (min-width: 1024px) {
          .premium-product-slider .swiper-button-next {
            right: -8px;
          }

          .premium-product-slider .swiper-button-prev {
            left: -8px;
          }
        }

        /* Tablet */

        @media (max-width: 1023px) {
          .premium-product-slider .swiper-button-next,
          .premium-product-slider .swiper-button-prev {
            width: 40px;
            height: 40px;
          }
        }

        /* Mobile */

        @media (max-width: 639px) {
          .premium-product-slider .swiper-button-next,
          .premium-product-slider .swiper-button-prev {
            display: none;
          }

          .premium-product-slider .swiper-pagination {
            bottom: 2px !important;
          }

          .premium-product-slider .swiper-pagination-bullet-active {
            width: 20px;
          }
        }

        /* Touch devices */

        @media (hover: none) {
          .product-quick-button,
          .product-icon-button {
            opacity: 1;
            transform: none;
          }

          .product-visual-image {
            transform: none !important;
          }
        }

        /* Accessibility */

        @media (prefers-reduced-motion: reduce) {
          .product-item,
          .product-visual-image,
          .premium-product-button,
          .product-quick-button,
          .product-icon-button,
          .premium-product-slider .swiper-button-next,
          .premium-product-slider .swiper-button-prev {
            transition: none !important;
          }
        }
      `}</style>
    </section>
  );
};

export default ProductSlider;