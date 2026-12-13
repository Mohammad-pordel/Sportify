'use client';

import React, { useState, useEffect, useRef, useCallback, useMemo } from 'react';
import Link from 'next/link';
import { useRouter, usePathname } from 'next/navigation';
import type { User } from '@supabase/supabase-js';
import {
  Search,
  X,
  House,
  Store,
  Headset,
  ShoppingCart,
  UserRound,
  ChevronDown,
  LogOut,
  ArrowUpLeft,
  Loader2,
} from 'lucide-react';
import supabase, {
  getCurrentUser,
  logout,
  isAuthenticated,
  getCart,
  getAllProducts,
} from '@/services/api';
import type { Product } from '@/types';

const GLASS_STYLE: React.CSSProperties = {
  WebkitBackdropFilter: 'blur(22px) saturate(180%)',
  backdropFilter: 'blur(22px) saturate(180%)',
};

const MENU_ITEMS = [
  { name: 'خانه', path: '/', end: true, Icon: House },
  { name: 'فروشگاه', path: '/products', end: false, Icon: Store },
  { name: 'ارتباط با ما', path: '/about', end: false, Icon: Headset },
];

const formatPrice = (price: number): string => {
  const num = Number(price) || 0;
  return `${num.toLocaleString('fa-IR')} تومان`;
};

interface HeaderProps {
  scrolled?: boolean;
}

