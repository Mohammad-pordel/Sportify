import React from 'react';
import type { Metadata } from 'next';
import CartClient from '@/components/cart/CartClient';

export const metadata: Metadata = {
  title: 'سبد خرید',
  description: 'مشاهده و مدیریت سبد خرید شما در فروشگاه لوازم ورزشی ولیعصر مشهد.',
  robots: {
    index: false,
    follow: false,
  },
};

export default function CartPage() {
  return <CartClient />;
}
