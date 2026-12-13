import React from 'react';
import type { Metadata } from 'next';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import HeroSection from '@/components/home/HeroSection';
import CategorySection from '@/components/home/CategorySection';
import ProductSlider from '@/components/home/ProductSlider';
import { getAllProducts } from '@/services/api';
import type { CategoryItem, Product, SliderProduct } from '@/types';

export const revalidate = 60;

export const metadata: Metadata = {
  title: 'فروشگاه لوازم ورزشی ولیعصر مشهد | خرید لوازم ورزشی',
  description:
    'فروشگاه لوازم ورزشی ولیعصر در مشهد؛ خرید انواع توپ، پوشاک ورزشی، مایو، اسکوتر و تجهیزات بدنسازی با بهترین کیفیت و قیمت.',
  alternates: {
    canonical: '/',
  },
};

const getOriginalPrice = (product: Product): number => {
  if (product.id % 2 === 1) {
    return Math.floor(product.price / 0.85);
  }
  return product.price;
};

const formatProductsForSlider = (products: Product[]): SliderProduct[] => {
  if (!products || products.length === 0) return [];

  return products.map((product) => {
    const hasDiscount = product.id % 2 === 1;
    const finalPrice = product.price;

    let originalPrice: number | null = null;
    let discountPercent: number | null = null;

    if (hasDiscount) {
      originalPrice = getOriginalPrice(product);
      discountPercent = Math.round((1 - finalPrice / originalPrice) * 100);
    }

    return {
      id: product.id,
      name: product.name,
      price: finalPrice,
      oldPrice: originalPrice,
      image: product.images,
      discountPercent,
      description: product.description,
      colors: product.colors,
    };
  });
};

export default async function HomePage() {
  let allProducts: Product[] = [];
  try {
    allProducts = await getAllProducts();
  } catch (error) {
    console.error('Error fetching home products on server:', error);
  }

  const newProducts = [...allProducts].sort((a, b) => b.id - a.id).slice(0, 6);
  const discountedProducts = allProducts.filter((p) => p.id % 2 === 1).slice(0, 6);
  const popularProducts = allProducts
    .filter((p) => p.category === 'توپ' || p.category === 'پوشاک')
    .slice(0, 6);

  const categories: CategoryItem[] = [
    {
      id: 1,
      name: 'توپ',
      image: '/images/product/top4.jpg',
      count: `${allProducts.filter((p) => p.category === 'توپ').length} محصول`,
      icon: '⚽',
    },
    {
      id: 2,
      name: 'پوشاک',
      image: '/images/product/lebas5.jpg',
      count: `${allProducts.filter((p) => p.category === 'پوشاک').length} محصول`,
      icon: '👕',
    },
    {
      id: 3,
      name: 'مایو',
      image: '/images/product/مایو 1.jpg',
      count: `${allProducts.filter((p) => p.category === 'مایو').length} محصول`,
      icon: '🏊',
    },
    {
      id: 4,
      name: 'اسکوتر',
      image: '/images/product/bdd5a6181c78a19dda42c3022cb57926b0391108_1764514832.webp',
      count: `${allProducts.filter((p) => p.category === 'اسکوتر').length} محصول`,
      icon: '🛴',
    },
    {
      id: 5,
      name: 'بدنسازی',
      image: '/images/product/3692f6106ca7c63bdc95dddd4d4c0a3fb7b2a43e_1628155154.webp',
      count: `${allProducts.filter((p) => p.category === 'بدنسازی').length} محصول`,
      icon: '💪',
    },
  ];

  const newProductsFormatted = formatProductsForSlider(newProducts);
  const discountedProductsFormatted = formatProductsForSlider(discountedProducts);
  const popularProductsFormatted = formatProductsForSlider(popularProducts);

  return (
    <div className="min-h-screen bg-gray-50" dir="rtl">
      <Header />

      <HeroSection />

      {categories.length > 0 && <CategorySection categories={categories} />}

      <div className="space-y-2 sm:space-y-8 md:space-y-10 lg:space-y-12 pb-6 sm:pb-8">
        {newProductsFormatted.length > 0 && (
          <ProductSlider
            title="محصولات جدید و بروز"
            subtitle="جدیدترین محصولات"
            products={newProductsFormatted}
            showDiscountBadge={true}
          />
        )}

        {discountedProductsFormatted.length > 0 && (
          <ProductSlider
            title="محصولات با تخفیف ویژه"
            subtitle="تخفیف‌های شگفت‌انگیز"
            products={discountedProductsFormatted}
            showDiscountBadge={true}
          />
        )}

        {popularProductsFormatted.length > 0 && (
          <ProductSlider
            title="محصولات پرفروش"
            subtitle="پرطرفدارترین‌ها"
            products={popularProductsFormatted}
            showDiscountBadge={true}
          />
        )}
      </div>

      {newProductsFormatted.length === 0 &&
        discountedProductsFormatted.length === 0 &&
        popularProductsFormatted.length === 0 && (
          <div className="container mx-auto px-4 sm:px-6 py-12 sm:py-16 lg:py-20 text-center">
            <div className="max-w-sm mx-auto">
              <div className="text-6xl sm:text-7xl mb-4">🛍️</div>
              <h2 className="text-xl sm:text-2xl font-bold text-gray-800 mb-2">
                محصولی یافت نشد
              </h2>
              <p className="text-gray-500 text-sm sm:text-base">
                همین حالا به فروشگاه ما سر بزنید
              </p>
            </div>
          </div>
        )}

      <Footer />
    </div>
  );
}
