import type { Metadata, Viewport } from 'next';
import React, { Suspense } from 'react';
import './globals.css';
import MobileBottomNav from '@/components/layout/MobileBottomNav';
import ScrollToTop from '@/components/ScrollToTop';
import NavigationProgress from '@/components/common/NavigationProgress';

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://valiasrsport.ir';

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#ffffff',
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'فروشگاه لوازم ورزشی ولیعصر مشهد | خرید لوازم ورزشی',
    template: '%s | فروشگاه لوازم ورزشی ولیعصر مشهد',
  },
  description:
    'فروشگاه لوازم ورزشی ولیعصر در مشهد؛ خرید انواع لوازم، تجهیزات، پوشاک، کفش و محصولات ورزشی با کیفیت و قیمت مناسب.',
  keywords: [
    'فروشگاه لوازم ورزشی ولیعصر مشهد',
    'لوازم ورزشی مشهد',
    'فروشگاه ورزشی مشهد',
    'خرید لوازم ورزشی مشهد',
    'تجهیزات ورزشی مشهد',
    'پوشاک ورزشی مشهد',
    'کفش ورزشی مشهد',
    'لوازم ورزشی ولیعصر',
  ],
  authors: [{ name: 'فروشگاه لوازم ورزشی ولیعصر' }],
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
    },
  },
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    locale: 'fa_IR',
    siteName: 'فروشگاه لوازم ورزشی ولیعصر',
    title: 'فروشگاه لوازم ورزشی ولیعصر مشهد',
    description: 'خرید انواع لوازم و تجهیزات ورزشی از فروشگاه ولیعصر در مشهد.',
    url: SITE_URL,
    images: [
      {
        url: '/images/product/logo.jpg',
        alt: 'فروشگاه لوازم ورزشی ولیعصر مشهد',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'فروشگاه لوازم ورزشی ولیعصر مشهد',
    description: 'خرید لوازم و تجهیزات ورزشی در مشهد از فروشگاه ولیعصر.',
    images: ['/images/product/logo.jpg'],
  },
  icons: {
    icon: '/favicon.ico',
    apple: '/logo192.png',
  },
  manifest: '/manifest.json',
};

const storeJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'SportsStore',
  name: 'فروشگاه لوازم ورزشی ولیعصر',
  description: 'فروشگاه لوازم و تجهیزات ورزشی در مشهد',
  url: SITE_URL,
  image: `${SITE_URL}/images/product/logo.jpg`,
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'خیابان سعدی، پلاک ۱۲۳',
    addressLocality: 'مشهد',
    addressRegion: 'خراسان رضوی',
    addressCountry: 'IR',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fa" dir="rtl">
      <body className="font-DanaMedium">
        <Suspense fallback={null}>
          <NavigationProgress />
        </Suspense>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(storeJsonLd) }}
        />
        {children}
        <MobileBottomNav />
        <ScrollToTop />
      </body>
    </html>
  );
}
