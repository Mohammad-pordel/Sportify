'use client';

import React, { useEffect, useState, useMemo, useRef, useCallback } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import ProductCard from '@/components/home/ProductCard';
import ProductsSkeleton from '@/components/products/ProductsSkeleton';
import FilterPanel, { type FilterCategoryOption } from '@/components/products/FilterPanel';
import Toast from '@/components/toastify/Toast';
import { getAllProducts } from '@/services/api';
import type { Product, ToastType } from '@/types';
import {
  LayoutGrid,
  CircleDot,
  Shirt,
  Waves,
  Zap,
  Dumbbell,
  SlidersHorizontal,
  ArrowUpDown,
  ChevronLeft,
  ChevronRight,
  Loader2,
  X,
  SearchX,
  AlertTriangle,
} from 'lucide-react';

const CATEGORIES: FilterCategoryOption[] = [
  { id: 'all', name: 'همه محصولات', Icon: LayoutGrid },
  { id: 'توپ', name: 'توپ', Icon: CircleDot },
  { id: 'پوشاک', name: 'پوشاک', Icon: Shirt },
  { id: 'مایو', name: 'مایو', Icon: Waves },
  { id: 'اسکوتر', name: 'اسکوتر', Icon: Zap },
  { id: 'بدنسازی', name: 'بدنسازی', Icon: Dumbbell },
];

const SORT_OPTIONS = [
  { id: 'default', label: 'پیش‌فرض' },
  { id: 'newest', label: 'جدیدترین' },
  { id: 'price-asc', label: 'ارزان‌ترین' },
  { id: 'price-desc', label: 'گران‌ترین' },
  { id: 'discount', label: 'پرتخفیف‌ترین' },
];

const PRODUCTS_PER_PAGE = 12;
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

interface ProductsClientProps {
  initialProducts: Product[];
}

