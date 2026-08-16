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

  // Handle scroll for header
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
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

  // Error State
  if (error) {
    return (
      <div className="min-h-screen bg-white" dir="rtl">
        <Header scrolled={scrolled} />
        <div className="flex items-center justify-center min-h-[calc(100vh-200px)]">
          <div className="text-center max-w-md mx-auto px-4">
            <div className="text-6xl mb-4">⚠️</div>
            <h2 className="text-2xl font-bold text-navy-800 mb-2">خطا در بارگذاری</h2>
            <p className="text-gray-600 mb-6">{error}</p>
            <button 
              onClick={() => window.location.reload()} 
              className="bg-navy-700 text-white px-8 py-3 rounded-lg font-bold hover:bg-navy-800 transition-colors duration-300"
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
    <div className="min-h-screen bg-gray-950/10" dir="rtl">
      <Header scrolled={scrolled} />
      
      {/* Hero Section */}
      <HeroSection />
      
      {/* Categories Section */}
      {categories.length > 0 && (
        <CategorySection categories={categories} />
      )}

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

      {/* Empty State */}
      {newProductsFormatted.length === 0 && 
       discountedProductsFormatted.length === 0 && 
       popularProductsFormatted.length === 0 && (
        <div className="container mx-auto px-4 py-16 text-center">
          <div className="text-6xl mb-4">🛍️</div>
          <h2 className="text-2xl font-bold text-navy-800 mb-2">محصولی یافت نشد</h2>
          <p className="text-gray-500">همین حالا به فروشگاه ما سر بزنید</p>
        </div>
      )}

      <Footer />
    </div>
  );
};

export default Home;