// src/components/product/ProductCard.js
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const ProductCard = ({ product }) => {
  const [isHovered, setIsHovered] = useState(false);
  const navigate = useNavigate();

  // تابع فرمت قیمت
  const formatPrice = (price) => {
    return price.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  };

  // محاسبه قیمت اصلی (قبل از تخفیف) برای محصولات تخفیف دار
  const getOriginalPrice = () => {
    if (product.id % 2 === 1) {
      // اگر تخفیف داره، قیمت اصلی رو محاسبه کن (چون product.price قیمت نهایی هست)
      return Math.floor(product.price / 0.85);
    }
    return product.price;
  };

  // بررسی اینکه آیا محصول تخفیف دارد
  const hasDiscount = product.id % 2 === 1;

  // رنگ پس‌زمینه برای هر دسته
  const getCategoryBg = (category) => {
    const bgColors = {
      'توپ': 'from-red-500/20 to-orange-500/20',
      'پوشاک': 'from-blue-500/20 to-cyan-500/20',
      'مایو': 'from-teal-500/20 to-emerald-500/20',
      'اسکوتر': 'from-purple-500/20 to-pink-500/20',
      'بدنسازی': 'from-red-600/20 to-orange-600/20',
    };
    return bgColors[category] || 'from-gray-500/20 to-gray-600/20';
  };

  // نام دسته‌بندی به فارسی
  const categoryNames = {
    'توپ': '⚽ توپ',
    'پوشاک': '👕 پوشاک',
    'مایو': '🏊 مایو',
    'اسکوتر': '🛴 اسکوتر',
    'بدنسازی': '💪 بدنسازی',
  };

  // تابع اصلاح مسیر تصویر
  const getImageUrl = (imagePath) => {
    if (!imagePath) return null;
    
    let cleanPath = imagePath;
    if (cleanPath.startsWith('./')) {
      cleanPath = cleanPath.substring(1);
    }
    
    return cleanPath;
  };

  const handleCardClick = () => {
    navigate(`/product/${product.id}`);
  };

  const handleQuickView = (e) => {
    e.stopPropagation();
    navigate(`/product/${product.id}`);
  };

  return (
    <div
      onClick={handleCardClick}
      className="group relative bg-gradient-to-br from-navy-800 to-navy-900 rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 border border-gold-500/20 hover:border-gold-500/50 cursor-pointer"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* محفظه تصویر */}
      <div className="relative overflow-hidden bg-gradient-to-br from-navy-700 to-navy-900 h-48 sm:h-56 md:h-72">
        <img
          src={getImageUrl(product.images)}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          onError={(e) => {
            e.target.src = `https://placehold.co/400x300/1e293b/fbbf24?text=${encodeURIComponent(product.name)}`;
          }}
        />

        {/* نشان دسته‌بندی */}
        <div className={`absolute top-2 right-2 px-2 py-1 rounded-lg text-xs font-bold bg-gradient-to-r ${getCategoryBg(product.category)} backdrop-blur-sm border border-white/20 text-white`}>
          {categoryNames[product.category] || product.category}
        </div>

        {/* نشان تخفیف (محصولات با id فرد) */}
        {hasDiscount && (
          <div className="absolute top-2 left-2 bg-red-500 text-white px-2 py-1 rounded-lg text-xs font-bold animate-pulse">
            🔥 {Math.round((1 - product.price / getOriginalPrice()) * 100)}% تخفیف
          </div>
        )}

        {/* لایه روی تصویر در هاور */}
        <div className={`absolute inset-0 bg-gradient-to-t from-navy-950/80 via-navy-900/50 to-transparent flex items-center justify-center transition-opacity duration-300 ${isHovered ? "opacity-100" : "opacity-0"}`}>
          <button 
            onClick={handleQuickView}
            className="bg-gradient-to-r from-gold-500 to-gold-600 text-navy-950 px-4 py-2 md:px-6 md:py-2.5 rounded-full text-sm md:text-base font-semibold transform transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-gold-500/30"
          >
            مشاهده محصول
          </button>
        </div>
      </div>
      
      {/* اطلاعات محصول */}
      <div className="p-3 md:p-5 bg-gradient-to-br from-navy-800 to-navy-900 text-right">
        <div className="flex justify-between items-start mb-2">
          <h3 className="text-sm md:text-lg font-semibold text-white group-hover:text-gold-400 transition-colors duration-300 line-clamp-2">
            {product.name}
          </h3>
        </div>
        
        {/* رنگ‌ها */}
        {product.colors && (
          <div className="flex flex-wrap gap-1 mb-3">
            {product.colors.split(',').slice(0, 3).map((color, index) => (
              <span key={index} className="text-xs text-navy-300 bg-navy-700 px-1.5 py-0.5 rounded">
                {color.trim()}
              </span>
            ))}
            {product.colors.split(',').length > 3 && (
              <span className="text-xs text-navy-400">+{product.colors.split(',').length - 3}</span>
            )}
          </div>
        )}
        
        <div className="flex justify-between items-center mt-2 md:mt-3">
          <button 
            onClick={handleQuickView}
            className="bg-gradient-to-r from-gold-500 to-gold-600 text-navy-950 p-1.5 md:p-2 rounded-full hover:shadow-lg transition-all duration-300 transform hover:scale-110 hover:shadow-gold-500/30"
          >
            <svg className="w-4 h-4 md:w-5 md:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
            </svg>
          </button>
          
          <div className="flex flex-col items-end">
            {hasDiscount && (
              <span className="text-xs text-red-400 line-through">
                {formatPrice(getOriginalPrice())} تومان
              </span>
            )}
            <div className="flex items-baseline gap-1">
              <span className="text-base md:text-2xl font-bold text-gold-400">
                {formatPrice(product.price)}
              </span>
              <span className="text-xs text-navy-400">تومان</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;