export default function ProductsClient({ initialProducts }: ProductsClientProps) {
  const searchParams = useSearchParams();
  const router = useRouter();
  const gridRef = useRef<HTMLDivElement>(null);

  const [allProducts, setAllProducts] = useState<Product[]>(initialProducts);
  const [loading, setLoading] = useState(initialProducts.length === 0);
  const [error, setError] = useState<string | null>(null);

  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [minPrice, setMinPrice] = useState<number | ''>('');
  const [maxPrice, setMaxPrice] = useState<number | ''>('');
  const [onlyDiscounted, setOnlyDiscounted] = useState(false);
  const [onlyFavorites, setOnlyFavorites] = useState(false);
  const [favoriteIds, setFavoriteIds] = useState<number[]>([]);
  const [sortBy, setSortBy] = useState('default');
  const [currentPage, setCurrentPage] = useState(1);

  const [isFilterDrawerOpen, setIsFilterDrawerOpen] = useState(false);
  const [draftFilters, setDraftFilters] = useState<{
    category: string;
    minPrice: number | '';
    maxPrice: number | '';
    onlyDiscounted: boolean;
    onlyFavorites: boolean;
  }>({
    category: 'all',
    minPrice: '',
    maxPrice: '',
    onlyDiscounted: false,
    onlyFavorites: false,
  });

  const [toast, setToast] = useState<{ show: boolean; message: string; type: ToastType }>({
    show: false,
    message: '',
    type: 'success',
  });

  const showToast = useCallback((message: string, type: ToastType = 'success') => {
    setToast({ show: true, message, type });
  }, []);

  const hideToast = useCallback(() => {
    setToast((prev) => ({ ...prev, show: false }));
  }, []);

  useEffect(() => {
    const categoryParam = searchParams.get('category');
    const searchParam = searchParams.get('search') || '';
    const discountParam = searchParams.get('discount') === 'true';
    const favoritesParam = searchParams.get('favorites') === 'true';

    if (categoryParam && CATEGORIES.some((cat) => cat.id === categoryParam)) {
      setSelectedCategory(categoryParam);
    } else if (categoryParam) {
      router.replace('/products');
    } else {
      setSelectedCategory('all');
    }

    setSearchTerm(searchParam);
    if (searchParams.has('discount')) {
      setOnlyDiscounted(discountParam);
    }
    if (searchParams.has('favorites')) {
      setOnlyFavorites(favoritesParam);
    }
  }, [searchParams, router]);

  useEffect(() => {
    const syncFavorites = () => {
      setFavoriteIds(readFavorites());
    };
    syncFavorites();
    window.addEventListener('favoritesUpdated', syncFavorites);
    return () => window.removeEventListener('favoritesUpdated', syncFavorites);
  }, []);

  useEffect(() => {
    if (initialProducts.length > 0) return;

    const fetchProducts = async () => {
      setLoading(true);
      setError(null);
      try {
        const products = await getAllProducts();
        setAllProducts(products || []);
      } catch (err) {
        console.error('خطا در دریافت محصولات:', err);
        setError('مشکلی در ارتباط با سرور پیش آمده است.');
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, [initialProducts]);

  useEffect(() => {
    document.body.style.overflow = isFilterDrawerOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [isFilterDrawerOpen]);

  const categoryFilteredProducts = useMemo(() => {
    if (selectedCategory === 'all') return allProducts;
    return allProducts.filter((p) => p.category === selectedCategory);
  }, [allProducts, selectedCategory]);

  const priceBounds = useMemo(() => {
    if (!categoryFilteredProducts.length) return { min: 0, max: 0 };
    const prices = categoryFilteredProducts.map((p) => Number(p.price) || 0);
    return {
      min: Math.min(...prices),
      max: Math.max(...prices),
    };
  }, [categoryFilteredProducts]);

  const filteredProducts = useMemo(() => {
    let list = [...categoryFilteredProducts];

    const trimmedSearch = searchTerm.trim().toLowerCase();
    if (trimmedSearch) {
      list = list.filter(
        (p) =>
          p.name?.toLowerCase().includes(trimmedSearch) ||
          p.category?.toLowerCase().includes(trimmedSearch)
      );
    }

    if (onlyDiscounted) {
      list = list.filter((p) => p.id % 2 === 1);
    }

    if (onlyFavorites) {
      list = list.filter((p) => favoriteIds.includes(p.id));
    }

    if (minPrice !== '' && !Number.isNaN(Number(minPrice))) {
      list = list.filter((p) => Number(p.price) >= Number(minPrice));
    }

    if (maxPrice !== '' && !Number.isNaN(Number(maxPrice))) {
      list = list.filter((p) => Number(p.price) <= Number(maxPrice));
    }

    switch (sortBy) {
      case 'newest':
        list.sort((a, b) => b.id - a.id);
        break;
      case 'price-asc':
        list.sort((a, b) => Number(a.price) - Number(b.price));
        break;
      case 'price-desc':
        list.sort((a, b) => Number(b.price) - Number(a.price));
        break;
      case 'discount':
        list.sort((a, b) => (b.id % 2) - (a.id % 2) || b.id - a.id);
        break;
      default:
        break;
    }

    return list;
  }, [categoryFilteredProducts, searchTerm, onlyDiscounted, onlyFavorites, favoriteIds, minPrice, maxPrice, sortBy]);

  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm, onlyDiscounted, onlyFavorites, minPrice, maxPrice, sortBy, selectedCategory]);

  const updateUrlParams = (updater: (params: URLSearchParams) => void) => {
    const nextParams = new URLSearchParams(searchParams.toString());
    updater(nextParams);
    const qs = nextParams.toString();
    router.replace(`/products${qs ? `?${qs}` : ''}`);
  };

  const handleCategoryChange = (categoryId: string) => {
    setSelectedCategory(categoryId);
    updateUrlParams((params) => {
      if (categoryId !== 'all') {
        params.set('category', categoryId);
      } else {
        params.delete('category');
      }
    });
  };

  const clearSearch = () => {
    setSearchTerm('');
    if (searchParams.has('search')) {
      updateUrlParams((params) => params.delete('search'));
    }
  };

  const handleToggleDiscounted = () => {
    const next = !onlyDiscounted;
    setOnlyDiscounted(next);
    updateUrlParams((params) => {
      if (next) {
        params.set('discount', 'true');
      } else {
        params.delete('discount');
      }
    });
  };

  const handleToggleFavorites = () => {
    const next = !onlyFavorites;
    setOnlyFavorites(next);
    updateUrlParams((params) => {
      if (next) {
        params.set('favorites', 'true');
      } else {
        params.delete('favorites');
      }
    });
  };

  const handleResetFilters = () => {
    setSelectedCategory('all');
    setSearchTerm('');
    setMinPrice('');
    setMaxPrice('');
    setOnlyDiscounted(false);
    setOnlyFavorites(false);
    setSortBy('default');
    router.replace('/products');
  };

  const openFilterDrawer = () => {
    setDraftFilters({
      category: selectedCategory,
      minPrice,
      maxPrice,
      onlyDiscounted,
      onlyFavorites,
    });
    setIsFilterDrawerOpen(true);
  };

  const applyDraftFilters = () => {
    setMinPrice(draftFilters.minPrice);
    setMaxPrice(draftFilters.maxPrice);
    setOnlyDiscounted(draftFilters.onlyDiscounted);
    setOnlyFavorites(draftFilters.onlyFavorites);
    setSelectedCategory(draftFilters.category);

    updateUrlParams((params) => {
      if (draftFilters.category !== 'all') {
        params.set('category', draftFilters.category);
      } else {
        params.delete('category');
      }
      if (draftFilters.onlyDiscounted) {
        params.set('discount', 'true');
      } else {
        params.delete('discount');
      }
      if (draftFilters.onlyFavorites) {
        params.set('favorites', 'true');
      } else {
        params.delete('favorites');
      }
    });
    setIsFilterDrawerOpen(false);
  };

  const resetDraftFilters = () => {
    setDraftFilters({
      category: 'all',
      minPrice: '',
      maxPrice: '',
      onlyDiscounted: false,
      onlyFavorites: false,
    });
  };

  const activeFilterCount =
    (selectedCategory !== 'all' ? 1 : 0) +
    (minPrice !== '' || maxPrice !== '' ? 1 : 0) +
    (onlyDiscounted ? 1 : 0) +
    (onlyFavorites ? 1 : 0) +
    (searchTerm.trim() !== '' ? 1 : 0);

  const hasActiveFilters = activeFilterCount > 0;

  const totalPages = Math.ceil(filteredProducts.length / PRODUCTS_PER_PAGE);
  const indexOfLastProduct = currentPage * PRODUCTS_PER_PAGE;
  const indexOfFirstProduct = indexOfLastProduct - PRODUCTS_PER_PAGE;
  const currentProducts = filteredProducts.slice(indexOfFirstProduct, indexOfLastProduct);

  const paginate = (pageNumber: number) => {
    setCurrentPage(pageNumber);
    if (gridRef.current) {
      const y = gridRef.current.getBoundingClientRect().top + window.scrollY - 100;
      window.scrollTo({ top: Math.max(0, y), behavior: 'smooth' });
    }
  };

  const selectedCategoryName =
    CATEGORIES.find((c) => c.id === selectedCategory)?.name || 'همه محصولات';

  return (
    <div dir="rtl" className="flex min-h-screen flex-col bg-[#0B1220] text-white">
      <Header />

      <main className="vs-mobile-nav-clearance flex-1 pt-[72px] md:pt-24 md:pb-16">
        <div className="mx-auto w-full max-w-[1440px] px-3 sm:px-6 lg:px-8">
          <section className="mb-3.5 md:mb-5 border-b border-white/[0.08] pb-3 md:pb-4">
            <div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <h1 className="text-xl font-extrabold tracking-tight text-white sm:text-3xl">
                  {selectedCategory === 'all' ? (
                    <>
                      محصولات <span className="text-[#FFC83D]">ورزشی</span>
                    </>
                  ) : (
                    <span className="text-[#FFC83D]">{selectedCategoryName}</span>
                  )}
                </h1>
              </div>
              <p className="max-w-md text-xs leading-relaxed text-slate-400 sm:text-sm">
                {selectedCategory === 'all'
                  ? 'انتخابی حرفه‌ای از پوشاک و تجهیزات ورزشی با تضمین کیفیت'
                  : `جدیدترین و باکیفیت‌ترین محصولات دسته ${selectedCategoryName}`}
              </p>
            </div>
          </section>

          <nav aria-label="دسته‌بندی محصولات" className="mb-3.5 md:mb-5">
            <div className="no-scrollbar flex flex-nowrap items-center gap-2 overflow-x-auto pb-1">
              {CATEGORIES.map(({ id, name, Icon }) => {
                const isActive = selectedCategory === id;
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => handleCategoryChange(id)}
                    aria-pressed={isActive}
                    className={`inline-flex min-h-[38px] flex-shrink-0 items-center gap-1.5 whitespace-nowrap rounded-xl px-3.5 py-2 text-xs font-medium transition-all duration-150 sm:px-4 sm:py-2.5 sm:text-sm ${
                      isActive
                        ? 'bg-[#FFC83D] font-semibold text-[#0B1220]'
                        : 'border border-white/[0.08] bg-[#17263A] text-slate-300 hover:border-white/20 hover:text-white'
                    }`}
                  >
                    {Icon && (
                      <Icon
                        className={`h-3.5 w-3.5 sm:h-4 sm:w-4 ${
                          isActive ? 'text-[#0B1220]' : 'text-slate-400'
                        }`}
                        strokeWidth={1.85}
                      />
                    )}
                    <span>{name}</span>
                  </button>
                );
              })}
            </div>
          </nav>

          <div className="flex flex-col items-start gap-6 lg:flex-row lg:gap-7">
            <aside className="hidden w-64 flex-shrink-0 rounded-2xl border border-white/[0.08] bg-[#17263A] p-5 lg:sticky lg:top-24 lg:block xl:w-72">
              <FilterPanel
                categories={CATEGORIES}
                selectedCategory={selectedCategory}
                onSelectCategory={handleCategoryChange}
                minPrice={minPrice}
                maxPrice={maxPrice}
                priceBounds={priceBounds}
                onPriceChange={({ min, max }) => {
                  setMinPrice(min);
                  setMaxPrice(max);
                }}
                onlyDiscounted={onlyDiscounted}
                onToggleDiscounted={handleToggleDiscounted}
                onlyFavorites={onlyFavorites}
                onToggleFavorites={handleToggleFavorites}
                onReset={handleResetFilters}
                hasActiveFilters={hasActiveFilters}
              />
            </aside>

            <div ref={gridRef} className="min-w-0 w-full flex-1">
              <div className="mb-4 flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-white/[0.08] bg-[#17263A] px-3 py-2.5 sm:px-4 sm:py-3">
                <div className="flex items-center gap-1.5 text-xs sm:text-sm">
                  <span className="font-bold text-[#FFC83D]">
                    {filteredProducts.length.toLocaleString('fa-IR')}
                  </span>
                  <span className="text-slate-300">محصول</span>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={openFilterDrawer}
                    className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl border border-white/[0.1] bg-[#0B1220]/70 px-3 py-1.5 text-xs font-medium text-white transition-colors hover:border-[#FFC83D]/50 lg:hidden"
                  >
                    <SlidersHorizontal className="h-3.5 w-3.5 text-[#FFC83D]" />
                    <span>فیلتر</span>
                    {activeFilterCount > 0 && (
                      <span className="flex h-4 min-w-[16px] items-center justify-center rounded-full bg-[#FFC83D] px-1 text-[10px] font-bold text-[#0B1220]">
                        {activeFilterCount.toLocaleString('fa-IR')}
                      </span>
                    )}
                  </button>

                  <div className="relative flex items-center">
                    <ArrowUpDown
                      className="pointer-events-none absolute right-2.5 h-3.5 w-3.5 text-slate-400"
                      strokeWidth={1.8}
                    />
                    <select
                      aria-label="مرتب‌سازی محصولات"
                      value={sortBy}
                      onChange={(e) => setSortBy(e.target.value)}
                      className="min-h-[38px] appearance-none rounded-xl border border-white/[0.1] bg-[#0B1220]/70 py-1.5 pr-8 pl-3 text-xs font-medium text-white transition-colors focus:border-[#FFC83D]/60 focus:outline-none sm:text-sm"
                    >
                      {SORT_OPTIONS.map((opt) => (
                        <option key={opt.id} value={opt.id} className="bg-[#17263A] text-white">
                          {opt.label}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>

              {hasActiveFilters && (
                <div className="mb-4 flex flex-wrap items-center gap-2">
                  {selectedCategory !== 'all' && (
                    <button
                      type="button"
                      onClick={() => handleCategoryChange('all')}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-white/[0.1] bg-[#17263A] px-2.5 py-1 text-xs text-slate-200 hover:border-[#FFC83D]/40"
                    >
                      <span>دسته: {selectedCategoryName}</span>
                      <X className="h-3 w-3 text-slate-400" />
                    </button>
                  )}

                  {searchTerm.trim() !== '' && (
                    <button
                      type="button"
                      onClick={clearSearch}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-white/[0.1] bg-[#17263A] px-2.5 py-1 text-xs text-slate-200 hover:border-[#FFC83D]/40"
                    >
                      <span>جستجو: «{searchTerm.trim()}»</span>
                      <X className="h-3 w-3 text-slate-400" />
                    </button>
                  )}

                  {(minPrice !== '' || maxPrice !== '') && (
                    <button
                      type="button"
                      onClick={() => {
                        setMinPrice('');
                        setMaxPrice('');
                      }}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-white/[0.1] bg-[#17263A] px-2.5 py-1 text-xs text-slate-200 hover:border-[#FFC83D]/40"
                    >
                      <span>
                        قیمت:{' '}
                        {minPrice !== '' ? Number(minPrice).toLocaleString('fa-IR') : '۰'} تا{' '}
                        {maxPrice !== '' ? Number(maxPrice).toLocaleString('fa-IR') : 'نامحدود'}
                      </span>
                      <X className="h-3 w-3 text-slate-400" />
                    </button>
                  )}

                  {onlyDiscounted && (
                    <button
                      type="button"
                      onClick={handleToggleDiscounted}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-[#FFC83D]/40 bg-[#FFC83D]/10 px-2.5 py-1 text-xs text-[#FFC83D]"
                    >
                      <span>فقط تخفیف‌دار</span>
                      <X className="h-3 w-3" />
                    </button>
                  )}

                  {onlyFavorites && (
                    <button
                      type="button"
                      onClick={handleToggleFavorites}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-[#FFC83D]/40 bg-[#FFC83D]/10 px-2.5 py-1 text-xs text-[#FFC83D]"
                    >
                      <span>فقط پسندیده‌ها</span>
                      <X className="h-3 w-3" />
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={handleResetFilters}
                    className="text-xs font-medium text-slate-400 underline-offset-4 hover:text-[#FFC83D] hover:underline"
                  >
                    پاک کردن همه
                  </button>
                </div>
              )}

              {loading ? (
                <ProductsSkeleton count={8} />
              ) : error ? (
                <div className="flex min-h-[320px] flex-col items-center justify-center rounded-2xl border border-white/[0.08] bg-[#17263A] px-4 py-14 text-center">
                  <AlertTriangle className="mb-3 h-10 w-10 text-[#FFC83D]" />
                  <p className="mb-5 text-sm text-slate-200 sm:text-base">{error}</p>
                  <button
                    type="button"
                    onClick={() => window.location.reload()}
                    className="rounded-xl bg-[#FFC83D] px-5 py-2.5 text-xs font-semibold text-[#0B1220] transition-colors hover:bg-[#fbd679] sm:text-sm"
                  >
                    تلاش مجدد
                  </button>
                </div>
              ) : filteredProducts.length === 0 ? (
                <div className="flex min-h-[320px] flex-col items-center justify-center rounded-2xl border border-white/[0.08] bg-[#17263A] px-4 py-14 text-center">
                  <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#0B1220] text-[#FFC83D]">
                    <SearchX className="h-7 w-7" />
                  </div>
                  <h3 className="mb-1.5 text-base font-bold text-white sm:text-lg">
                    محصولی یافت نشد
                  </h3>
                  <p className="mb-5 max-w-sm text-xs leading-relaxed text-slate-400 sm:text-sm">
                    {searchTerm.trim()
                      ? `هیچ محصولی با عبارت «${searchTerm.trim()}» پیدا نشد.`
                      : 'با فیلترهای انتخاب‌شده محصولی موجود نیست.'}
                  </p>
                  {hasActiveFilters && (
                    <button
                      type="button"
                      onClick={handleResetFilters}
                      className="rounded-xl bg-[#FFC83D] px-5 py-2 text-xs font-semibold text-[#0B1220] transition-colors hover:bg-[#fbd679]"
                    >
                      پاک کردن فیلترها
                    </button>
                  )}
                </div>
              ) : (
                <>
                  <div className="grid grid-cols-2 gap-2.5 min-[360px]:gap-3 min-[560px]:grid-cols-3 sm:gap-4 lg:grid-cols-3 xl:grid-cols-4 xl:gap-5">
                    {currentProducts.map((product) => (
                      <ProductCard key={product.id} product={product} onNotify={showToast} />
                    ))}
                  </div>

                  {totalPages > 1 && (
                    <nav
                      aria-label="صفحه‌بندی محصولات"
                      className="mt-8 flex items-center justify-center gap-1.5 sm:mt-10 sm:gap-2"
                    >
                      <button
                        type="button"
                        onClick={() => paginate(currentPage - 1)}
                        disabled={currentPage === 1}
                        aria-label="صفحه قبلی"
                        className={`flex h-9 w-9 items-center justify-center rounded-xl border transition-colors ${
                          currentPage === 1
                            ? 'cursor-not-allowed border-white/[0.04] text-slate-600'
                            : 'border-white/[0.08] bg-[#17263A] text-slate-200 hover:border-[#FFC83D]/50 hover:text-white'
                        }`}
                      >
                        <ChevronRight className="h-4 w-4" />
                      </button>

                      <div className="flex items-center gap-1.5">
                        {Array.from({ length: Math.min(totalPages, 5) }, (_, i) => {
                          let pageNum: number;
                          if (totalPages <= 5) {
                            pageNum = i + 1;
                          } else if (currentPage <= 3) {
                            pageNum = i + 1;
                          } else if (currentPage >= totalPages - 2) {
                            pageNum = totalPages - 4 + i;
                          } else {
                            pageNum = currentPage - 2 + i;
                          }

                          const isCurrent = currentPage === pageNum;
                          return (
                            <button
                              key={pageNum}
                              type="button"
                              onClick={() => paginate(pageNum)}
                              aria-current={isCurrent ? 'page' : undefined}
                              className={`h-9 w-9 rounded-xl text-xs font-semibold transition-colors sm:text-sm ${
                                isCurrent
                                  ? 'bg-[#FFC83D] text-[#0B1220]'
                                  : 'border border-white/[0.08] bg-[#17263A] text-slate-300 hover:border-white/20 hover:text-white'
                              }`}
                            >
                              {pageNum.toLocaleString('fa-IR')}
                            </button>
                          );
                        })}
                      </div>

                      <button
                        type="button"
                        onClick={() => paginate(currentPage + 1)}
                        disabled={currentPage === totalPages}
                        aria-label="صفحه بعدی"
                        className={`flex h-9 w-9 items-center justify-center rounded-xl border transition-colors ${
                          currentPage === totalPages
                            ? 'cursor-not-allowed border-white/[0.04] text-slate-600'
                            : 'border-white/[0.08] bg-[#17263A] text-slate-200 hover:border-[#FFC83D]/50 hover:text-white'
                        }`}
                      >
                        <ChevronLeft className="h-4 w-4" />
                      </button>
                    </nav>
                  )}
                </>
              )}
            </div>
          </div>
        </div>
      </main>

      {isFilterDrawerOpen && (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="فیلتر محصولات"
        >
          <div
            className="fixed inset-0 bg-black/65 backdrop-blur-sm"
            onClick={() => setIsFilterDrawerOpen(false)}
          />

          <div
            dir="rtl"
            className="relative z-10 flex max-h-[85vh] w-full flex-col rounded-t-3xl border-t border-white/[0.1] bg-[#17263A] shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-white/[0.08] px-5 py-4">
              <h2 className="text-sm font-bold text-white">فیلتر محصولات</h2>
              <button
                type="button"
                onClick={() => setIsFilterDrawerOpen(false)}
                aria-label="بستن فیلترها"
                className="flex h-8 w-8 items-center justify-center rounded-full bg-[#0B1220]/70 text-slate-300 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-5 py-4">
              <FilterPanel
                compact
                categories={CATEGORIES}
                selectedCategory={draftFilters.category}
                onSelectCategory={(category) =>
                  setDraftFilters((prev) => ({ ...prev, category }))
                }
                minPrice={draftFilters.minPrice}
                maxPrice={draftFilters.maxPrice}
                priceBounds={priceBounds}
                onPriceChange={({ min, max }) =>
                  setDraftFilters((prev) => ({ ...prev, minPrice: min, maxPrice: max }))
                }
                onlyDiscounted={draftFilters.onlyDiscounted}
                onToggleDiscounted={() =>
                  setDraftFilters((prev) => ({
                    ...prev,
                    onlyDiscounted: !prev.onlyDiscounted,
                  }))
                }
                onlyFavorites={draftFilters.onlyFavorites}
                onToggleFavorites={() =>
                  setDraftFilters((prev) => ({
                    ...prev,
                    onlyFavorites: !prev.onlyFavorites,
                  }))
                }
                onReset={resetDraftFilters}
                hasActiveFilters={
                  draftFilters.category !== 'all' ||
                  draftFilters.minPrice !== '' ||
                  draftFilters.maxPrice !== '' ||
                  draftFilters.onlyDiscounted ||
                  draftFilters.onlyFavorites
                }
              />
            </div>

            <div className="flex items-center gap-3 border-t border-white/[0.08] bg-[#132033] px-5 py-3.5 pb-[calc(0.875rem+env(safe-area-inset-bottom,0px))]">
              <button
                type="button"
                onClick={applyDraftFilters}
                className="flex-1 rounded-xl bg-[#FFC83D] py-2.5 text-xs font-bold text-[#0B1220] transition-colors hover:bg-[#fbd679]"
              >
                اعمال فیلترها
              </button>
              <button
                type="button"
                onClick={resetDraftFilters}
                className="rounded-xl border border-white/[0.12] bg-[#0B1220]/60 px-4 py-2.5 text-xs font-medium text-slate-300 hover:text-white"
              >
                بازنشانی
              </button>
            </div>
          </div>
        </div>
      )}

      <Toast
        isVisible={toast.show}
        message={toast.message}
        type={toast.type}
        onClose={hideToast}
      />

      <Footer />
    </div>
  );
}
