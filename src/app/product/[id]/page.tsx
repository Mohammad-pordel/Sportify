import React from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import ProductDetailClient from '@/components/product/ProductDetailClient';
import { getProductById } from '@/services/api';
import type { Product } from '@/types';

export const revalidate = 60;

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://valiasrsport.ir';

interface ProductPageProps {
  params: Promise<{ id: string }>;
}

const normalizeImageForMeta = (imagePath?: string | null): string => {
  if (!imagePath) return `${SITE_URL}/images/product/logo.jpg`;
  const clean = imagePath.startsWith('./') ? imagePath.substring(1) : imagePath;
  if (clean.startsWith('http')) return clean;
  return `${SITE_URL}${clean.startsWith('/') ? clean : `/${clean}`}`;
};

export async function generateMetadata({
  params,
}: ProductPageProps): Promise<Metadata> {
  const { id } = await params;
  try {
    const product = await getProductById(id);
    const title = `${product.name} | خرید آنلاین`;
    const description =
      product.description ||
      `خرید ${product.name} با بهترین قیمت و ضمانت اصالت از فروشگاه لوازم ورزشی ولیعصر مشهد.`;
    const imageUrl = normalizeImageForMeta(product.images);

    return {
      title,
      description,
      alternates: {
        canonical: `/product/${product.id}`,
      },
      openGraph: {
        type: 'website',
        locale: 'fa_IR',
        title,
        description,
        url: `${SITE_URL}/product/${product.id}`,
        images: [{ url: imageUrl, alt: product.name }],
      },
      twitter: {
        card: 'summary_large_image',
        title,
        description,
        images: [imageUrl],
      },
    };
  } catch {
    return {
      title: 'محصول یافت نشد',
      robots: { index: false, follow: false },
    };
  }
}

export default async function ProductDetailPage({ params }: ProductPageProps) {
  const { id } = await params;
  let product: Product;

  try {
    product = await getProductById(id);
  } catch {
    notFound();
  }

  const productJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    description: product.description || product.name,
    image: normalizeImageForMeta(product.images),
    category: product.category || 'لوازم ورزشی',
    offers: {
      '@type': 'Offer',
      url: `${SITE_URL}/product/${product.id}`,
      priceCurrency: 'IRR',
      price: product.price * 10,
      availability: 'https://schema.org/InStock',
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd) }}
      />
      <ProductDetailClient product={product} />
    </>
  );
}
