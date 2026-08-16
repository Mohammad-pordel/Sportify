// src/pages/Home.js
import React, { useEffect, useState } from 'react';
import Header from './../components/layout/Header';
import Footer from './../components/layout/Footer';
import ProductSlider from './../components/home/ProductSlider';
import HeroSection from './../components/home/HeroSection';
import CategorySection from './../components/home/CategorySection';
import { getAllProducts, getNewProducts, getDiscountedProducts, getProductsByCategory } from './../services/api';
import PageLoader from '../components/common/PageLoader';

const Home = () => {
  const [scrolled, setScrolled] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [newProducts, setNewProducts] = useState([]);
  const [discountedProducts, setDiscountedProducts] = useState([]);
  const [popularProducts, setPopularProducts] = useState([]);
  const [categories, setCategories] = useState([]);

  // Handle scroll for header - optimized for mobile
  useEffect(() => {
    const handleScroll = () => {
      // Reduced threshold for mobile to trigger sooner
      const threshold = window.innerWidth < 768 ? 30 : 50;
      setScrolled(window.scrollY > threshold);
    };
    
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Fetch data from database
  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      setError(null);
      try {
        // Get new products (last 8 products)
        const newProds = await getNewProducts();
        setNewProducts(newProds.slice(0, 8));

        // Get all products for discount and popular filtering
        const allProducts = await getAllProducts();
        
        // Get discounted products (odd id products) - matching ProductCard logic
        const discounted = allProducts.filter(p => p.id % 2 === 1);
        setDiscountedProducts(discounted.slice(0, 8));

        // Get popular products (ball and clothing categories)
        const popular = allProducts.filter(p => p.category === 'توپ' || p.category === 'پوشاک');
        setPopularProducts(popular.slice(0, 8));

        // Setup categories with real statistics
        const categoriesList = [
          { 
            id: 1, 
            name: 'توپ', 
            image: '/images/product/top4.jpg', 
            count: allProducts.filter(p => p.category === 'توپ').length + ' محصول',
            icon: '⚽'
          },
          { 
            id: 2, 
            name: 'پوشاک', 
            image: '/images/product/lebas5.jpg', 
            count: allProducts.filter(p => p.category === 'پوشاک').length + ' محصول',
            icon: '👕'
          },
          { 
            id: 3, 
            name: 'مایو', 
            image: '/images/product/مایو 1.jpg', 
            count: allProducts.filter(p => p.category === 'مایو').length + ' محصول',
            icon: '🏊'
          },
          { 
            id: 4, 
            name: 'اسکوتر', 
            image: '/images/product/bdd5a6181c78a19dda42c3022cb57926b0391108_1764514832.webp', 
            count: allProducts.filter(p => p.category === 'اسکوتر').length + ' محصول',
            icon: '🛴'
          },
          { 
            id: 5, 
            name: 'بدنسازی', 
            image: '/images/product/3692f6106ca7c63bdc95dddd4d4c0a3fb7b2a43e_1628155154.webp', 
            count: allProducts.filter(p => p.category === 'بدنسازی').length + ' محصول',
            icon: '💪'
          }
        ];
        
        setCategories(categoriesList);
      } catch (error) {
        console.error('خطا در دریافت اطلاعات:', error);
        setError('خطا در بارگذاری اطلاعات. لطفا دوباره تلاش کنید.');
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  // Calculate original price (before discount) - exactly like ProductCard
  const getOriginalPrice = (product) => {
    if (product.id % 2 === 1) {
      // If discounted, calculate original price (product.price is the final price)
      return Math.floor(product.price / 0.85);
    }
    return product.price;
  };

  // Format products for ProductSlider
  const formatProductsForSlider = (products) => {
    if (!products || products.length === 0) return [];
    
    return products.map(product => {
      const hasDiscount = product.id % 2 === 1;
      const finalPrice = product.price;
      
      let originalPrice = null;
      let discountPercent = null;
      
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
        discountPercent: discountPercent,
        description: product.description,
        colors: product.colors
      };
    });
  };

  // Loading State - Improved for mobile
  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50" dir="rtl">
        <Header scrolled={scrolled} />
        <div className="flex items-center justify-center min-h-[calc(100vh-200px)] px-4">
          <div className="flex flex-col items-center gap-4">
            <div className="w-12 h-12 border-4 border-navy-700 border-t-transparent rounded-full animate-spin" />
            <p className="text-gray-600 text-sm font-medium">در حال بارگذاری...</p>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  // Error State - Improved for mobile with better touch targets
  if (error) {
    return (
      <div className="min-h-screen bg-gray-50" dir="rtl">
        <Header scrolled={scrolled} />
        <div className="flex items-center justify-center min-h-[calc(100vh-200px)] px-4 sm:px-6">
          <div className="text-center max-w-sm w-full bg-white rounded-2xl p-6 sm:p-8 shadow-sm border border-gray-100">
            <div className="text-5xl sm:text-6xl mb-4">⚠️</div>
            <h2 className="text-xl sm:text-2xl font-bold text-gray-800 mb-2">خطا در بارگذاری</h2>
            <p className="text-gray-600 text-sm sm:text-base mb-6 leading-relaxed">{error}</p>
            <button 
              onClick={() => window.location.reload()} 
              className="w-full sm:w-auto bg-navy-700 text-white px-6 sm:px-8 py-3.5 rounded-xl font-bold hover:bg-navy-800 transition-colors duration-200 active:scale-[0.98] min-h-[48px] touch-manipulation"
            >
              تلاش مجدد
            </button>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  const newProductsFormatted = formatProductsForSlider(newProducts);
  const discountedProductsFormatted = formatProductsForSlider(discountedProducts);
  const popularProductsFormatted = formatProductsForSlider(popularProducts);

  return (
    <div className="min-h-screen bg-gray-50" dir="rtl">
      <Header scrolled={scrolled} />
      
      {/* Hero Section */}
      <HeroSection />
      
      {/* Categories Section - Only render if there are categories */}
      {categories.length > 0 && (
        <CategorySection categories={categories} />
      )}

      {/* Product Sections - With consistent mobile spacing */}
      <div className="space-y-6 sm:space-y-8 md:space-y-10 lg:space-y-12">
        {/* New Products */}
        {newProductsFormatted.length > 0 && (
          <ProductSlider 
            title="محصولات جدید و بروز"
            subtitle="جدیدترین محصولات"
            products={newProductsFormatted}
            showDiscountBadge={true}
          />
        )}

        {/* Discounted Products - Only odd id products */}
        {discountedProductsFormatted.length > 0 && (
          <ProductSlider 
            title="محصولات با تخفیف ویژه"
            subtitle="تخفیف‌های شگفت‌انگیز"
            products={discountedProductsFormatted}
            showDiscountBadge={true}
          />
        )}

        {/* Popular Products */}
        {popularProductsFormatted.length > 0 && (
          <ProductSlider 
            title="محصولات پرفروش"
            subtitle="پرطرفدارترین‌ها"
            products={popularProductsFormatted}
            showDiscountBadge={true}
          />
        )}
      </div>

      {/* Empty State - Improved for mobile with better visual hierarchy */}
      {newProductsFormatted.length === 0 && 
       discountedProductsFormatted.length === 0 && 
       popularProductsFormatted.length === 0 && (
        <div className="container mx-auto px-4 sm:px-6 py-12 sm:py-16 lg:py-20 text-center">
          <div className="max-w-sm mx-auto">
            <div className="text-6xl sm:text-7xl mb-4">🛍️</div>
            <h2 className="text-xl sm:text-2xl font-bold text-gray-800 mb-2">محصولی یافت نشد</h2>
            <p className="text-gray-500 text-sm sm:text-base">همین حالا به فروشگاه ما سر بزنید</p>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
};

export default Home;