const Header: React.FC<HeaderProps> = ({ scrolled: scrolledProp }) => {
  const [internalScrolled, setInternalScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [isAuthenticatedState, setIsAuthenticatedState] = useState(false);
  const [cartCount, setCartCount] = useState(0);
  const [loading, setLoading] = useState(true);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);

  const [searchQuery, setSearchQuery] = useState('');
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchLoading, setSearchLoading] = useState(false);
  const [cachedProducts, setCachedProducts] = useState<Product[] | null>(null);

  const router = useRouter();
  const pathname = usePathname() || '/';
  const isProductsPage = pathname === '/products';
  const userMenuRef = useRef<HTMLDivElement>(null);
  const desktopSearchRef = useRef<HTMLDivElement>(null);
  const mobileSearchRef = useRef<HTMLDivElement>(null);
  const productsPromiseRef = useRef<Promise<Product[]> | null>(null);

  const scrolled = scrolledProp !== undefined ? scrolledProp : internalScrolled;

  useEffect(() => {
    if (scrolledProp !== undefined) return undefined;

    const handleScroll = () => {
      const next = window.scrollY > 24;
      setInternalScrolled((prev) => (prev !== next ? next : prev));
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [scrolledProp]);

  const refreshAuthAndCart = useCallback(async () => {
    try {
      const authStatus = await isAuthenticated();
      setIsAuthenticatedState(authStatus);

      if (authStatus) {
        const [userData, cartData] = await Promise.all([
          getCurrentUser(),
          getCart(),
        ]);
        setUser(userData);
        const count =
          cartData?.itemCount ??
          (cartData?.items || []).reduce(
            (sum, item) => sum + (Number(item.quantity) || 0),
            0
          );
        setCartCount(count);
      } else {
        setUser(null);
        setCartCount(0);
      }
    } catch (error) {
      console.error('Error checking auth:', error);
      setIsAuthenticatedState(false);
      setUser(null);
      setCartCount(0);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refreshAuthAndCart();
  }, [pathname, refreshAuthAndCart]);

  useEffect(() => {
    const handleCartUpdated = () => refreshAuthAndCart();
    window.addEventListener('cartUpdated', handleCartUpdated);

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange(() => {
      refreshAuthAndCart();
    });

    return () => {
      window.removeEventListener('cartUpdated', handleCartUpdated);
      subscription?.unsubscribe();
    };
  }, [refreshAuthAndCart]);

  useEffect(() => {
    setIsMenuOpen(false);
    setIsUserMenuOpen(false);
    setIsSearchOpen(false);

    if (pathname === '/products' && typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      setSearchQuery(params.get('search') || '');
    }
  }, [pathname]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as Node;
      if (userMenuRef.current && !userMenuRef.current.contains(target)) {
        setIsUserMenuOpen(false);
      }
      const inDesktopSearch =
        desktopSearchRef.current && desktopSearchRef.current.contains(target);
      const inMobileSearch =
        mobileSearchRef.current && mobileSearchRef.current.contains(target);
      if (!inDesktopSearch && !inMobileSearch) {
        setIsSearchOpen(false);
      }
    };

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsMenuOpen(false);
        setIsUserMenuOpen(false);
        setIsSearchOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? 'hidden' : 'unset';
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isMenuOpen]);

  const ensureProductsLoaded = useCallback(async () => {
    if (cachedProducts !== null) return cachedProducts;
    if (!productsPromiseRef.current) {
      setSearchLoading(true);
      productsPromiseRef.current = getAllProducts()
        .then((products) => {
          const list = products || [];
          setCachedProducts(list);
          return list;
        })
        .catch((error) => {
          console.error('Error loading products for search:', error);
          setCachedProducts([]);
          return [];
        })
        .finally(() => {
          productsPromiseRef.current = null;
          setSearchLoading(false);
        });
    }
    return productsPromiseRef.current;
  }, [cachedProducts]);

  const searchResults = useMemo(() => {
    const trimmed = searchQuery.trim().toLowerCase();
    if (!trimmed || !cachedProducts) return [];
    return cachedProducts
      .filter(
        (p) =>
          p.name?.toLowerCase().includes(trimmed) ||
          p.category?.toLowerCase().includes(trimmed)
      )
      .slice(0, 6);
  }, [cachedProducts, searchQuery]);

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setSearchQuery(value);
    setIsMenuOpen(false);

    if (isProductsPage) {
      setIsSearchOpen(false);
      const params = new URLSearchParams(window.location.search);
      if (value.trim()) {
        params.set('search', value);
      } else {
        params.delete('search');
      }
      const nextSearch = params.toString();
      router.replace(`/products${nextSearch ? `?${nextSearch}` : ''}`);
      return;
    }

    const hasQuery = Boolean(value.trim());
    setIsSearchOpen(hasQuery);
    if (hasQuery) {
      ensureProductsLoaded();
    }
  };

  const handleSearchFocus = () => {
    if (isProductsPage) {
      setIsSearchOpen(false);
      return;
    }
    ensureProductsLoaded();
    if (searchQuery.trim()) {
      setIsSearchOpen(true);
    }
  };

  const handleClearSearch = () => {
    setSearchQuery('');
    setIsSearchOpen(false);
    if (pathname === '/products') {
      const params = new URLSearchParams(window.location.search);
      if (params.has('search')) {
        params.delete('search');
        const nextSearch = params.toString();
        router.replace(`/products${nextSearch ? `?${nextSearch}` : ''}`);
      }
    }
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = searchQuery.trim();
    setIsSearchOpen(false);
    setIsMenuOpen(false);
    if (isProductsPage) {
      const params = new URLSearchParams(window.location.search);
      if (trimmed) {
        params.set('search', trimmed);
      } else {
        params.delete('search');
      }
      const nextSearch = params.toString();
      router.replace(`/products${nextSearch ? `?${nextSearch}` : ''}`);
      return;
    }
    if (trimmed) {
      router.push(`/products?search=${encodeURIComponent(trimmed)}`);
    } else {
      router.push('/products');
    }
  };

  const handleResultClick = (productId: number) => {
    setIsSearchOpen(false);
    setIsMenuOpen(false);
    router.push(`/product/${productId}`);
  };

  const handleLogout = async () => {
    try {
      await logout();
      setIsAuthenticatedState(false);
      setUser(null);
      setCartCount(0);
      setIsUserMenuOpen(false);
      setIsMenuOpen(false);
      router.push('/');
    } catch (error) {
      console.error('Logout error:', error);
    }
  };

  const getUserDisplayName = () => {
    if (!user) return '';
    const meta = user.user_metadata as { fullname?: string } | undefined;
    return meta?.fullname || user.email?.split('@')[0] || 'کاربر';
  };

  const getAvatarInitial = () => {
    const name = getUserDisplayName();
    return name ? name.charAt(0).toUpperCase() : 'ک';
  };

  const isNavActive = (path: string, end: boolean) =>
    end ? pathname === path : pathname.startsWith(path);

  const renderSearchDropdown = (className = '') => {
    if (isProductsPage || !isSearchOpen || !searchQuery.trim()) return null;

    return (
      <div
        dir="rtl"
        className={`z-50 overflow-hidden rounded-2xl border border-white/75 bg-white/90 shadow-[0_18px_45px_-12px_rgba(13,24,37,0.22),0_4px_14px_rgba(13,24,37,0.08)] ring-1 ring-navy-900/[0.06] ${className}`}
        style={{
          WebkitBackdropFilter: 'blur(24px) saturate(185%)',
          backdropFilter: 'blur(24px) saturate(185%)',
        }}
      >
        {searchLoading || cachedProducts === null ? (
          <div className="flex items-center justify-center gap-2 py-6 text-xs text-navy-600">
            <Loader2 className="h-4 w-4 animate-spin text-amber-500" />
            <span>در حال جستجو...</span>
          </div>
        ) : searchResults.length > 0 ? (
          <>
            <div className="max-h-72 divide-y divide-navy-900/[0.06] overflow-y-auto">
              {searchResults.map((product) => (
                <button
                  key={product.id}
                  type="button"
                  onClick={() => handleResultClick(product.id)}
                  className="flex w-full items-center gap-3 px-3.5 py-2.5 text-right transition-colors hover:bg-navy-900/[0.04]"
                >
                  <img
                    src={product.images || '/images/product/logo.jpg'}
                    alt={product.name}
                    className="h-10 w-10 flex-shrink-0 rounded-xl border border-navy-900/10 bg-white object-cover"
                    onError={(e) => {
                      e.currentTarget.src = 'https://placehold.co/48x48/e8eef5/182c46?text=VS';
                    }}
                  />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-xs font-semibold text-navy-950">
                      {product.name}
                    </p>
                    <div className="mt-0.5 flex items-center gap-2">
                      {product.category && (
                        <span className="rounded-md bg-navy-900/[0.06] px-1.5 py-0.5 text-[10px] text-navy-600">
                          {product.category}
                        </span>
                      )}
                      <span className="text-[11px] font-medium text-amber-600">
                        {formatPrice(product.price)}
                      </span>
                    </div>
                  </div>
                  <ArrowUpLeft className="h-4 w-4 flex-shrink-0 text-navy-400" strokeWidth={1.6} />
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={handleSearchSubmit}
              className="flex w-full items-center justify-between border-t border-navy-900/[0.08] bg-amber-400/15 px-3.5 py-2.5 text-xs font-semibold text-navy-900 transition-colors hover:bg-amber-400/25"
            >
              <span className="truncate">مشاهده همه نتایج برای «{searchQuery.trim()}»</span>
              <ArrowUpLeft className="h-4 w-4 flex-shrink-0 text-amber-600" strokeWidth={1.75} />
            </button>
          </>
        ) : (
          <div className="px-4 py-5 text-center">
            <p className="text-xs font-medium text-navy-700">
              محصولی با عبارت «{searchQuery.trim()}» یافت نشد
            </p>
            <Link
              href="/products"
              onClick={() => setIsSearchOpen(false)}
              className="mt-2 inline-block text-[11px] font-semibold text-amber-600 hover:text-amber-700"
            >
              مشاهده همه محصولات فروشگاه
            </Link>
          </div>
        )}
      </div>
    );
  };

  const glassSurfaceClasses = scrolled
    ? 'border-white/20 bg-[#1B2B40]/90 shadow-[0_14px_38px_-10px_rgba(0,0,0,0.55),0_4px_14px_-2px_rgba(0,0,0,0.3),inset_0_1px_0_rgba(255,255,255,0.16)] md:border-white/75 md:bg-white/85 md:shadow-[0_14px_38px_-10px_rgba(13,24,37,0.18),0_4px_14px_-2px_rgba(13,24,37,0.08),inset_0_1px_0_rgba(255,255,255,0.95)]'
    : 'border-white/15 bg-[#17263A]/75 shadow-[0_10px_30px_-8px_rgba(0,0,0,0.45),0_2px_8px_-2px_rgba(0,0,0,0.25),inset_0_1px_0_rgba(255,255,255,0.12)] md:border-white/60 md:bg-white/75 md:shadow-[0_10px_30px_-8px_rgba(13,24,37,0.13),0_2px_8px_-2px_rgba(13,24,37,0.06),inset_0_1px_0_rgba(255,255,255,0.88)]';

  return (
    <header
      dir="rtl"
      className="pointer-events-none fixed inset-x-0 top-0 z-50 px-3 pt-2 md:px-6 md:pt-4 lg:pt-5"
    >
      <div className="relative z-50 mx-auto w-full max-w-6xl">
        <div
          className={`pointer-events-auto relative rounded-xl border backdrop-blur-xl ring-1 ring-white/[0.06] transition-all duration-300 ease-out md:rounded-[22px] md:ring-navy-900/[0.06] ${glassSurfaceClasses}`}
          style={GLASS_STYLE}
        >
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-6 top-[1px] h-[1px] rounded-full bg-gradient-to-r from-transparent via-white/30 to-transparent md:via-white/95"
          />

          {/* MOBILE HEADER (<768px) */}
          <div
            ref={mobileSearchRef}
            className="relative flex h-10 items-center gap-2 px-1 md:hidden"
          >
            <form
              onSubmit={handleSearchSubmit}
              className="flex h-8 min-w-0 flex-1 items-center gap-2 rounded-lg border border-white/10 bg-white/[0.07] px-2.5 transition-all duration-200 focus-within:border-amber-400/70 focus-within:bg-white/[0.12] focus-within:ring-2 focus-within:ring-amber-400/20"
            >
              <Search
                className="h-4 w-4 flex-shrink-0 text-white/65"
                strokeWidth={1.75}
                aria-hidden="true"
              />
              <input
                type="text"
                inputMode="search"
                enterKeyHint="search"
                value={searchQuery}
                onChange={handleSearchChange}
                onFocus={handleSearchFocus}
                placeholder="جستجوی محصولات ورزشی..."
                aria-label="جستجوی محصولات"
                className="w-full min-w-0 bg-transparent text-xs font-medium text-white placeholder:text-white/55 focus:outline-none"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={handleClearSearch}
                  aria-label="پاک کردن جستجو"
                  className="flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full text-white/65 transition-colors hover:bg-white/15 hover:text-white"
                >
                  <X className="h-3.5 w-3.5" strokeWidth={1.75} />
                </button>
              )}
            </form>

            {renderSearchDropdown('absolute inset-x-0 top-full mt-2')}
          </div>

          {/* TABLET & DESKTOP HEADER (>=768px) */}
          <div className="hidden h-[58px] items-center justify-between gap-2.5 px-3.5 md:flex lg:h-14 lg:gap-4 lg:px-5">
            <Link
              href="/"
              className="group flex flex-shrink-0 items-center gap-2.5 rounded-xl py-1 pl-1 transition-opacity"
            >
              <img
                src="/images/product/logo.jpg"
                alt="ورزشی ولیعصر"
                className="h-9 w-9 rounded-full object-cover ring-1 ring-navy-900/15 transition-transform duration-300 group-hover:scale-105"
                onError={(e) => {
                  e.currentTarget.src = 'https://placehold.co/40x40/0d1825/facc5c?text=VS';
                }}
              />
              <div className="min-w-0">
                <span className="block whitespace-nowrap text-[13px] font-bold leading-tight text-navy-950 lg:text-sm">
                  ورزشی ولیعصر
                </span>
                <span className="hidden whitespace-nowrap text-[10px] font-medium text-navy-500 lg:block">
                  فروشگاه تخصصی ورزشی
                </span>
              </div>
            </Link>

            <nav aria-label="ناوبری اصلی" className="flex items-center gap-1 lg:gap-1.5">
              {MENU_ITEMS.map(({ name, path, end, Icon }) => {
                const isActive = isNavActive(path, end);
                return (
                  <Link
                    key={path}
                    href={path}
                    className={`flex items-center gap-1.5 whitespace-nowrap rounded-xl px-2.5 py-2 text-[13px] transition-all duration-200 lg:px-3.5 lg:text-sm ${
                      isActive
                        ? 'border border-amber-400/40 bg-amber-400/20 font-semibold text-navy-950 shadow-[inset_0_1px_0_rgba(255,255,255,0.6)]'
                        : 'border border-transparent font-medium text-navy-700 hover:bg-navy-900/[0.05] hover:text-navy-950'
                    }`}
                  >
                    <Icon
                      className={`h-4 w-4 flex-shrink-0 ${
                        isActive ? 'text-amber-600' : 'text-navy-500'
                      }`}
                      strokeWidth={isActive ? 2 : 1.65}
                      aria-hidden="true"
                    />
                    <span>{name}</span>
                  </Link>
                );
              })}
            </nav>

            <div className="flex flex-shrink-0 items-center gap-2 lg:gap-2.5">
              <div ref={desktopSearchRef} className="relative">
                <form
                  onSubmit={handleSearchSubmit}
                  className="flex h-9 w-40 items-center gap-2 rounded-xl border border-navy-900/[0.08] bg-navy-950/[0.045] px-2.5 transition-all duration-200 hover:bg-navy-950/[0.065] focus-within:w-48 focus-within:border-amber-400/70 focus-within:bg-white/95 focus-within:ring-2 focus-within:ring-amber-400/20 lg:w-52 lg:focus-within:w-60 xl:w-64 xl:focus-within:w-72"
                >
                  <Search
                    className="h-4 w-4 flex-shrink-0 text-navy-500"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                  <input
                    type="text"
                    inputMode="search"
                    enterKeyHint="search"
                    value={searchQuery}
                    onChange={handleSearchChange}
                    onFocus={handleSearchFocus}
                    placeholder="جستجوی محصول..."
                    aria-label="جستجوی محصول"
                    className="w-full min-w-0 bg-transparent text-xs font-medium text-navy-950 placeholder:text-navy-400 focus:outline-none lg:text-[13px]"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={handleClearSearch}
                      aria-label="پاک کردن جستجو"
                      className="flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full text-navy-500 transition-colors hover:bg-navy-900/10 hover:text-navy-900"
                    >
                      <X className="h-3.5 w-3.5" strokeWidth={1.75} />
                    </button>
                  )}
                </form>

                {renderSearchDropdown('absolute left-0 top-full mt-2.5 w-80 lg:w-96')}
              </div>

              <Link
                href="/cart"
                aria-label={cartCount > 0 ? `سبد خرید (${cartCount} کالا)` : 'سبد خرید'}
                className={`group relative flex h-9 items-center gap-2 rounded-xl px-2.5 text-sm transition-all duration-200 xl:px-3 ${
                  isNavActive('/cart', false)
                    ? 'border border-amber-400/40 bg-amber-400/20 font-semibold text-navy-950'
                    : 'border border-transparent font-medium text-navy-700 hover:bg-navy-900/[0.05] hover:text-navy-950'
                }`}
              >
                <div className="relative flex items-center justify-center">
                  <ShoppingCart
                    className="h-[18px] w-[18px] transition-transform duration-200 group-hover:scale-105"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                  {cartCount > 0 && (
                    <span className="absolute -right-2 -top-1.5 flex h-[16px] min-w-[16px] items-center justify-center rounded-full bg-amber-400 px-1 text-[10px] font-bold leading-none text-navy-950 shadow-sm ring-2 ring-white/90">
                      {cartCount > 9 ? '9+' : cartCount}
                    </span>
                  )}
                </div>
                <span className="hidden whitespace-nowrap text-[13px] xl:inline">سبد خرید</span>
              </Link>

              {loading ? (
                <div
                  aria-label="در حال بارگذاری وضعیت کاربر"
                  className="h-9 w-9 animate-pulse rounded-xl bg-navy-900/10"
                />
              ) : isAuthenticatedState ? (
                <div className="relative" ref={userMenuRef}>
                  <button
                    type="button"
                    onClick={() => setIsUserMenuOpen((prev) => !prev)}
                    aria-label="منوی حساب کاربری"
                    aria-expanded={isUserMenuOpen}
                    className="flex h-9 items-center gap-1.5 rounded-xl border border-navy-900/[0.08] bg-white/60 px-2 transition-all duration-200 hover:bg-white/90"
                  >
                    <div className="flex h-6 w-6 items-center justify-center rounded-full bg-navy-900 text-[11px] font-bold text-amber-400">
                      {getAvatarInitial()}
                    </div>
                    <ChevronDown
                      className={`h-3.5 w-3.5 text-navy-600 transition-transform duration-200 ${
                        isUserMenuOpen ? 'rotate-180' : ''
                      }`}
                      strokeWidth={1.75}
                    />
                  </button>

                  {isUserMenuOpen && (
                    <div
                      className="absolute left-0 top-full z-50 mt-2.5 w-64 overflow-hidden rounded-2xl border border-white/75 bg-white/90 shadow-[0_18px_45px_-12px_rgba(13,24,37,0.22),0_4px_14px_rgba(13,24,37,0.08)] ring-1 ring-navy-900/[0.06]"
                      style={{
                        WebkitBackdropFilter: 'blur(24px) saturate(185%)',
                        backdropFilter: 'blur(24px) saturate(185%)',
                      }}
                    >
                      <div className="border-b border-navy-900/[0.07] bg-navy-900/[0.03] p-3.5">
                        <div className="flex items-center gap-3">
                          <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-navy-900 text-sm font-bold text-amber-400">
                            {getAvatarInitial()}
                          </div>
                          <div className="min-w-0 flex-1">
                            <p className="truncate text-sm font-semibold text-navy-950">
                              {getUserDisplayName()}
                            </p>
                            <p className="truncate text-xs text-navy-500">{user?.email}</p>
                          </div>
                        </div>
                      </div>
                      <div className="p-1.5 space-y-1">
                        <Link
                          href="/register"
                          onClick={() => setIsUserMenuOpen(false)}
                          className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2.5 text-xs font-medium text-navy-800 transition-colors hover:bg-navy-900/[0.05]"
                        >
                          <UserRound className="h-4 w-4 text-amber-500" strokeWidth={1.75} />
                          <span>پنل کاربری و سفارش‌ها</span>
                        </Link>
                        <button
                          type="button"
                          onClick={handleLogout}
                          className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2.5 text-xs font-medium text-red-600 transition-colors hover:bg-red-500/10"
                        >
                          <LogOut className="h-4 w-4" strokeWidth={1.75} />
                          <span>خروج از حساب کاربری</span>
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <Link
                  href="/register"
                  className="flex h-9 items-center gap-1.5 whitespace-nowrap rounded-xl bg-navy-900 px-3.5 text-xs font-semibold text-white shadow-sm transition-all duration-200 hover:bg-navy-800 active:scale-95 lg:text-[13px]"
                >
                  <UserRound className="h-4 w-4 text-amber-400" strokeWidth={1.75} />
                  <span>ورود</span>
                </Link>
              )}
            </div>
          </div>
        </div>
      </div>

      {isMenuOpen && (
        <div
          className="pointer-events-auto fixed inset-0 z-30 bg-navy-950/35 backdrop-blur-sm transition-opacity duration-300 md:hidden"
          onClick={() => setIsMenuOpen(false)}
          aria-hidden="true"
        />
      )}
    </header>
  );
};

export default Header;
