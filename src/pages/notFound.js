// src/pages/NotFound.js
import React from 'react';
import { useNavigate } from 'react-router-dom';
import Header from './../components/layout/Header';
import Footer from './../components/layout/Footer';

const NotFound = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-white to-yellow-50" dir="rtl">
      <Header />
      
      <div className="flex items-center justify-center min-h-[calc(100vh-200px)] px-3 sm:px-4 py-8">
        <div className="text-center max-w-2xl mx-auto">
          {/* 404 Display */}
          <div className="relative inline-block mb-6 sm:mb-8">
            <div className="absolute -inset-6 sm:-inset-8 bg-amber-400/20 rounded-full blur-2xl animate-pulse"></div>
            <div className="relative text-7xl sm:text-8xl md:text-9xl font-black text-slate-200 tracking-wider">
              ۴۰۴
              <span className="absolute -bottom-1 sm:-bottom-2 left-1/2 transform -translate-x-1/2 text-5xl sm:text-6xl md:text-7xl">
                😕
              </span>
            </div>
          </div>

          {/* Main Message */}
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-slate-800 mb-3 sm:mb-4">
            صفحه مورد نظر یافت نشد
          </h1>
          <p className="text-base sm:text-lg text-slate-600 mb-6 sm:mb-8 leading-relaxed max-w-md mx-auto">
            متأسفیم! صفحه‌ای که به دنبال آن هستید وجود ندارد یا به آدرس دیگری منتقل شده است.
          </p>

          {/* Navigation Buttons */}
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center">
            <button
              onClick={() => navigate('/')}
              className="px-6 sm:px-8 py-3 bg-gradient-to-r from-slate-800 to-slate-900 text-white rounded-xl font-semibold hover:shadow-xl hover:shadow-slate-900/20 transition-all duration-300 transform hover:scale-105 active:scale-95 flex items-center justify-center gap-2 text-sm sm:text-base"
            >
              <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
              </svg>
              <span>بازگشت به صفحه اصلی</span>
            </button>
            
            <button
              onClick={() => navigate('/products')}
              className="px-6 sm:px-8 py-3 bg-gradient-to-r from-amber-400 to-yellow-500 text-slate-900 rounded-xl font-bold hover:shadow-xl hover:shadow-amber-500/30 transition-all duration-300 transform hover:scale-105 active:scale-95 flex items-center justify-center gap-2 text-sm sm:text-base"
            >
              <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
              </svg>
              <span>مشاهده محصولات</span>
            </button>
          </div>

          {/* Helpful Links */}
          <div className="mt-10 sm:mt-12 pt-6 sm:pt-8 border-t border-amber-200/50">
            <p className="text-xs sm:text-sm text-slate-500 mb-3 sm:mb-4">
              ممکن است این صفحات برای شما مفید باشند:
            </p>
            <div className="flex flex-wrap gap-2 sm:gap-3 justify-center">
              <button 
                onClick={() => navigate('/')}
                className="text-slate-600 hover:text-amber-600 transition-colors duration-300 text-xs sm:text-sm font-medium hover:underline underline-offset-2"
              >
                صفحه اصلی
              </button>
              <span className="text-amber-300">•</span>
              <button 
                onClick={() => navigate('/products')}
                className="text-slate-600 hover:text-amber-600 transition-colors duration-300 text-xs sm:text-sm font-medium hover:underline underline-offset-2"
              >
                محصولات
              </button>
              <span className="text-amber-300">•</span>
              <button 
                onClick={() => navigate('/about')}
                className="text-slate-600 hover:text-amber-600 transition-colors duration-300 text-xs sm:text-sm font-medium hover:underline underline-offset-2"
              >
                ارتباط با ما
              </button>
              <span className="text-amber-300">•</span>
              <button 
                onClick={() => navigate('/register')}
                className="text-slate-600 hover:text-amber-600 transition-colors duration-300 text-xs sm:text-sm font-medium hover:underline underline-offset-2"
              >
                ورود / ثبت نام
              </button>
              <span className="text-amber-300">•</span>
              <button 
                onClick={() => navigate('/cart')}
                className="text-slate-600 hover:text-amber-600 transition-colors duration-300 text-xs sm:text-sm font-medium hover:underline underline-offset-2"
              >
                سبد خرید
              </button>
            </div>
          </div>

          {/* Decorative Element */}
          <div className="mt-8 sm:mt-10 flex items-center justify-center gap-2 text-slate-300">
            <div className="h-px w-8 sm:w-12 bg-gradient-to-r from-transparent to-amber-400/30"></div>
            <span className="text-amber-400/50 text-sm">✦</span>
            <div className="h-px w-8 sm:w-12 bg-gradient-to-l from-transparent to-amber-400/30"></div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default NotFound;