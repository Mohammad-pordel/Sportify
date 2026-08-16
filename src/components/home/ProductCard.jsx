// src/components/product/ProductCard.js
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const ProductCard = ({ product }) => {
  const [isHovered, setIsHovered] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);
  const navigate = useNavigate();

  // Price formatting function
  const formatPrice = (price) => {
    return price.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  };

  // Calculate original price (before discount) for discounted products
  const getOriginalPrice = () => {
    if (product.id % 2 === 1) {
      return Math.floor(product.price / 0.85);
    }
    return product.price;
  };

  // Check if product has discount
  const hasDiscount = product.id % 2 === 1;

  // Background color for each category - simplified for mobile
  const getCategoryColor = (category) => {
    const colors = {
      'توپ': 'bg-red-100 text-red-700 border-red-200',
      'پوشاک': 'bg-blue-100 text-blue-700 border-blue-200',
      'مایو': 'bg-teal-100 text-teal-700 border-teal-200',
      'اسکوتر': 'bg-purple-100 text-purple-700 border-purple-200',
      'بدنسازی': 'bg-orange-100 text-orange-700 border-orange-200',
    };
    return colors[category] || 'bg-gray-100 text-gray-700 border-gray-200';
  };

  // Category names in Persian
  const categoryNames = {
    'توپ': '⚽ توپ',
    'پوشاک': '👕 پوشاک',
    'مایو': '🏊 مایو',
    'اسکوتر': '🛴 اسکوتر',
    'بدنسازی': '💪 بدنسازی',
  };

  // Image URL fixer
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
      className="group relative bg-white rounded-lg sm:rounded-xl md:rounded-2xl overflow-hidden border border-gray-200/70 transition-all duration-300 hover:border-gray-300 hover:shadow-[0_12px_40px_rgba(0,0,0,0.08)] cursor-pointer"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          handleCardClick();
        }
      }}
    >
      {/* Image Container */}
      <div className="relative overflow-hidden bg-gray-100 aspect-square">
        {/* Loading Spinner */}
        {!imageLoaded && (
          <div className="absolute inset-0 flex items-center justify-center bg-gray-100">
            <div className="w-6 h-6 sm:w-8 sm:h-8 border-2.5 border-gray-200 border-t-gray-600 rounded-full animate-spin" />
          </div>
        )}
        
        {/* Product Image */}
        <img
          src={getImageUrl(product.images)}
          alt={product.name}
          loading="lazy"
          className={`w-full h-full object-cover transition-all duration-500 ease-out ${
            imageLoaded ? 'opacity-100 scale-100' : 'opacity-0 scale-105'
          } group-hover:scale-105 will-change-transform`}
          onLoad={() => setImageLoaded(true)}
          onError={(e) => {
            e.target.src = `https://placehold.co/400x400/1e293b/fbbf24?text=${encodeURIComponent(product.name)}`;
            setImageLoaded(true);
          }}
        />

        {/* Discount Badge - Top Left */}
        {hasDiscount && (
          <div className="absolute top-2 left-2 sm:top-2.5 sm:left-2.5 bg-red-600 text-white px-2.5 py-1 sm:px-3 sm:py-1.5 rounded-md sm:rounded-lg text-[11px] sm:text-xs font-bold shadow-md z-10 flex-shrink-0">
            🔥 {Math.round((1 - product.price / getOriginalPrice()) * 100)}%
          </div>
        )}

        {/* Category Badge - Top Right */}
        <div className={`absolute top-2 right-2 sm:top-2.5 sm:right-2.5 px-2.5 py-1 sm:px-3 sm:py-1.5 rounded-md sm:rounded-lg text-[11px] sm:text-xs font-semibold ${getCategoryColor(product.category)} border shadow-sm backdrop-blur-sm bg-opacity-90 flex-shrink-0 z-10`}>
          {categoryNames[product.category] || product.category}
        </div>

        {/* Overlay + Quick View Button - Desktop Hover */}
        <div className={`absolute inset-0 bg-black/0 flex items-center justify-center transition-all duration-300 ${
          isHovered ? 'bg-black/30' : 'bg-black/0'
        }`}>
          <button 
            onClick={handleQuickView}
            className={`bg-white text-gray-900 px-5 sm:px-6 py-2.5 sm:py-3 rounded-full text-xs sm:text-sm font-bold transition-all duration-300 hover:bg-gray-900 hover:text-white active:scale-95 shadow-lg touch-manipulation min-h-[44px] flex items-center justify-center ${
              isHovered ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            } hidden sm:flex`}
          >
            مشاهده محصول
          </button>
        </div>

        {/* ===== MOBILE OVERLAY (بخش جدید برای موبایل) ===== */}
        <div className="absolute inset-x-0 bottom-0 sm:hidden bg-gradient-to-t from-gray-900 via-gray-900/80 to-transparent pt-16 pb-3 px-2.5">
          {/* Product Name */}
          <h3 className="text-sm font-bold text-white line-clamp-2 mb-2">
            {product.name}
          </h3>
          
          {/* Colors - Mobile */}
          {product.colors && (
            <div className="flex flex-wrap gap-1 mb-2.5">
              {product.colors.split(',').slice(0, 2).map((color, index) => (
                <span key={index} className="text-[8px] text-gray-200 bg-white/15 px-1.5 py-0.5 rounded border border-white/20">
                  {color.trim()}
                </span>
              ))}
              {product.colors.split(',').length > 2 && (
                <span className="text-[8px] text-gray-300 bg-white/10 px-1.5 py-0.5 rounded border border-white/15">
                  +{product.colors.split(',').length - 2}
                </span>
              )}
            </div>
          )}

          {/* Price - Mobile */}
          <div className="flex justify-between items-center mb-3">
            <div className="flex flex-col items-end gap-0.5">
              {hasDiscount && (
                <span className="text-[9px] text-gray-300 line-through">
                  {formatPrice(getOriginalPrice())}
                </span>
              )}
              <div className="flex items-baseline gap-0.5">
                <span className="text-lg font-bold text-white">
                  {formatPrice(product.price)}
                </span>
                <span className="text-[9px] text-gray-300">تومان</span>
              </div>
            </div>
          </div>

          {/* Mobile Quick View Button */}
          <button
            onClick={handleQuickView}
            className="w-full bg-white/95 backdrop-blur-sm text-gray-900 px-3.5 py-2.5 rounded-md text-xs font-bold shadow-lg hover:bg-white active:scale-[0.98] transition-all duration-200 touch-manipulation min-h-[44px] border border-gray-200/60"
          >
            مشاهده محصول
          </button>
        </div>
      </div>
      
      {/* ===== DESKTOP INFO SECTION (بدون تغییر) ===== */}
      <div className="hidden sm:flex p-3.5 md:p-4 text-right flex-col h-full">
        {/* Product Name - Optimized for desktop readability */}
        <h3 className="text-sm md:text-base font-semibold text-gray-900 line-clamp-2 leading-snug min-h-[2.5rem] flex-shrink-0">
          {product.name}
        </h3>
        
        {/* Colors - Desktop only */}
        {product.colors && (
          <div className="flex flex-wrap gap-1 mt-2 mb-2.5 flex-shrink-0">
            {product.colors.split(',').slice(0, 3).map((color, index) => (
              <span key={index} className="text-xs text-gray-600 bg-gray-100 px-2 py-0.5 rounded border border-gray-200 whitespace-nowrap overflow-hidden text-ellipsis">
                {color.trim()}
              </span>
            ))}
            {product.colors.split(',').length > 3 && (
              <span className="text-xs text-gray-500 bg-gray-50 px-2 py-0.5 rounded border border-gray-200 flex-shrink-0">
                +{product.colors.split(',').length - 3}
              </span>
            )}
          </div>
        )}
        
        {/* Price Section - Bottom of card */}
        <div className="flex justify-between items-end gap-2 mt-auto pt-2 border-t border-gray-100">
          {/* Price Display */}
          <div className="flex flex-col items-end gap-0.5">
            {hasDiscount && (
              <span className="text-xs text-gray-400 line-through">
                {formatPrice(getOriginalPrice())}
              </span>
            )}
            <div className="flex items-baseline gap-0.5">
              <span className="text-lg md:text-xl font-bold text-gray-900">
                {formatPrice(product.price)}
              </span>
              <span className="text-xs text-gray-400">تومان</span>
            </div>
          </div>
          
          {/* Desktop Quick View Icon Button */}
          <button 
            onClick={handleQuickView}
            className="flex items-center justify-center flex-shrink-0 w-10 h-10 md:w-11 md:h-11 bg-gray-900 text-white rounded-full hover:bg-gray-700 transition-all duration-200 active:scale-95 hover:shadow-lg touch-manipulation"
            aria-label="مشاهده سریع محصول"
          >
            <svg className="w-4 h-4 md:w-5 md:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;