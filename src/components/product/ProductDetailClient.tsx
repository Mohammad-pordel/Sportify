'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  Check,
  Heart,
  Loader2,
  Share2,
  ShoppingBag,
  Sparkles,
} from 'lucide-react';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import Toast from '@/components/toastify/Toast';
import ProductBreadcrumb from '@/components/product/ProductBreadcrumb';
import ProductGallery from '@/components/product/ProductGallery';
import ColorSelector from '@/components/product/ColorSelector';
import QuantitySelector from '@/components/product/QuantitySelector';
import TrustIndicators from '@/components/product/TrustIndicators';
import { addToCart, isAuthenticated } from '@/services/api';
import type { Product, ToastType } from '@/types';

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

const formatPrice = (price: number): string => {
  const num = Number(price) || 0;
  return num.toLocaleString('fa-IR');
};

interface ProductDetailClientProps {
  product: Product;
}

export default function ProductDetailClient({ product }: ProductDetailClientProps) {
  const router = useRouter();
  const primaryCtaRef = useRef<HTMLDivElement>(null);

  const colorsArray = useMemo(
    () =>
      product.colors
        ? product.colors
            .split(',')
            .map((c) => c.trim())
            .filter(Boolean)
        : [],
    [product.colors]
  );

  const [quantity, setQuantity] = useState(1);
  const [selectedColor, setSelectedColor] = useState(colorsArray[0] || '');
  const [addingToCart, setAddingToCart] = useState(false);
  const [addedSuccess, setAddedSuccess] = useState(false);
  const [isFavorite, setIsFavorite] = useState(false);
  const [isDescriptionExpanded, setIsDescriptionExpanded] = useState(false);
  const [showMobileStickyBar, setShowMobileStickyBar] = useState(false);
  const [toast, setToast] = useState<{
    show: boolean;
    message: string;
    type: ToastType;
  }>({
    show: false,
    message: '',
    type: 'success',
  });

  const showToastMessage = (message: string, type: ToastType = 'success') => {
    setToast({ show: true, message, type });
  };

  useEffect(() => {
    setIsFavorite(readFavorites().includes(product.id));
    const syncFavorites = () => {
      setIsFavorite(readFavorites().includes(product.id));
    };
    window.addEventListener('favoritesUpdated', syncFavorites);
    return () => window.removeEventListener('favoritesUpdated', syncFavorites);
  }, [product.id]);

  useEffect(() => {
    setSelectedColor(colorsArray[0] || '');
    setQuantity(1);
    setAddedSuccess(false);
  }, [product.id, colorsArray]);

  useEffect(() => {
    const target = primaryCtaRef.current;
    if (!target || typeof IntersectionObserver === 'undefined') return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setShowMobileStickyBar(!entry.isIntersecting);
      },
      { threshold: 0.1 }
    );

    observer.observe(target);
    return () => observer.disconnect();
  }, []);

  const hasStockField = product.stock !== null && product.stock !== undefined;
  const isOutOfStock = hasStockField && Number(product.stock) <= 0;
  const maxQuantity = hasStockField && Number(product.stock) > 0 ? Number(product.stock) : null;

  const discountActive = product.id % 2 === 1;
  const finalPrice = product.price;
  const originalPrice = discountActive ? Math.floor(product.price / 0.85) : product.price;
  const discountPercent = discountActive
    ? Math.round(((originalPrice - finalPrice) / originalPrice) * 100)
    : 0;
  const savingsAmount = originalPrice - finalPrice;

  const descriptionText =
    product.description?.trim() || 'توضیحاتی برای این محصول ثبت نشده است.';
  const isLongDescription = descriptionText.length > 90;

  const handleToggleFavorite = () => {
    const current = readFavorites();
    const exists = current.includes(product.id);
    const next = exists
      ? current.filter((id) => id !== product.id)
      : [...current, product.id];

    try {
      localStorage.setItem(FAVORITES_STORAGE_KEY, JSON.stringify(next));
      window.dispatchEvent(new Event('favoritesUpdated'));
    } catch {}

    setIsFavorite(!exists);
    showToastMessage(
      exists ? 'از علاقه‌مندی‌ها حذف شد' : 'به علاقه‌مندی‌ها اضافه شد',
      'info'
    );
  };

  const handleShare = async () => {
    const shareUrl = typeof window !== 'undefined' ? window.location.href : '';
    try {
      if (navigator.share) {
        await navigator.share({
          title: product.name,
          url: shareUrl,
        });
      } else if (navigator.clipboard && shareUrl) {
        await navigator.clipboard.writeText(shareUrl);
        showToastMessage('لینک محصول کپی شد', 'info');
      }
    } catch {
      // User cancelled share dialog
    }
  };

  const handleAddToCart = async () => {
    if (addingToCart || isOutOfStock) return;

    const authenticated = await isAuthenticated();
    if (!authenticated) {
      showToastMessage('لطفا ابتدا وارد حساب کاربری خود شوید', 'warning');
      setTimeout(
        () =>
          router.push(
            `/register?redirect=${encodeURIComponent(`/product/${product.id}`)}`
          ),
        1500
      );
      return;
    }

    setAddingToCart(true);
    try {
      await addToCart(product.id, quantity, selectedColor || null);
      setAddedSuccess(true);
      showToastMessage(
        `${quantity} عدد ${product.name} به سبد خرید اضافه شد`,
        'success'
      );
      setTimeout(() => setAddedSuccess(false), 2200);
    } catch {
      showToastMessage('خطا در افزودن به سبد خرید', 'error');
    } finally {
      setAddingToCart(false);
    }
  };

  return (
    <>
      <Header />
      <Toast
        isVisible={toast.show}
        message={toast.message}
        type={toast.type}
        onClose={() => setToast((prev) => ({ ...prev, show: false }))}
      />

      <main
        dir="rtl"
        className="min-h-screen bg-navy-950 text-white pt-[58px] sm:pt-24 md:pt-28 pb-24 md:pb-16 overflow-x-clip"
      >
        <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8">
          {/* Compact Breadcrumb */}
          <div className="mb-2 sm:mb-6">
            <ProductBreadcrumb
              category={product.category}
              productName={product.name}
            />
          </div>

          {/* Main 2-Column Product Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 sm:gap-8 lg:gap-10 xl:gap-12 items-start">
            {/* Gallery Column */}
            <div className="lg:col-span-6 xl:col-span-7 lg:sticky lg:top-28">
              <ProductGallery
                images={product.images}
                productName={product.name}
                discountPercent={discountPercent}
              />
            </div>

            {/* Product Information Column */}
            <div className="lg:col-span-6 xl:col-span-5 flex flex-col gap-2.5 sm:gap-5">
              {/* Category + Mobile Stock + Quick Actions */}
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 min-w-0">
                  {product.category && (
                    <span className="inline-flex items-center rounded-full bg-gold-500/10 border border-gold-400/20 px-2.5 py-0.5 sm:px-3 sm:py-1 text-[11px] sm:text-xs font-DanaMedium text-gold-400 truncate">
                      {product.category}
                    </span>
                  )}

                  {hasStockField && (
                    <div className="flex sm:hidden items-center gap-1.5 text-[11px] shrink-0">
                      <span
                        className={`inline-block h-1.5 w-1.5 rounded-full ${
                          isOutOfStock ? 'bg-rose-500' : 'bg-emerald-400'
                        }`}
                        aria-hidden="true"
                      />
                      <span
                        className={
                          isOutOfStock ? 'text-rose-400' : 'text-emerald-400'
                        }
                      >
                        {isOutOfStock ? 'ناموجود' : 'موجود'}
                      </span>
                    </div>
                  )}
                </div>

                <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={handleToggleFavorite}
                    aria-label={
                      isFavorite ? 'حذف از علاقه‌مندی‌ها' : 'افزودن به علاقه‌مندی‌ها'
                    }
                    aria-pressed={isFavorite}
                    className={`inline-flex h-8 w-8 sm:h-9 sm:w-9 items-center justify-center rounded-full border transition-colors touch-manipulation focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-400/60 ${
                      isFavorite
                        ? 'bg-rose-500/15 border-rose-400/40 text-rose-400'
                        : 'bg-navy-900/70 border-white/[0.06] sm:border-white/[0.08] text-slate-400 hover:text-white hover:border-white/20'
                    }`}
                  >
                    <Heart
                      className={`w-3.5 h-3.5 sm:w-4 sm:h-4 ${isFavorite ? 'fill-current' : ''}`}
                      aria-hidden="true"
                    />
                  </button>

                  <button
                    type="button"
                    onClick={handleShare}
                    aria-label="اشتراک‌گذاری محصول"
                    className="inline-flex h-8 w-8 sm:h-9 sm:w-9 items-center justify-center rounded-full bg-navy-900/70 border border-white/[0.06] sm:border-white/[0.08] text-slate-400 hover:text-white hover:border-white/20 transition-colors touch-manipulation focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-400/60"
                  >
                    <Share2 className="w-3.5 h-3.5 sm:w-4 sm:h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>

              {/* Product Title & Desktop Stock Badge */}
              <div className="space-y-1.5 sm:space-y-2">
                <h1 className="text-[17px] sm:text-2xl lg:text-[26px] xl:text-[28px] font-DanaDemiBold text-white leading-snug line-clamp-2 sm:line-clamp-none">
                  {product.name}
                </h1>

                {hasStockField && (
                  <div className="hidden sm:flex items-center gap-2 text-sm">
                    <span
                      className={`inline-block h-2 w-2 rounded-full ${
                        isOutOfStock ? 'bg-rose-500' : 'bg-emerald-400'
                      }`}
                      aria-hidden="true"
                    />
                    <span
                      className={
                        isOutOfStock ? 'text-rose-400' : 'text-emerald-400'
                      }
                    >
                      {isOutOfStock
                        ? 'ناموجود در انبار'
                        : `موجود در انبار (${Number(product.stock).toLocaleString('fa-IR')} عدد)`}
                    </span>
                  </div>
                )}
              </div>

              {/* Price Section */}
              <div className="rounded-xl sm:rounded-2xl bg-navy-900/45 sm:bg-navy-900/70 sm:border sm:border-white/[0.07] px-3 py-2 sm:p-5">
                <div className="flex sm:flex-col items-center sm:items-stretch justify-between gap-2 sm:gap-2">
                  <div className="flex items-baseline gap-1.5 sm:gap-2 sm:order-2">
                    <span className="text-xl sm:text-3xl font-DanaDemiBold text-gold-400 tracking-tight">
                      {formatPrice(finalPrice)}
                    </span>
                    <span className="text-xs sm:text-base text-slate-300 font-DanaMedium">
                      تومان
                    </span>
                  </div>

                  {discountActive && (
                    <div className="flex items-center gap-2 sm:justify-between sm:order-1">
                      <span className="text-xs sm:text-base text-slate-400 line-through">
                        {formatPrice(originalPrice)}
                        <span className="hidden sm:inline"> تومان</span>
                      </span>
                      <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 px-2 py-0.5 sm:px-2.5 text-[11px] sm:text-xs font-DanaDemiBold text-emerald-400">
                        <Sparkles className="w-2.5 h-2.5 sm:w-3 sm:h-3" aria-hidden="true" />
                        {discountPercent.toLocaleString('fa-IR')}٪
                        <span className="hidden sm:inline"> تخفیف</span>
                      </span>
                    </div>
                  )}
                </div>

                {discountActive && (
                  <p className="hidden sm:block text-xs text-slate-400 mt-2">
                    سود شما از این خرید:{' '}
                    <span className="text-emerald-400 font-DanaMedium">
                      {formatPrice(savingsAmount)} تومان
                    </span>
                  </p>
                )}
              </div>

              {/* Variant Selection (Color) */}
              {colorsArray.length > 0 && (
                <ColorSelector
                  colors={colorsArray}
                  selectedColor={selectedColor}
                  onSelectColor={setSelectedColor}
                />
              )}

              {/* Short Description */}
              <div className="space-y-1 sm:space-y-2">
                <h2 className="hidden sm:block text-sm font-DanaDemiBold text-slate-200">
                  توضیحات محصول
                </h2>
                <p
                  className={`text-xs sm:text-[15px] text-slate-400 leading-5 sm:leading-7 ${
                    !isDescriptionExpanded && isLongDescription
                      ? 'line-clamp-2 sm:line-clamp-none'
                      : ''
                  }`}
                >
                  {descriptionText}
                </p>
                {isLongDescription && (
                  <button
                    type="button"
                    onClick={() => setIsDescriptionExpanded((prev) => !prev)}
                    className="sm:hidden text-[11px] font-DanaMedium text-gold-400 hover:text-gold-300 transition-colors"
                  >
                    {isDescriptionExpanded ? 'بستن توضیحات' : 'مشاهده بیشتر'}
                  </button>
                )}
              </div>

              {/* Purchase Controls: [ Quantity Selector ] [ Add to Cart Button ] */}
              <div
                ref={primaryCtaRef}
                className="flex flex-row items-center gap-2.5 sm:gap-3 pt-1 sm:pt-2"
              >
                <div className="w-[29%] sm:w-auto shrink-0">
                  <QuantitySelector
                    quantity={quantity}
                    onChange={setQuantity}
                    max={maxQuantity}
                    disabled={addingToCart || isOutOfStock}
                    className="w-full sm:w-auto"
                  />
                </div>

                <button
                  type="button"
                  onClick={handleAddToCart}
                  disabled={addingToCart || isOutOfStock}
                  aria-label={
                    isOutOfStock
                      ? 'محصول ناموجود است'
                      : 'افزودن محصول به سبد خرید'
                  }
                  className={`flex-1 inline-flex items-center justify-center gap-2 rounded-xl px-3 sm:px-6 py-2.5 sm:py-3.5 min-h-[44px] sm:min-h-[52px] text-[13px] sm:text-base font-DanaDemiBold whitespace-nowrap transition-all duration-200 touch-manipulation focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-300 ${
                    isOutOfStock
                      ? 'bg-navy-800 text-slate-500 border border-white/10 cursor-not-allowed'
                      : addedSuccess
                        ? 'bg-emerald-500 text-navy-950'
                        : 'bg-gold-500 hover:bg-gold-400 active:scale-[0.98] text-navy-950'
                  } disabled:opacity-70`}
                >
                  {addingToCart ? (
                    <>
                      <Loader2 className="w-4 h-4 sm:w-5 sm:h-5 animate-spin shrink-0" aria-hidden="true" />
                      <span>در حال افزودن...</span>
                    </>
                  ) : addedSuccess ? (
                    <>
                      <Check className="w-4 h-4 sm:w-5 sm:h-5 shrink-0" strokeWidth={2.5} aria-hidden="true" />
                      <span className="sm:hidden">اضافه شد</span>
                      <span className="hidden sm:inline">به سبد خرید اضافه شد</span>
                    </>
                  ) : isOutOfStock ? (
                    <span>ناموجود</span>
                  ) : (
                    <>
                      <ShoppingBag className="w-4 h-4 sm:w-5 sm:h-5 shrink-0" strokeWidth={2} aria-hidden="true" />
                      <span className="sm:hidden">افزودن به سبد</span>
                      <span className="hidden sm:inline">افزودن به سبد خرید</span>
                    </>
                  )}
                </button>
              </div>

              {/* Compact Trust Indicators */}
              <TrustIndicators />
            </div>
          </div>
        </div>
      </main>

      {/* Mobile Sticky Purchase Bar (positioned cleanly above MobileBottomNav) */}
      {showMobileStickyBar && (
        <div
          dir="rtl"
          className="md:hidden fixed inset-x-3 z-30 rounded-xl bg-navy-900/95 backdrop-blur-md border border-white/10 px-3.5 py-2 shadow-[0_8px_24px_rgba(0,0,0,0.45)] flex items-center justify-between gap-3"
          style={{
            bottom:
              'calc(var(--mobile-bottom-nav-height, 48px) + var(--mobile-bottom-nav-offset, 10px) + env(safe-area-inset-bottom, 0px) + 8px)',
          }}
        >
          <div className="min-w-0">
            <div className="text-base font-DanaDemiBold text-gold-400 leading-tight">
              {formatPrice(finalPrice)}{' '}
              <span className="text-xs font-DanaMedium text-slate-300">تومان</span>
            </div>
            {discountActive && (
              <div className="text-[11px] text-slate-400 line-through leading-tight">
                {formatPrice(originalPrice)} تومان
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={handleAddToCart}
            disabled={addingToCart || isOutOfStock}
            className={`shrink-0 inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 min-h-[44px] text-xs font-DanaDemiBold transition-all touch-manipulation ${
              isOutOfStock
                ? 'bg-navy-800 text-slate-500 cursor-not-allowed'
                : addedSuccess
                  ? 'bg-emerald-500 text-navy-950'
                  : 'bg-gold-500 active:scale-95 text-navy-950'
            }`}
          >
            {addingToCart ? (
              <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
            ) : addedSuccess ? (
              <>
                <Check className="w-4 h-4" strokeWidth={2.5} aria-hidden="true" />
                <span>اضافه شد</span>
              </>
            ) : isOutOfStock ? (
              <span>ناموجود</span>
            ) : (
              <>
                <ShoppingBag className="w-4 h-4" aria-hidden="true" />
                <span>افزودن به سبد</span>
              </>
            )}
          </button>
        </div>
      )}

      <Footer />
    </>
  );
}
