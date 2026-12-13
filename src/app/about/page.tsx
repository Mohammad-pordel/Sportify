import React from 'react';
import type { Metadata } from 'next';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import ContactForm from '@/components/about/ContactForm';
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  Camera,
  Send,
  Share2,
  ArrowUpLeft,
  ShieldCheck,
  Award,
  Headphones,
} from 'lucide-react';

export const metadata: Metadata = {
  title: 'ارتباط با ما',
  description:
    'اطلاعات تماس، آدرس فروشگاه لوازم ورزشی ولیعصر در مشهد، ساعات کاری و فرم ارسال پیام.',
  alternates: {
    canonical: '/about',
  },
};

const CONTACT_ITEMS = [
  {
    icon: Phone,
    label: 'تلفن تماس',
    value: '۰۵۱-۳۷۲۵۶۴۷',
    sub: 'شنبه تا پنجشنبه ۹ تا ۱۸',
    href: 'tel:0513725647',
  },
  {
    icon: Mail,
    label: 'آدرس ایمیل',
    value: 'info@varzeshi.com',
    sub: 'پاسخگویی ظرف ۲۴ ساعت',
    href: 'mailto:info@varzeshi.com',
  },
  {
    icon: MapPin,
    label: 'آدرس فروشگاه مرکزی',
    value: 'مشهد، خیابان سعدی، پلاک ۱۲۳',
    sub: 'ساختمان مرکزی، طبقه ۵',
  },
  {
    icon: Clock,
    label: 'ساعات کاری',
    value: 'شنبه تا چهارشنبه ۹ تا ۲۳',
    sub: 'پنجشنبه‌ها ۹ تا ۱۳',
  },
];

