import React from 'react';
import Header from './../components/layout/Header';
import Footer from './../components/layout/Footer';

const ContactUs = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-white via-slate-50 to-slate-100">
      <Header />
      
      {/* Hero Section */}
      <div className="relative mt-14 sm:mt-16 bg-slate-900 text-white overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-amber-500/20 to-transparent"></div>
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-amber-400/10 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-32 -left-32 w-80 h-80 bg-amber-500/5 rounded-full blur-3xl"></div>
        <div className="container mx-auto px-4 py-16 sm:py-20 md:py-24 relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 bg-amber-500/20 backdrop-blur-sm px-4 py-2 rounded-full mb-5 sm:mb-6 border border-amber-500/10">
              <div className="w-2 h-2 bg-amber-400 rounded-full animate-pulse"></div>
              <span className="text-amber-400 text-xs sm:text-sm font-medium">ما همیشه در دسترسیم</span>
            </div>
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 sm:mb-6 bg-gradient-to-r from-white to-amber-400 bg-clip-text text-transparent">
              ارتباط با ما
            </h1>
            <p className="text-sm sm:text-base md:text-lg text-slate-300 leading-relaxed max-w-2xl mx-auto px-4">
              خوشحال می‌شیم نظرات، پیشنهادات و سوالات شما رو بشنویم. تیم ما آماده پاسخگویی به شماست.
            </p>
          </div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-16 sm:h-20 bg-gradient-to-t from-slate-100 to-transparent"></div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-3 sm:px-4 py-10 sm:py-12 md:py-16">
        <div className="grid lg:grid-cols-2 gap-8 md:gap-10 lg:gap-12 max-w-6xl mx-auto">
          
          {/* Contact Form */}
          <div className="bg-white rounded-2xl shadow-xl p-6 sm:p-8 border border-slate-200/80 hover:shadow-2xl transition-shadow duration-300">
            <div className="flex items-center gap-3 mb-6 sm:mb-8">
              <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-br from-amber-400 to-yellow-500 rounded-xl flex items-center justify-center shadow-lg shadow-amber-500/20">
                <span className="text-xl sm:text-2xl text-slate-900">✉️</span>
              </div>
              <div>
                <h2 className="text-xl sm:text-2xl font-bold text-slate-800">ارسال پیام</h2>
                <p className="text-slate-500 text-xs sm:text-sm">همین حالا برامون بنویسید</p>
              </div>
            </div>

            <form className="space-y-4 sm:space-y-5">
              <div>
                <label className="block text-slate-700 font-semibold text-sm sm:text-base mb-1.5 sm:mb-2">
                  نام و نام خانوادگی
                </label>
                <input
                  type="text"
                  placeholder="مثال: علی رضایی"
                  className="w-full px-4 py-2.5 sm:py-3 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-400 focus:border-transparent transition-all duration-300 text-sm sm:text-base placeholder:text-slate-400 bg-slate-50/50 hover:bg-white focus:bg-white"
                  dir="rtl"
                />
              </div>

              <div>
                <label className="block text-slate-700 font-semibold text-sm sm:text-base mb-1.5 sm:mb-2">
                  آدرس ایمیل
                </label>
                <input
                  type="email"
                  placeholder="example@email.com"
                  className="w-full px-4 py-2.5 sm:py-3 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-400 focus:border-transparent transition-all duration-300 text-sm sm:text-base placeholder:text-slate-400 bg-slate-50/50 hover:bg-white focus:bg-white"
                  dir="ltr"
                />
              </div>

              <div>
                <label className="block text-slate-700 font-semibold text-sm sm:text-base mb-1.5 sm:mb-2">
                  موضوع
                </label>
                <input
                  type="text"
                  placeholder="چطور می‌تونیم کمک کنیم؟"
                  className="w-full px-4 py-2.5 sm:py-3 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-400 focus:border-transparent transition-all duration-300 text-sm sm:text-base placeholder:text-slate-400 bg-slate-50/50 hover:bg-white focus:bg-white"
                  dir="rtl"
                />
              </div>

              <div>
                <label className="block text-slate-700 font-semibold text-sm sm:text-base mb-1.5 sm:mb-2">
                  پیام شما
                </label>
                <textarea
                  rows="4"
                  placeholder="متن پیام خود را بنویسید..."
                  className="w-full px-4 py-2.5 sm:py-3 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-400 focus:border-transparent transition-all duration-300 text-sm sm:text-base placeholder:text-slate-400 bg-slate-50/50 hover:bg-white focus:bg-white resize-none min-h-[120px]"
                  dir="rtl"
                ></textarea>
              </div>

              <button className="w-full bg-gradient-to-r from-slate-900 to-slate-800 text-white py-3 sm:py-3.5 rounded-xl font-bold text-sm sm:text-base hover:shadow-xl hover:shadow-slate-900/20 transition-all duration-300 transform hover:scale-[1.02] active:scale-95 flex items-center justify-center gap-2 group">
                <span>ارسال پیام</span>
                <span className="group-hover:translate-x-1 transition-transform duration-300">📤</span>
              </button>
            </form>
          </div>

          {/* Contact Information */}
          <div className="space-y-5 sm:space-y-6">
            {/* Main Info Card */}
            <div className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-2xl shadow-xl p-6 sm:p-8 text-white hover:shadow-2xl transition-shadow duration-300">
              <h3 className="text-xl sm:text-2xl font-bold mb-5 sm:mb-6 flex items-center gap-3">
                <span>اطلاعات تماس</span>
                <div className="w-1 h-6 sm:h-8 bg-amber-400 rounded-full"></div>
              </h3>
              
              <div className="space-y-4 sm:space-y-5">
                <div className="flex items-start gap-3 sm:gap-4 group cursor-pointer transition-all duration-300 hover:translate-x-1">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 bg-amber-500/20 rounded-xl flex items-center justify-center group-hover:bg-amber-400 transition-all duration-300 flex-shrink-0">
                    <span className="text-xl sm:text-2xl text-amber-400 group-hover:text-slate-900 transition-colors duration-300">📞</span>
                  </div>
                  <div>
                    <p className="text-slate-400 text-xs sm:text-sm">تلفن تماس</p>
                    <p className="text-base sm:text-lg font-semibold text-white">۰۵۱-۳۷۲۵۶۴۷</p>
                    <p className="text-slate-400 text-[10px] sm:text-xs">شنبه تا پنجشنبه ۹ تا ۱۸</p>
                  </div>
                </div>

                <div className="flex items-start gap-3 sm:gap-4 group cursor-pointer transition-all duration-300 hover:translate-x-1">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 bg-amber-500/20 rounded-xl flex items-center justify-center group-hover:bg-amber-400 transition-all duration-300 flex-shrink-0">
                    <span className="text-xl sm:text-2xl text-amber-400 group-hover:text-slate-900 transition-colors duration-300">✉️</span>
                  </div>
                  <div>
                    <p className="text-slate-400 text-xs sm:text-sm">آدرس ایمیل</p>
                    <p className="text-base sm:text-lg font-semibold text-white">info@varzeshi.com</p>
                    <p className="text-slate-400 text-[10px] sm:text-xs">پاسخگویی ظرف ۲۴ ساعت</p>
                  </div>
                </div>

                <div className="flex items-start gap-3 sm:gap-4 group cursor-pointer transition-all duration-300 hover:translate-x-1">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 bg-amber-500/20 rounded-xl flex items-center justify-center group-hover:bg-amber-400 transition-all duration-300 flex-shrink-0">
                    <span className="text-xl sm:text-2xl text-amber-400 group-hover:text-slate-900 transition-colors duration-300">📍</span>
                  </div>
                  <div>
                    <p className="text-slate-400 text-xs sm:text-sm">آدرس دفتر مرکزی</p>
                    <p className="text-base sm:text-lg font-semibold text-white">مشهد، خیابان سعدی، پلاک ۱۲۳</p>
                    <p className="text-slate-400 text-[10px] sm:text-xs">ساختمان مرکزی، طبقه ۵</p>
                  </div>
                </div>

                <div className="flex items-start gap-3 sm:gap-4 group cursor-pointer transition-all duration-300 hover:translate-x-1">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 bg-amber-500/20 rounded-xl flex items-center justify-center group-hover:bg-amber-400 transition-all duration-300 flex-shrink-0">
                    <span className="text-xl sm:text-2xl text-amber-400 group-hover:text-slate-900 transition-colors duration-300">🕐</span>
                  </div>
                  <div>
                    <p className="text-slate-400 text-xs sm:text-sm">ساعات کاری</p>
                    <p className="text-base sm:text-lg font-semibold text-white">شنبه تا چهارشنبه ۹ تا ۲۳</p>
                    <p className="text-slate-400 text-[10px] sm:text-xs">پنجشنبه‌ها ۹ تا ۱۳</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Social Media */}
            <div className="bg-white rounded-2xl shadow-xl p-6 sm:p-8 border border-slate-200/80 hover:shadow-2xl transition-shadow duration-300">
              <h3 className="text-base sm:text-xl font-bold text-slate-800 mb-4 sm:mb-6 flex items-center gap-2">
                <span>ما را در شبکه‌های اجتماعی دنبال کنید</span>
                <span className="text-amber-500">📱</span>
              </h3>
              <div className="flex gap-3 sm:gap-4">
                <a href="#" className="flex-1 bg-slate-100 hover:bg-slate-900 p-3 sm:p-4 rounded-xl text-center group transition-all duration-300 hover:shadow-lg">
                  <span className="text-2xl sm:text-3xl block text-slate-600 group-hover:text-amber-400 transition-colors duration-300">📷</span>
                  <span className="text-[10px] sm:text-xs text-slate-400 group-hover:text-white transition-colors duration-300 mt-1 block">اینستاگرام</span>
                </a>
                <a href="#" className="flex-1 bg-slate-100 hover:bg-slate-900 p-3 sm:p-4 rounded-xl text-center group transition-all duration-300 hover:shadow-lg">
                  <span className="text-2xl sm:text-3xl block text-slate-600 group-hover:text-amber-400 transition-colors duration-300">💼</span>
                  <span className="text-[10px] sm:text-xs text-slate-400 group-hover:text-white transition-colors duration-300 mt-1 block">لینکدین</span>
                </a>
                <a href="#" className="flex-1 bg-slate-100 hover:bg-slate-900 p-3 sm:p-4 rounded-xl text-center group transition-all duration-300 hover:shadow-lg">
                  <span className="text-2xl sm:text-3xl block text-slate-600 group-hover:text-amber-400 transition-colors duration-300">🐦</span>
                  <span className="text-[10px] sm:text-xs text-slate-400 group-hover:text-white transition-colors duration-300 mt-1 block">توییتر</span>
                </a>
                <a href="#" className="flex-1 bg-slate-100 hover:bg-slate-900 p-3 sm:p-4 rounded-xl text-center group transition-all duration-300 hover:shadow-lg">
                  <span className="text-2xl sm:text-3xl block text-slate-600 group-hover:text-amber-400 transition-colors duration-300">✈️</span>
                  <span className="text-[10px] sm:text-xs text-slate-400 group-hover:text-white transition-colors duration-300 mt-1 block">تلگرام</span>
                </a>
              </div>
            </div>

            {/* Map Card */}
            <div className="bg-gradient-to-r from-amber-400 to-yellow-500 rounded-2xl shadow-xl p-6 sm:p-8 text-slate-900 overflow-hidden relative hover:shadow-2xl transition-shadow duration-300">
              <div className="absolute -right-6 -bottom-6 w-32 h-32 bg-white/10 rounded-full blur-2xl"></div>
              <div className="absolute -left-6 -top-6 w-24 h-24 bg-white/5 rounded-full blur-2xl"></div>
              <div className="relative z-10">
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-2xl">📍</span>
                  <p className="text-sm font-bold">موقعیت ما روی نقشه</p>
                </div>
                <p className="text-base sm:text-lg font-bold">مشهد، خیابان سعدی، پلاک ۱۲۳</p>
                <div className="mt-4 h-2 w-full bg-white/30 rounded-full overflow-hidden">
                  <div className="h-full w-2/3 bg-white rounded-full animate-pulse"></div>
                </div>
                <button className="mt-4 text-sm font-bold underline hover:no-underline transition-all duration-300 hover:scale-105">
                  مشاهده در نقشه ←
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <Footer />
    </div>
  );
};

export default ContactUs;