// src/pages/ProductDetail.js
import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Header from './../components/layout/Header';
import Footer from './../components/layout/Footer';
import Toast from '../components/toastify/Toast';
import { getProductById, addToCart, isAuthenticated } from './../services/api';

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [selectedColor, setSelectedColor] = useState('');
  const [addingToCart, setAddingToCart] = useState(false);
  const [toast, setToast] = useState({ show: false, message: '', type: 'success' });

  // تابع نمایش پیام
  const showToastMessage = (message, type = 'success') => {
    setToast({ show: true, message, type });
    setTimeout(() => setToast({ show: false, message: '', type: 'success' }), 3000);
  };

  // دریافت اطلاعات محصول از API
  useEffect(() => {
    const fetchProduct = async () => {
      setLoading(true);
      setError(null);
      try {
        const data = await getProductById(id);
        setProduct(data);
          
        // تنظیم رنگ پیش‌فرض
        if (data.colors) {
          const colorsArray = data.colors.split(',');
          setSelectedColor(colorsArray[0].trim());
        }
      } catch (err) {
        console.error('خطا در دریافت محصول:', err);
        setError('محصول مورد نظر یافت نشد');
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      fetchProduct();
    }
  }, [id]);

  // بررسی اینکه آیا محصول تخفیف دارد (id فرد = تخفیف دارد)
  const hasDiscount = () => {
    if (!product) return false;
    return product.id % 2 === 1;
  };

  // محاسبه قیمت اصلی (قبل از تخفیف) برای محصولات تخفیف دار
  const getOriginalPrice = () => {
    if (!product) return 0;
    if (hasDiscount()) {
      // قیمت اصلی = قیمت نهایی / 0.85
      return Math.floor(product.price / 0.85);
    }
    return product.price;
  };

  // محاسبه قیمت نهایی (بعد از تخفیف)
  const getFinalPrice = () => {
    if (!product) return 0;
    return product.price; // قیمت دیتابیس خودش قیمت نهایی هست
  };

  // محاسبه درصد تخفیف
  const getDiscountPercent = () => {
    if (!product) return 0;
    if (hasDiscount()) {
      const original = getOriginalPrice();
      const discountAmount = original - product.price;
      return Math.round((discountAmount / original) * 100);
    }
    return 0;
  };

  // تابع فرمت قیمت
  const formatPrice = (price) => {
    if (!price && price !== 0) return '0';
    return price.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  };

  // تابع افزودن به سبد خرید
  const handleAddToCart = async () => {
    const authenticated = await isAuthenticated();
    if (!authenticated) {
      showToastMessage('لطفا ابتدا وارد حساب کاربری خود شوید', 'warning');
      setTimeout(() => navigate('/register'), 1500);
      return;
    }
    
    setAddingToCart(true);
    try {
      await addToCart(product.id, quantity, selectedColor);
      showToastMessage(`${quantity} عدد ${product.name} به سبد خرید اضافه شد`, 'success');
    } catch (error) {
      showToastMessage('خطا در افزودن به سبد خرید', 'error');
    } finally {
      setAddingToCart(false);
    }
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

  // رنگ‌های مناسب برای نمایش
  const colorStyles = {
    'مشکی': 'bg-gray-900',
    'سفید': 'bg-white border border-gray-300',
    'قرمز': 'bg-red-600',
    'آبی': 'bg-blue-600',
    'سبز': 'bg-green-600',
    'زرد': 'bg-yellow-500',
    'نارنجی': 'bg-orange-500',
    'بنفش': 'bg-purple-600',
    'صورتی': 'bg-pink-500',
    'طلایی': 'bg-yellow-600',
    'نقره‌ای': 'bg-gray-400',
    'خاکستری': 'bg-gray-500',
    'سرمه‌ای': 'bg-indigo-800',
    'طوسی': 'bg-gray-400',
  };

  if (loading) {
    return (
      <>
        <Header />
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 via-slate-800 to-gray-900">
          <div className="text-center">
            <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-yellow-500 mx-auto mb-4"></div>
            <p className="text-slate-300">در حال بارگذاری محصول...</p>
          </div>
        </div>
        <Footer />
      </>
    );
  }

  if (error || !product) {
    return (
      <>
        <Header />
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 via-slate-800 to-gray-900 px-4">
          <div className="text-center bg-red-500/10 backdrop-blur-sm p-6 sm:p-8 rounded-2xl border border-red-500/30 max-w-sm w-full">
            <div className="text-6xl mb-4">⚠️</div>
            <p className="text-red-400 text-base sm:text-lg">{error || 'محصول یافت نشد'}</p>
            <button 
              onClick={() => navigate('/products')}
              className="mt-4 px-6 py-3 bg-yellow-500 text-gray-900 rounded-lg hover:bg-yellow-600 transition font-medium w-full sm:w-auto"
            >
              بازگشت به محصولات
            </button>
          </div>
        </div>
        <Footer />
      </>
    );
  }

  const finalPrice = getFinalPrice();
  const originalPrice = getOriginalPrice();
  const discountPercent = getDiscountPercent();
  const discountActive = hasDiscount();
  const colorsArray = product.colors ? product.colors.split(',').map(c => c.trim()) : [];

  console.log('Product:', product);
  console.log('Has Discount:', discountActive);
  console.log('Final Price:', finalPrice);
  console.log('Original Price:', originalPrice);
  console.log('Discount Percent:', discountPercent);

  return (
    <>
      <Header />
      <Toast 
        isVisible={toast.show} 
        message={toast.message} 
        type={toast.type} 
        onClose={() => setToast({ ...toast, show: false })}
      />
      
      <div className="min-h-screen pt-16 sm:mt-20 bg-gradient-to-br from-gray-900 via-slate-800 to-gray-900 py-4 sm:py-8 md:py-12 px-3 sm:px-4 md:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          {/* دکمه بازگشت - بهبود یافته برای موبایل */}
          <button
            onClick={() => navigate('/products')}
            className="mb-4 sm:mb-6 flex items-center gap-2 text-slate-400 hover:text-yellow-500 transition group text-sm sm:text-base touch-manipulation"
          >
            <svg className="w-4 h-4 sm:w-5 sm:h-5 group-hover:-translate-x-1 transition" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            بازگشت به محصولات
          </button>

          {/* کارت اصلی محصول - بهینه شده برای موبایل */}
          <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl sm:rounded-3xl shadow-2xl border border-yellow-500/20 overflow-hidden">
            <div className="flex flex-col lg:grid lg:grid-cols-2 gap-4 sm:gap-6 md:gap-8 p-3 sm:p-5 md:p-6 lg:p-8">
              
              {/* بخش تصویر - بهبود یافته برای موبایل */}
              <div className="space-y-3 sm:space-y-4">
                <div className="relative group">
                  <div className="absolute inset-0 bg-gradient-to-r from-slate-100/5 to-transparent rounded-xl sm:rounded-2xl blur-xl"></div>
                  <img 
                    src={getImageUrl(product.images)} 
                    alt={product.name}
                    className="w-full h-[280px] xs:h-[320px] sm:h-[380px] md:h-[420px] lg:h-[500px] object-cover rounded-xl sm:rounded-2xl shadow-lg border border-yellow-500/30 lg:hover:scale-105 transition-transform duration-500"
                    onError={(e) => {
                      e.target.src = 'https://placehold.co/600x400/1e293b/fbbf24?text=Image+Not+Found';
                    }}
                  />
                  {/* نشان تخفیف روی تصویر - بهینه شده */}
                  {discountActive && (
                    <div className="absolute top-3 sm:top-4 left-3 sm:left-4 bg-red-500 text-white px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-lg text-xs sm:text-sm font-bold animate-pulse">
                      🔥 {discountPercent}% تخفیف
                    </div>
                  )}
                </div>
              </div>

              {/* بخش اطلاعات محصول - بهبود یافته برای موبایل */}
              <div className="space-y-4 sm:space-y-5 md:space-y-6">
                {/* دسته‌بندی */}
                <div className="inline-block px-2.5 sm:px-3 py-1 rounded-full bg-yellow-500/20 text-yellow-400 text-xs sm:text-sm w-fit">
                  {product.category}
                </div>

                {/* نام محصول */}
                <div>
                  <h1 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-white mb-2 leading-tight">
                    {product.name}
                  </h1>
                  <div className="h-1 w-16 sm:w-20 bg-yellow-500 rounded-full"></div>
                </div>

                {/* قیمت - بهینه شده */}
                <div className="space-y-1.5 sm:space-y-2">
                  <div className="flex items-baseline gap-2 sm:gap-3 flex-wrap">
                    <span className="text-2xl sm:text-3xl md:text-4xl font-bold text-yellow-500">
                      {formatPrice(finalPrice)} تومان
                    </span>
                    {discountActive && (
                      <span className="text-sm sm:text-base md:text-lg text-slate-400 line-through">
                        {formatPrice(originalPrice)} تومان
                      </span>
                    )}
                  </div>
                  {discountActive && (
                    <div className="text-green-500 text-xs sm:text-sm font-semibold">
                      {discountPercent}% تخفیف ویژه - شما {formatPrice(originalPrice - finalPrice)} تومان صرفه‌جویی می‌کنید
                    </div>
                  )}
                </div>

                {/* انتخاب رنگ - بهبود یافته برای موبایل */}
                {colorsArray.length > 0 && (
                  <div className="space-y-2 sm:space-y-3">
                    <label className="block text-slate-300 font-semibold text-sm sm:text-base md:text-lg">
                      انتخاب رنگ
                    </label>
                    <div className="flex flex-wrap gap-2 sm:gap-3">
                      {colorsArray.map((color) => (
                        <button
                          key={color}
                          onClick={() => setSelectedColor(color)}
                          className={`flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full font-medium transition-all duration-300 text-xs sm:text-sm touch-manipulation min-h-[44px] ${
                            selectedColor === color
                              ? 'bg-yellow-500 text-gray-900 shadow-lg shadow-yellow-500/50 scale-105'
                              : 'bg-slate-700 text-slate-300 hover:bg-slate-600 hover:text-white'
                          }`}
                        >
                          <div className={`w-3 h-3 sm:w-3.5 sm:h-3.5 rounded-full flex-shrink-0 ${colorStyles[color] || 'bg-gray-500'}`}></div>
                          <span>{color}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* توضیحات محصول - مخفی کردن در موبایل با امکان نمایش */}
                <div className="space-y-1.5 sm:space-y-2">
                  <h3 className="text-slate-300 font-semibold text-sm sm:text-base md:text-lg">توضیحات محصول</h3>
                  <p className="text-slate-400 text-sm sm:text-base leading-relaxed line-clamp-3 sm:line-clamp-none">
                    {product.description || 'توضیحاتی برای این محصول ثبت نشده است.'}
                  </p>
                </div>

                {/* دکمه افزودن به سبد خرید - بهبود یافته برای موبایل */}
                <div className="space-y-3 sm:space-y-4 pt-2 sm:pt-4">
                  <div className="flex items-center gap-3 sm:gap-4">
                    <div className="flex items-center gap-1.5 sm:gap-2 bg-slate-700 rounded-lg p-1">
                      <button
                        onClick={() => setQuantity(Math.max(1, quantity - 1))}
                        disabled={addingToCart}
                        className="w-10 sm:w-12 h-10 sm:h-12 rounded-md bg-slate-600 text-white hover:bg-slate-500 active:bg-slate-400 transition-colors text-xl font-bold disabled:opacity-50 touch-manipulation"
                      >
                        -
                      </button>
                      <span className="text-white font-semibold text-lg sm:text-xl min-w-[40px] sm:min-w-[50px] text-center">
                        {quantity}
                      </span>
                      <button
                        onClick={() => setQuantity(quantity + 1)}
                        disabled={addingToCart}
                        className="w-10 sm:w-12 h-10 sm:h-12 rounded-md bg-slate-600 text-white hover:bg-slate-500 active:bg-slate-400 transition-colors text-xl font-bold disabled:opacity-50 touch-manipulation"
                      >
                        +
                      </button>
                    </div>
                  </div>
                  
                  <button
                    onClick={handleAddToCart}
                    disabled={addingToCart}
                    className="w-full bg-gradient-to-r from-yellow-500 to-yellow-600 hover:from-yellow-600 hover:to-yellow-700 text-gray-900 font-bold py-3.5 sm:py-4 px-4 sm:px-6 rounded-xl transition-all duration-300 active:scale-95 shadow-lg shadow-yellow-500/30 flex items-center justify-center gap-2 text-sm sm:text-base md:text-lg disabled:opacity-50 disabled:active:scale-100 touch-manipulation min-h-[52px] sm:min-h-[56px]"
                  >
                    {addingToCart ? (
                      <>
                        <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-gray-900"></div>
                        <span>در حال افزودن...</span>
                      </>
                    ) : (
                      <>
                        <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-1.4 2.5a1 1 0 001.4 1.3L11 15M17 13l1.4 2.5a1 1 0 01-1.4 1.3L13 15" />
                        </svg>
                        <span>افزودن به سبد خرید</span>
                      </>
                    )}
                  </button>
                </div>

                {/* ویژگی‌های اضافی - بهینه شده برای موبایل */}
                <div className="grid grid-cols-2 gap-2 sm:gap-3 md:gap-4 pt-4 sm:pt-6 border-t border-slate-700">
                  <div className="flex items-center gap-2 sm:gap-3 text-slate-400 text-xs sm:text-sm">
                    <svg className="w-4 h-4 sm:w-5 sm:h-5 text-yellow-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span className="leading-tight">ضمانت اصالت</span>
                  </div>
                  <div className="flex items-center gap-2 sm:gap-3 text-slate-400 text-xs sm:text-sm">
                    <svg className="w-4 h-4 sm:w-5 sm:h-5 text-yellow-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
                    </svg>
                    <span className="leading-tight">پرداخت امن</span>
                  </div>
                  <div className="flex items-center gap-2 sm:gap-3 text-slate-400 text-xs sm:text-sm">
                    <svg className="w-4 h-4 sm:w-5 sm:h-5 text-yellow-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                    </svg>
                    <span className="leading-tight">ارسال سریع</span>
                  </div>
                  <div className="flex items-center gap-2 sm:gap-3 text-slate-400 text-xs sm:text-sm">
                    <svg className="w-4 h-4 sm:w-5 sm:h-5 text-yellow-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <span className="leading-tight">۷ روز گارانتی</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
}