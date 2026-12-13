'use client';

import React, { useEffect, useState, useCallback } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { House, LayoutGrid, ShoppingCart, Headset, UserRound } from 'lucide-react';
import supabase, { getCart, isAuthenticated } from '@/services/api';

const NAV_ITEMS = [
  { key: 'home', to: '/', end: true, label: 'خانه', Icon: House },
  { key: 'categories', to: '/products', end: false, label: 'دسته‌بندی', Icon: LayoutGrid },
  { key: 'cart', to: '/cart', end: false, label: 'سبد خرید', Icon: ShoppingCart, showBadge: true },
  { key: 'about', to: '/about', end: false, label: 'ارتباط با ما', Icon: Headset },
  { key: 'account', to: '/register', end: false, label: 'حساب کاربری', Icon: UserRound },
];

const MobileBottomNav: React.FC = () => {
  const pathname = usePathname() || '/';
  const [cartCount, setCartCount] = useState(0);

  const refreshCartCount = useCallback(async () => {
    try {
      const authenticated = await isAuthenticated();
      if (!authenticated) {
        setCartCount(0);
        return;
      }

      const cartData = await getCart();
      const count =
        cartData?.itemCount ??
        (cartData?.items || []).reduce(
          (sum, item) => sum + (Number(item.quantity) || 0),
          0
        );
      setCartCount(count);
    } catch (error) {
      console.error('Error fetching mobile nav cart count:', error);
      setCartCount(0);
    }
  }, []);

  useEffect(() => {
    refreshCartCount();
  }, [pathname, refreshCartCount]);

  useEffect(() => {
    const handleCartUpdated = () => refreshCartCount();
    window.addEventListener('cartUpdated', handleCartUpdated);

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange(() => {
      refreshCartCount();
    });

    return () => {
      window.removeEventListener('cartUpdated', handleCartUpdated);
      subscription?.unsubscribe();
    };
  }, [refreshCartCount]);

  return (
    <div
      className="md:hidden fixed inset-x-0 bottom-0 z-40 flex justify-center pointer-events-none"
      style={{
        paddingBottom:
          'calc(var(--mobile-bottom-nav-offset, 10px) + env(safe-area-inset-bottom, 0px))',
      }}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-white/50 via-white/20 to-transparent"
      />
      <nav
        dir="rtl"
        aria-label="ناوبری پایین موبایل"
        className="pointer-events-auto relative z-10 grid grid-cols-5 items-center w-[90%] max-w-[400px] px-1.5 rounded-full border border-white/50 bg-white/75 backdrop-blur-xl shadow-[0_8px_24px_-8px_rgba(13,24,37,0.16),0_2px_8px_-2px_rgba(13,24,37,0.06),inset_0_1px_0_rgba(255,255,255,0.85)]"
        style={{
          height: 'var(--mobile-bottom-nav-height, 48px)',
          WebkitBackdropFilter: 'blur(20px) saturate(175%)',
          backdropFilter: 'blur(20px) saturate(175%)',
        }}
      >
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-6 top-[1px] h-[1px] rounded-full bg-gradient-to-r from-transparent via-white/90 to-transparent"
        />

        {NAV_ITEMS.map(({ key, to, end, label, Icon, showBadge }) => {
          const isActive = end ? pathname === to : pathname.startsWith(to);
          const ariaLabel =
            showBadge && cartCount > 0 ? `${label} (${cartCount} کالا)` : label;

          return (
            <Link
              key={key}
              href={to}
              aria-label={ariaLabel}
              className={`relative mx-auto flex h-9 w-11 items-center justify-center rounded-full transition-all duration-200 ease-out select-none touch-manipulation active:scale-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400/60 ${
                isActive
                  ? 'bg-amber-400/15 text-amber-600'
                  : 'text-navy-800/75 hover:text-navy-950 hover:bg-navy-900/5'
              }`}
            >
              <span className="pointer-events-none relative flex items-center justify-center">
                <Icon
                  className="h-[18px] w-[18px] transition-transform duration-200"
                  strokeWidth={isActive ? 1.75 : 1.5}
                  aria-hidden="true"
                />
                {showBadge && cartCount > 0 && (
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -top-1.5 -right-2 flex h-[15px] min-w-[15px] items-center justify-center rounded-full bg-gradient-to-r from-amber-400 to-yellow-500 px-1 text-[9px] font-bold leading-none text-navy-950 shadow-sm ring-[1.5px] ring-white/90"
                  >
                    {cartCount > 9 ? '9+' : cartCount}
                  </span>
                )}
              </span>
            </Link>
          );
        })}
      </nav>
    </div>
  );
};

export default MobileBottomNav;
