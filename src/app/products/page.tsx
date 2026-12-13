import React, { Suspense } from 'react';
import type { Metadata } from 'next';
import ProductsClient from '@/components/products/ProductsClient';
import PageLoader from '@/components/common/PageLoader';
import { getAllProducts } from '@/services/api';
import type { Product } from '@/types';

export const revalidate = 60;

interface ProductsPageProps {
  searchParams: Promise<{ category?: string; search?: string; discount?: string }>;
}

export async function generateMetadata({
  searchParams,
}: ProductsPageProps): Promise<Metadata> {
  const params = await searchParams;
  const category = params.category;
  const search = params.search;

  if (category) {
    return {
      title: `خرید ${category} ورزشی | فروشگاه ولیعصر مشهد`,
      description: `مشاهده و خرید جدیدترین محصولات دسته ${category} در فروشگاه لوازم ورزشی ولیعصر مشهد با تضمین کیفیت و قیمت مناسب.`,
      alternates: {
        canonical: `/products?category=${encodeURIComponent(category)}`,
      },
    };
  }

  if (search) {
    return {
      title: `نتایج جستجو برای «${search}»`,
      description: `نتایج جستجو برای ${search} در فروشگاه لوازم ورزشی ولیعصر مشهد.`,
      robots: { index: false, follow: true },
    };
  }

  return {
    title: 'محصولات ورزشی | خرید آنلاین تجهیزات و پوشاک ورزشی',
    description:
      'مشاهده و خرید انواع توپ، پوشاک ورزشی، مایو، اسکوتر و لوازم بدنسازی در فروشگاه ورزشی ولیعصر مشهد.',
    alternates: {
      canonical: '/products',
    },
  };
}

export default async function ProductsPage() {
  let products: Product[] = [];
  try {
    products = await getAllProducts();
  } catch (error) {
    console.error('Error fetching products on server:', error);
  }

  return (
    <Suspense fallback={<PageLoader />}>
      <ProductsClient initialProducts={products} />
    </Suspense>
  );
}