const FEATURES = [
  {
    icon: ShieldCheck,
    title: 'ضمانت اصالت کالا',
    desc: 'تمامی محصولات با تضمین کیفیت و اصالت ارائه می‌شوند.',
  },
  {
    icon: Award,
    title: 'تنوع تجهیزات ورزشی',
    desc: 'پوشاک، کفش، توپ، مایو و لوازم تخصصی بدنسازی.',
  },
  {
    icon: Headphones,
    title: 'پشتیبانی و مشاوره',
    desc: 'راهنمایی تخصصی برای انتخاب بهترین تجهیزات متناسب با نیاز شما.',
  },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-[#0B1220] text-white" dir="rtl">
      <Header />

      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-white/[0.06] bg-gradient-to-b from-[#111c30] to-[#0B1220] pt-20 pb-14 sm:pt-28 sm:pb-20">
        <div className="pointer-events-none absolute -top-24 right-1/4 h-72 w-72 rounded-full bg-[#FFC83D]/10 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 left-1/4 h-64 w-64 rounded-full bg-[#FFC83D]/5 blur-3xl" />

        <div className="container relative z-10 mx-auto px-4 text-center">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#FFC83D]/25 bg-[#FFC83D]/10 px-4 py-1.5 backdrop-blur-sm">
            <span className="h-2 w-2 animate-pulse rounded-full bg-[#FFC83D]" />
            <span className="text-xs font-medium text-[#FFC83D] sm:text-sm">
              ما همیشه در دسترسیم
            </span>
          </div>

          <h1 className="mb-4 text-3xl font-extrabold tracking-tight text-white sm:text-4xl md:text-5xl">
            ارتباط با <span className="text-[#FFC83D]">ورزشی ولیعصر</span>
          </h1>
          <p className="mx-auto max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base md:text-lg">
            خوشحال می‌شویم نظرات، پیشنهادات و سوالات شما را بشنویم. تیم پشتیبانی ما آماده پاسخگویی و
            مشاوره به شماست.
          </p>

          {/* Feature Pills */}
          <div className="mx-auto mt-10 grid max-w-4xl grid-cols-1 gap-3 sm:grid-cols-3 sm:gap-4">
            {FEATURES.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="flex items-start gap-3 rounded-2xl border border-white/[0.07] bg-[#17263A]/60 p-4 text-right backdrop-blur-sm"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FFC83D]/15 text-[#FFC83D]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h2 className="text-sm font-bold text-white">{item.title}</h2>
                    <p className="mt-0.5 text-xs leading-relaxed text-slate-400">{item.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Main Content */}
      <main className="container mx-auto px-3 py-10 sm:px-4 sm:py-14 lg:py-16">
        <div className="mx-auto grid max-w-6xl gap-6 lg:grid-cols-12 lg:gap-8">
          {/* Contact Form */}
          <div className="lg:col-span-7">
            <ContactForm />
          </div>

          {/* Contact Info & Socials */}
          <div className="space-y-6 lg:col-span-5">
            {/* Contact Details Card */}
            <div className="rounded-2xl border border-white/[0.08] bg-[#17263A]/85 p-5 shadow-2xl sm:p-7">
              <div className="mb-6 flex items-center gap-3">
                <span className="h-6 w-1 rounded-full bg-[#FFC83D]" />
                <h2 className="text-lg font-bold text-white sm:text-xl">اطلاعات تماس</h2>
              </div>

              <div className="space-y-4">
                {CONTACT_ITEMS.map((item) => {
                  const Icon = item.icon;
                  const content = (
                    <div className="group flex items-start gap-3.5 rounded-xl border border-white/[0.04] bg-[#0B1220]/50 p-3.5 transition-all hover:border-[#FFC83D]/30 hover:bg-[#0B1220]/80">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FFC83D]/15 text-[#FFC83D] transition-colors group-hover:bg-[#FFC83D] group-hover:text-[#0B1220] sm:h-11 sm:w-11">
                        <Icon className="h-5 w-5" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="text-xs text-slate-400">{item.label}</p>
                        <p className="mt-0.5 truncate text-sm font-semibold text-white sm:text-base">
                          {item.value}
                        </p>
                        <p className="mt-0.5 text-[11px] text-slate-400 sm:text-xs">{item.sub}</p>
                      </div>
                    </div>
                  );

                  return item.href ? (
                    <a key={item.label} href={item.href} className="block">
                      {content}
                    </a>
                  ) : (
                    <div key={item.label}>{content}</div>
                  );
                })}
              </div>
            </div>

            {/* Social Media Card */}
            <div className="rounded-2xl border border-white/[0.08] bg-[#17263A]/85 p-5 shadow-2xl sm:p-7">
              <div className="mb-4 flex items-center gap-2.5">
                <Share2 className="h-5 w-5 text-[#FFC83D]" />
                <h2 className="text-base font-bold text-white sm:text-lg">
                  ما را در شبکه‌های اجتماعی دنبال کنید
                </h2>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <a
                  href="#"
                  className="group flex items-center justify-center gap-2.5 rounded-xl border border-white/[0.06] bg-[#0B1220]/60 px-4 py-3 text-sm font-medium text-slate-200 transition-all hover:border-[#FFC83D]/40 hover:bg-[#FFC83D]/10 hover:text-[#FFC83D]"
                >
                  <Camera className="h-4 w-4 text-[#FFC83D]" />
                  <span>اینستاگرام</span>
                </a>
                <a
                  href="#"
                  className="group flex items-center justify-center gap-2.5 rounded-xl border border-white/[0.06] bg-[#0B1220]/60 px-4 py-3 text-sm font-medium text-slate-200 transition-all hover:border-[#FFC83D]/40 hover:bg-[#FFC83D]/10 hover:text-[#FFC83D]"
                >
                  <Send className="h-4 w-4 text-[#FFC83D]" />
                  <span>تلگرام</span>
                </a>
              </div>
            </div>

            {/* Location Banner */}
            <div className="relative overflow-hidden rounded-2xl border border-[#FFC83D]/30 bg-gradient-to-br from-[#FFC83D] to-[#f59e0b] p-5 text-[#0B1220] shadow-xl sm:p-6">
              <div className="pointer-events-none absolute -bottom-8 -left-8 h-32 w-32 rounded-full bg-white/20 blur-2xl" />
              <div className="relative z-10">
                <div className="mb-2 flex items-center gap-2">
                  <MapPin className="h-5 w-5" />
                  <span className="text-xs font-bold uppercase tracking-wide">
                    موقعیت فروشگاه روی نقشه
                  </span>
                </div>
                <p className="text-base font-extrabold sm:text-lg">مشهد، خیابان سعدی، پلاک ۱۲۳</p>
                <a
                  href="https://maps.google.com/?q=Mashhad+Saadi+Street"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex items-center gap-1.5 rounded-xl bg-[#0B1220] px-4 py-2 text-xs font-semibold text-[#FFC83D] transition-transform hover:scale-[1.02] sm:text-sm"
                >
                  <span>مشاهده در گوگل مپ</span>
                  <ArrowUpLeft className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
