'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Heart, ShoppingBag, Loader2 } from 'lucide-react';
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

const getImageUrl = (imagePath?: string | null): string | undefined => {
  if (!imagePath) return undefined;
  return imagePath.startsWith('./') ? imagePath.substring(1) : imagePath;
};

interface ProductCardProps {
  product: Product;
  onNotify?: (message: string, type: ToastType) => void;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, onNotify }) => {
  const router = useRouter();
  const [isFavorite, setIsFavorite] = useState(false);
  const [adding, setAdding] = useState(false);

  useEffect(() => {
    setIsFavorite(readFavorites().includes(product.id));
    const syncFavorites = () => {
      setIsFavorite(readFavorites().includes(product.id));
    };
    window.addEventListener('favoritesUpdated', syncFavorites);
    return () => window.removeEventListener('favoritesUpdated', syncFavorites);
  }, [product.id]);

  const hasDiscount = product.id % 2 === 1;
  const originalPrice = hasDiscount
    ? Math.floor(product.price / 0.85)
    : product.price;
  const discountPercent = hasDiscount
    ? Math.round((1 - product.price / originalPrice) * 100)
    : 0;

  const firstColor = product.colors
    ? product.colors.split(',')[0]?.trim()
    : '';
  const shortAttribute =
    product.category && firstColor
      ? `${product.category} • ${firstColor}`
      : product.category || firstColor || '';

  const handleCardClick = () => {
    router.push(`/product/${product.id}`);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      handleCardClick();
    }
  };

  const handleToggleFavorite = (e: React.MouseEvent) => {
    e.stopPropagation();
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
  };

  const handleAddToCart = async (e: React.MouseEvent) => {
    e.stopPropagation();
    if (adding) return;

    try {
      const authenticated = await isAuthenticated();
      if (!authenticated) {
        onNotify?.('لطفا ابتدا وارد حساب کاربری خود شوید', 'warning');
        setTimeout(() => router.push('/register'), 1200);
        return;
      }

      setAdding(true);
      await addToCart(product.id, 1, firstColor || null);
      onNotify?.(`${product.name} به سبد خرید اضافه شد`, 'success');
    } catch {
      onNotify?.('خطا در افزودن محصول به سبد خرید', 'error');
    } finally {
      setAdding(false);
    }
  };

  return (
    <article
      dir="rtl"
      role="button"
      tabIndex={0}
      onClick={handleCardClick}
      onKeyDown={handleKeyDown}
      className="group flex h-full min-w-0 cursor-pointer flex-col overflow-hidden rounded-2xl border border-white/[0.08] bg-[#17263A] transition-all duration-200 hover:border-[#FFC83D]/40 hover:shadow-[0_12px_28px_-8px_rgba(0,0,0,0.45)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFC83D]"
    >
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#F4F6FA] p-2.5 sm:p-3.5 md:p-4">
        <img
          src={getImageUrl(product.images) || `https://placehold.co/400x300/F4F6FA/17263A?text=${encodeURIComponent(product.name || 'Product')}`}
          alt={product.name}
          loading="lazy"
          className="h-full w-full object-contain transition-transform duration-300 ease-out md:group-hover:scale-105"
          onError={(e) => {
            e.currentTarget.src = `https://placehold.co/400x300/F4F6FA/17263A?text=${encodeURIComponent(
              product.name || 'Product'
            )}`;
          }}
        />

        {hasDiscount && discountPercent > 0 && (
          <span className="absolute right-2 top-2 rounded-lg bg-[#FFC83D] px-1.5 py-0.5 text-[10px] font-bold text-[#0B1220] shadow-sm sm:right-2.5 sm:top-2.5 sm:px-2 sm:text-[11px]">
            {discountPercent.toLocaleString('fa-IR')}٪ تخفیف
          </span>
        )}

        <button
          type="button"
          onClick={handleToggleFavorite}
          aria-label={isFavorite ? 'حذف از علاقه‌مندی‌ها' : 'افزودن به علاقه‌مندی‌ها'}
          aria-pressed={isFavorite}
          className={`absolute left-2 top-2 flex h-7 w-7 items-center justify-center rounded-full border transition-all duration-150 sm:left-2.5 sm:top-2.5 sm:h-8 sm:w-8 ${
            isFavorite
              ? 'border-red-500/20 bg-red-500 text-white shadow-sm'
              : 'border-slate-200 bg-white/90 text-slate-600 hover:border-slate-300 hover:text-red-500'
          }`}
        >
          <Heart className="h-3.5 w-3.5 sm:h-4 sm:w-4" strokeWidth={1.85} fill={isFavorite ? 'currentColor' : 'none'} />
        </button>
      </div>

      <div className="flex flex-1 flex-col justify-between p-2.5 text-right sm:p-3.5 md:p-4">
        <div>
          <h3 className="line-clamp-2 min-h-[2.25rem] text-xs font-semibold leading-[1.125rem] text-white transition-colors group-hover:text-[#FFC83D] sm:min-h-[2.75rem] sm:text-sm sm:leading-[1.375rem]">
            {product.name}
          </h3>

          {shortAttribute && (
            <p className="mt-1 truncate text-[10px] text-slate-400 sm:text-xs">
              {shortAttribute}
            </p>
          )}
        </div>

        <div className="mt-2.5 flex items-end justify-between gap-1.5 border-t border-white/[0.06] pt-2.5 sm:mt-3 sm:gap-2 sm:pt-3">
          <div className="min-w-0 flex-1">
            {hasDiscount && (
              <div className="mb-0.5 flex items-center gap-1">
                <span className="truncate text-[10px] text-slate-400 line-through sm:text-xs">
                  {formatPrice(originalPrice)}
                </span>
              </div>
            )}
            <div className="flex flex-wrap items-baseline gap-x-1">
              <span className="text-[13px] font-bold leading-tight text-white sm:text-base">
                {formatPrice(product.price)}
              </span>
              <span className="text-[9px] font-medium text-slate-400 sm:text-[11px]">
                تومان
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={handleAddToCart}
            disabled={adding}
            aria-label={`افزودن ${product.name} به سبد خرید`}
            className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-xl bg-[#FFC83D] text-[#0B1220] transition-all duration-150 hover:bg-[#fbd679] active:scale-95 disabled:opacity-60 sm:h-9 sm:w-auto sm:gap-1.5 sm:px-3"
          >
            {adding ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <ShoppingBag className="h-4 w-4" strokeWidth={2} />
            )}
            <span className="hidden text-xs font-semibold sm:inline">افزودن</span>
          </button>
        </div>
      </div>
    </article>
  );
};

export default ProductCard;
