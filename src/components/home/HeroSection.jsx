import React from 'react';
import { Link } from 'react-router-dom';

const HeroSection = () => {
  const scrollToNext = () => {
    window.scrollTo({
      top: window.innerHeight,
      behavior: "smooth"
    });
  };

  return (
    <section className="relative pt-20 pb-8 px-4 min-h-screen flex items-center overflow-hidden">
      {/* Background Image with Blur */}
      <div className="absolute inset-0 -z-0">
        <img
          src="./images/product/پوستر-لیگ-قهرمانان-اروپا-768x480.jpg"
          alt="زمینه ورزشی"
          className="w-full h-full object-cover scale-110"
        />
        <div className="absolute inset-0 backdrop-blur-xs md:backdrop-blur-sm bg-black/40"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent"></div>
      </div>

      <div className="container mx-auto relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-8 lg:gap-16">
          {/* Text Content */}
          <div className="lg:w-1/2 text-center lg:text-right">
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4 leading-tight">
              فروشگاه ورزشی
              <span className="text-amber-400 block mt-1 lg:mt-2">ولیعصر</span>
            </h1>
            <p className="text-gray-200/90 text-base sm:text-lg md:text-xl mb-8 leading-relaxed max-w-2xl lg:max-w-full mx-auto lg:mx-0">
              ارائه انواع لباس، شلوار، توپ و لوازم تیم‌های ملی و باشگاهی،
              محصولات بدنسازی و اسکیت با کیفیت عالی و قیمت منصفانه
            </p>

            {/* Buttons */}
            <div className="flex flex-col sm:flex-row gap-3 md:gap-4 justify-center lg:justify-start">
              <Link to="/products" className="w-full sm:w-auto">
                <button className="w-full sm:w-auto group relative overflow-hidden bg-gradient-to-r from-amber-400 to-yellow-500 text-black px-8 py-3.5 rounded-full font-bold shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:scale-105 active:scale-95">
                  <span className="relative z-10">ورود به فروشگاه</span>
                  <div className="absolute inset-0 bg-gradient-to-r from-yellow-400 to-amber-500 transform -translate-x-full group-hover:translate-x-0 transition-transform duration-300"></div>
                </button>
              </Link>
              <Link to="/about" className="w-full sm:w-auto">
                <button className="w-full sm:w-auto border-2 border-amber-400/80 hover:border-amber-400 text-white px-8 py-3.5 rounded-full font-bold hover:bg-amber-400 hover:text-black transition-all duration-300 hover:shadow-lg">
                  ارتباط با ما
                </button>
              </Link>
            </div>

            {/* Statistics */}
            <div className="flex flex-wrap gap-4 md:gap-6 justify-center lg:justify-start mt-10">
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl px-5 py-3 min-w-[80px] text-center border border-white/5">
                <div className="text-2xl md:text-3xl font-bold text-amber-400">+۵۰۰</div>
                <div className="text-gray-300 text-xs md:text-sm mt-0.5">محصول</div>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl px-5 py-3 min-w-[80px] text-center border border-white/5">
                <div className="text-2xl md:text-3xl font-bold text-amber-400">+۱۰k</div>
                <div className="text-gray-300 text-xs md:text-sm mt-0.5">مشتری راضی</div>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl px-5 py-3 min-w-[80px] text-center border border-white/5">
                <div className="text-2xl md:text-3xl font-bold text-amber-400">۲۴/۷</div>
                <div className="text-gray-300 text-xs md:text-sm mt-0.5">پشتیبانی</div>
              </div>
            </div>
          </div>

          {/* Product Image */}
          <div className="lg:w-1/2 relative mt-6 lg:mt-0">
            <div className="relative z-10">
              <img
                src="./images/product/bnier.jpg"
                alt="فروشگاه ورزشی"
                className="rounded-2xl shadow-2xl transform rotate-2 hover:rotate-0 transition-transform duration-500 w-full max-w-md md:max-w-lg lg:max-w-full mx-auto"
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src = "https://placehold.co/600x400/1a1a2e/amber?text=محصول+ورزشی";
                }}
              />
            </div>
            {/* Light Effects */}
            <div className="absolute -bottom-6 -left-6 w-48 h-48 bg-amber-400 rounded-full filter blur-3xl opacity-20"></div>
            <div className="absolute -top-6 -right-6 w-48 h-48 bg-yellow-500 rounded-full filter blur-3xl opacity-20"></div>
          </div>
        </div>
      </div>

      {/* Scroll Down Button */}
      <button
        onClick={scrollToNext}
        className="absolute bottom-8 md:bottom-4 left-1/2 transform -translate-x-1/2 group z-20"
        aria-label="اسکرول به پایین"
      >
        <div className="relative inline-block">
          {/* Glow Effect */}
          <div className="absolute -inset-6 bg-gradient-to-r from-gray-400/20 to-gray-500/20 rounded-full blur-2xl group-hover:blur-3xl transition-all duration-500 animate-pulse"></div>

          {/* Football */}
          <div className="relative transition-all duration-300 hover:scale-110 cursor-pointer animate-bounce">
            <span className="text-7xl sm:text-8xl md:text-[5.5rem] block leading-none drop-shadow-2xl">⚽</span>

            {/* Golden Arrow */}
            <div className="hidden md:block absolute bottom-[1.8rem] sm:bottom-[2rem] right-[2rem] sm:right-[2.4rem] bg-black/70 hover:bg-gradient-to-br hover:from-amber-500 hover:to-yellow-500 transition-all duration-300 rounded-full p-1.5 sm:p-2 shadow-xl ring-2 ring-white/40 hover:ring-amber-400/80">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="w-5 h-5 sm:w-6 sm:h-6 md:w-7 md:h-7 text-white"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={3}
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 14l-7 7m0 0l-7-7m7 7V3" />
              </svg>
            </div>
          </div>

          {/* Tooltip */}
          <div className="absolute -top-14 left-1/2 transform -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-all duration-300 pointer-events-none">
            <div className="bg-black/90 backdrop-blur-md text-amber-400 text-xs sm:text-sm px-4 py-2 rounded-full font-bold shadow-xl border border-amber-400/50 whitespace-nowrap">
              اسکرول به پایین ↓
            </div>
          </div>
        </div>
      </button>
    </section>
  );
};

export default HeroSection;