import React, { Suspense } from 'react';
import type { Metadata } from 'next';
import RegisterClient from '@/components/register/RegisterClient';

export const metadata: Metadata = {
  title: 'ورود و ثبت نام',
  description: 'ورود یا ایجاد حساب کاربری در فروشگاه لوازم ورزشی ولیعصر مشهد.',
  robots: {
    index: false,
    follow: false,
  },
};

export default function RegisterPage() {
  return (
    <Suspense fallback={null}>
      <RegisterClient />
    </Suspense>
  );
}
