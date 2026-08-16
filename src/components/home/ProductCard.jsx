// src/components/product/ProductCard.js
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const ProductCard = ({ product }) => {
  const [isHovered, setIsHovered] = useState(false);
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

  // Background color for each category
  const getCategoryBg = (category) => {
    const bgColors = {
      'توپ': 'from-red-500/30 to-orange-500/30 border-red-400/30',
      'پوشاک': 'from-blue-500/30 to-cyan-500/30 border-blue-400/30',
      'مایو': 'from-teal-500/30 to-emerald-500/30 border-teal-400/30',
      'اسکوتر': 'from-purple-500/30 to-pink-500/30 border-purple-400/30',
      'بدنسازی': 'from-red-600/30 to-orange-600/30 border-red-400/30',
    };
    return bgColors[category] || 'from-gray-500/30 to-gray-600/30 border-gray-400/30';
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
      className="group relative bg-gradient-to-br from-navy-800 to-navy-900 rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-400 transform hover:-translate-y-2 border border-gold-500/20 hover:border-gold-500/40 cursor-pointer"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Image Container */}
      <div className="relative overflow-hidden bg-gradient-to-br from-navy-700 to-navy-900 h-48 sm:h-52 md:h-64 lg:h-72">
        <img
          src={getImageUrl(product.images)}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          onError={(e) => {
            e.target.src = `https://placehold.co/400x300/1e293b/fbbf24?text=${encodeURIComponent(product.name)}`;
          }}
        />

        {/* Category Badge */}
        <div className={`absolute top-3 right-3 px-2.5 py-1 rounded-lg text-xs font-bold bg-gradient-to-r ${getCategoryBg(product.category)} backdrop-blur-sm border border-white/20 text-white shadow-lg`}>
          {categoryNames[product.category] || product.category}
        </div>

        {/* Discount Badge */}
        {hasDiscount && (
          <div className="absolute top-3 left-3 bg-gradient-to-r from-red-600 to-red-500 text-white px-2.5 py-1 rounded-lg text-xs font-bold shadow-lg ring-2 ring-red-500/50 animate-pulse">
            🔥 {Math.round((1 - product.price / getOriginalPrice()) * 100)}% تخفیف
          </div>
        )}

        {/* Hover Overlay */}
        <div className={`absolute inset-0 bg-gradient-to-t from-navy-950/90 via-navy-900/60 to-transparent flex items-center justify-center transition-opacity duration-300 ${isHovered ? "opacity-100" : "opacity-0"}`}>
          <button 
            onClick={handleQuickView}
            className="bg-gradient-to-r from-gold-400 to-gold-500 text-navy-950 px-5 py-2.5 md:px-7 md:py-3 rounded-full text-sm md:text-base font-bold transform transition-all duration-300 hover:scale-105 hover:shadow-xl hover:shadow-gold-500/40 active:scale-95"
          >
            مشاهده محصول
          </button>
        </div>
      </div>
      
      {/* Product Info */}
      <div className="p-3.5 md:p-5 bg-gradient-to-br from-navy-800 to-navy-900 text-right">
        {/* Product Name */}
        <h3 className="text-sm md:text-base lg:text-lg font-semibold text-white group-hover:text-gold-400 transition-colors duration-300 line-clamp-2 min-h-[2.5rem] md:min-h-[3rem]">
          {product.name}
        </h3>
        
        {/* Colors */}
        {product.colors && (
          <div className="flex flex-wrap gap-1.5 mt-2 mb-3">
            {product.colors.split(',').slice(0, 3).map((color, index) => (
              <span key={index} className="text-xs text-navy-300 bg-navy-700/70 px-2 py-0.5 rounded-md border border-navy-600">
                {color.trim()}
              </span>
            ))}
            {product.colors.split(',').length > 3 && (
              <span className="text-xs text-navy-400 bg-navy-700/50 px-2 py-0.5 rounded-md border border-navy-600">
                +{product.colors.split(',').length - 3}
              </span>
            )}
          </div>
        )}
        
        {/* Price and Action */}
        <div className="flex justify-between items-center mt-3 md:mt-4 pt-2 border-t border-navy-700/50">
          {/* Quick View Icon Button */}
          <button 
            onClick={handleQuickView}
            className="bg-gradient-to-r from-gold-400 to-gold-500 text-navy-950 p-2 md:p-2.5 rounded-full hover:shadow-lg transition-all duration-300 transform hover:scale-110 hover:shadow-gold-500/30 active:scale-95"
            aria-label="مشاهده سریع محصول"
          >
            <svg className="w-4 h-4 md:w-5 md:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
            </svg>
          </button>
          
          {/* Price */}
          <div className="flex flex-col items-end">
            {hasDiscount && (
              <span className="text-xs text-red-400 line-through opacity-80">
                {formatPrice(getOriginalPrice())} تومان
              </span>
            )}
            <div className="flex items-baseline gap-1">
              <span className="text-lg md:text-2xl lg:text-3xl font-bold text-gold-400">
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