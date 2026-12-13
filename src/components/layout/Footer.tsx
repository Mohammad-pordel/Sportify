'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  Shirt,
  Waves,
  Dumbbell,
  ChevronLeft,
  Phone,
  MapPin,
  Mail,
  Clock,
  Send,
  Truck,
  ShieldCheck,
  Headset,
  Award,
  CheckCircle2,
  AlertCircle,
} from 'lucide-react';
import { FaInstagram, FaTelegram, FaWhatsapp, FaXTwitter, FaFutbol } from 'react-icons/fa6';
import { MdElectricScooter } from 'react-icons/md';

interface NewsletterStatus {
  type: 'success' | 'error';
  message: string;
}

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterStatus, setNewsletterStatus] = useState<NewsletterStatus | null>(null);

  const trustFeatures = [
    {
      title: 'ارسال سریع و مطمئن',
      description: 'تحویل اکسپرس به سراسر کشور',
      Icon: Truck,
    },
    {
      title: 'ضمانت اصالت کالا',
      description: 'تضمین کیفیت و برندهای معتبر',
      Icon: ShieldCheck,
    },
    {
      title: 'مشاوره تخصصی',
      description: 'پاسخگویی و راهنمایی خرید',
      Icon: Headset,
    },
    {
      title: 'تنوع و قیمت مناسب',
      description: 'تجهیزات حرفه‌ای و استاندارد',
      Icon: Award,
    },
  ];

  const categories = [
    { name: 'توپ', path: '/products?category=توپ', Icon: FaFutbol },
    { name: 'پوشاک', path: '/products?category=پوشاک', Icon: Shirt },
    { name: 'مایو', path: '/products?category=مایو', Icon: Waves },
    { name: 'اسکوتر', path: '/products?category=اسکوتر', Icon: MdElectricScooter },
    { name: 'بدنسازی', path: '/products?category=بدنسازی', Icon: Dumbbell },
  ];

  const quickLinks = [
    { name: 'خانه', path: '/' },
    { name: 'محصولات', path: '/products' },
    { name: 'سبد خرید', path: '/cart' },
    { name: 'ورود / ثبت نام', path: '/register' },
    { name: 'ارتباط با ما', path: '/about' },
  ];

  const socialLinks = [
    {
      name: 'اینستاگرام',
      Icon: FaInstagram,
      url: '#',
      hoverClass: 'hover:border-pink-500/40 hover:bg-pink-500/15 hover:text-pink-400',
    },
    {
      name: 'تلگرام',
      Icon: FaTelegram,
      url: '#',
      hoverClass: 'hover:border-sky-500/40 hover:bg-sky-500/15 hover:text-sky-400',
    },
    {
      name: 'واتساپ',
      Icon: FaWhatsapp,
      url: '#',
      hoverClass: 'hover:border-emerald-500/40 hover:bg-emerald-500/15 hover:text-emerald-400',
    },
    {
      name: 'توییتر',
      Icon: FaXTwitter,
      url: '#',
      hoverClass: 'hover:border-white/30 hover:bg-white/10 hover:text-white',
    },
  ];

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!newsletterEmail.trim()) {
      setNewsletterStatus({
        type: 'error',
        message: 'لطفا ایمیل خود را وارد کنید',
      });
      return;
    }

    if (!newsletterEmail.includes('@') || !newsletterEmail.includes('.')) {
      setNewsletterStatus({
        type: 'error',
        message: 'لطفا یک ایمیل معتبر وارد کنید',
      });
      return;
    }

    setNewsletterStatus({
      type: 'success',
      message: 'با موفقیت در خبرنامه ثبت شدید!',
    });

    setNewsletterEmail('');

    setTimeout(() => {
      setNewsletterStatus(null);
    }, 5000);
  };

  return (
    <footer
      dir="rtl"
      className="hidden md:block relative overflow-hidden border-t border-white/[0.08] bg-navy-950 text-white"
    >
      {/* Top accent line */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-amber-400/50 to-transparent" />

      {/* Ambient background glows */}
      <div className="pointer-events-none absolute -right-40 -top-40 h-96 w-96 rounded-full bg-amber-500/[0.05] blur-[120px]" />
      <div className="pointer-events-none absolute -bottom-40 -left-40 h-96 w-96 rounded-full bg-navy-500/[0.08] blur-[120px]" />

      <div className="relative mx-auto w-full max-w-7xl px-6 pb-8 pt-10 lg:px-8 lg:pt-12">
        {/* TRUST / VALUE PROPOSITION BAR */}
        <div className="mb-10 grid grid-cols-2 gap-3 border-b border-white/[0.07] pb-10 lg:grid-cols-4 lg:gap-5">
          {trustFeatures.map(({ title, description, Icon }) => (
            <div
              key={title}
              className="group flex items-center gap-3.5 rounded-2xl border border-white/[0.06] bg-white/[0.02] px-4 py-3.5 transition-all duration-300 hover:border-amber-400/25 hover:bg-white/[0.04]"
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-amber-400/20 bg-amber-400/10 text-amber-400 transition-transform duration-300 group-hover:scale-105">
                <Icon className="h-5 w-5" strokeWidth={1.75} />
              </div>
              <div className="min-w-0">
                <p className="truncate text-xs font-bold text-white lg:text-sm">{title}</p>
                <p className="mt-0.5 truncate text-[11px] text-slate-400">{description}</p>
              </div>
            </div>
          ))}
        </div>

        {/* MAIN FOOTER GRID */}
        <div className="grid grid-cols-12 gap-y-10 lg:gap-x-8 xl:gap-x-10">
          {/* BRAND COLUMN */}
          <div className="col-span-12 flex flex-col items-start lg:col-span-4">
            <Link href="/" className="group mb-4 flex items-center gap-3">
              <div className="h-11 w-11 shrink-0 overflow-hidden rounded-xl border border-amber-400/30 bg-navy-900 shadow-lg shadow-amber-500/15 transition-transform duration-300 group-hover:scale-105">
                <img
                  src="/images/product/logo.jpg"
                  alt="لوگوی فروشگاه ورزشی ولیعصر"
                  className="h-full w-full object-cover"
                />
              </div>
              <div>
                <h3 className="text-base font-bold tracking-tight text-white lg:text-lg">
                  فروشگاه ورزشی ولیعصر
                </h3>
                <p className="text-[11px] font-medium text-amber-400/90">
                  تجهیزات و پوشاک تخصصی ورزش
                </p>
              </div>
            </Link>

            <p className="max-w-sm text-xs leading-6 text-slate-400 lg:text-sm lg:leading-7">
              ارائه‌دهنده برترین محصولات و تجهیزات ورزشی با ضمانت کیفیت، قیمت مناسب و ارسال سریع به سراسر کشور.
            </p>

            {/* SOCIAL LINKS */}
            <div className="mt-6">
              <p className="mb-2.5 text-[11px] font-semibold text-slate-400">
                ما را در شبکه‌های اجتماعی دنبال کنید
              </p>
              <div className="flex items-center gap-2.5">
                {socialLinks.map(({ name, Icon, url, hoverClass }) => (
                  <a
                    key={name}
                    href={url}
                    aria-label={name}
                    title={name}
                    className={`flex h-9 w-9 items-center justify-center rounded-xl border border-white/[0.08] bg-white/[0.03] text-slate-300 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg active:scale-95 ${hoverClass}`}
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* CATEGORIES COLUMN */}
          <div className="col-span-6 lg:col-span-2">
            <h4 className="mb-5 flex items-center gap-2 text-sm font-bold text-white">
              <span className="h-4 w-1 rounded-full bg-amber-400" />
              دسته‌بندی‌ها
            </h4>

            <ul className="space-y-3">
              {categories.map(({ name, path, Icon }) => (
                <li key={name}>
                  <Link
                    href={path}
                    className="group flex items-center gap-2.5 text-xs text-slate-400 transition-colors duration-200 hover:text-amber-400 lg:text-sm"
                  >
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-white/[0.06] bg-white/[0.03] text-slate-400 transition-all duration-200 group-hover:border-amber-400/30 group-hover:bg-amber-400/10 group-hover:text-amber-400">
                      <Icon className="h-3.5 w-3.5" />
                    </span>
                    <span className="transition-transform duration-200 group-hover:-translate-x-0.5">
                      {name}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* QUICK LINKS COLUMN */}
          <div className="col-span-6 lg:col-span-2">
            <h4 className="mb-5 flex items-center gap-2 text-sm font-bold text-white">
              <span className="h-4 w-1 rounded-full bg-amber-400" />
              دسترسی سریع
            </h4>

            <ul className="space-y-3">
              {quickLinks.map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.path}
                    className="group flex items-center gap-2 py-0.5 text-xs text-slate-400 transition-colors duration-200 hover:text-amber-400 lg:text-sm"
                  >
                    <ChevronLeft
                      className="h-3.5 w-3.5 shrink-0 text-amber-400/70 transition-transform duration-200 group-hover:-translate-x-1 group-hover:text-amber-400"
                      strokeWidth={2}
                    />
                    <span>{item.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* CONTACT + NEWSLETTER COLUMN */}
          <div className="col-span-12 lg:col-span-4">
            <h4 className="mb-5 flex items-center gap-2 text-sm font-bold text-white">
              <span className="h-4 w-1 rounded-full bg-amber-400" />
              تماس با ما
            </h4>

            <ul className="space-y-3 text-xs text-slate-300 lg:text-sm">
              <li>
                <a
                  href="tel:0513725647"
                  className="group flex items-center gap-3 transition-colors hover:text-amber-400"
                >
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/[0.07] bg-white/[0.03] text-amber-400 transition-colors group-hover:border-amber-400/30 group-hover:bg-amber-400/10">
                    <Phone className="h-4 w-4" strokeWidth={1.75} />
                  </span>
                  <span dir="ltr" className="font-medium">
                    ۰۵۱-۳۷۲۵۶۴۷
                  </span>
                </a>
              </li>

              <li className="flex items-center gap-3">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/[0.07] bg-white/[0.03] text-amber-400">
                  <MapPin className="h-4 w-4" strokeWidth={1.75} />
                </span>
                <span className="text-slate-300">مشهد، خیابان سعدی، پلاک ۱۲۳</span>
              </li>

              <li>
                <a
                  href="mailto:info@varzeshi.com"
                  className="group flex items-center gap-3 transition-colors hover:text-amber-400"
                >
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/[0.07] bg-white/[0.03] text-amber-400 transition-colors group-hover:border-amber-400/30 group-hover:bg-amber-400/10">
                    <Mail className="h-4 w-4" strokeWidth={1.75} />
                  </span>
                  <span dir="ltr" className="break-all font-medium">
                    info@varzeshi.com
                  </span>
                </a>
              </li>

              <li className="flex items-center gap-3">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/[0.07] bg-white/[0.03] text-amber-400">
                  <Clock className="h-4 w-4" strokeWidth={1.75} />
                </span>
                <span className="text-xs text-slate-400">شنبه تا پنج‌شنبه: ۹ تا ۱۸</span>
              </li>
            </ul>

            {/* NEWSLETTER CARD */}
            <div className="mt-6 rounded-2xl border border-white/[0.08] bg-white/[0.025] p-4 backdrop-blur-sm">
              <div className="mb-2.5 flex items-center gap-2">
                <Mail className="h-4 w-4 text-amber-400" strokeWidth={1.75} />
                <span className="text-xs font-bold text-white">عضویت در خبرنامه</span>
              </div>
              <p className="mb-3 text-[11px] leading-5 text-slate-400">
                از جدیدترین محصولات و تخفیف‌های ویژه مطلع شوید.
              </p>

              <form onSubmit={handleNewsletterSubmit}>
                <div className="flex items-center gap-2">
                  <input
                    type="email"
                    placeholder="ایمیل خود را وارد کنید"
                    value={newsletterEmail}
                    onChange={(e) => setNewsletterEmail(e.target.value)}
                    className="min-w-0 flex-1 rounded-xl border border-white/[0.1] bg-navy-900/80 px-3.5 py-2.5 text-xs text-white outline-none transition-all placeholder:text-slate-500 focus:border-amber-400/70 focus:ring-2 focus:ring-amber-400/20"
                    dir="ltr"
                  />

                  <button
                    type="submit"
                    aria-label="ثبت در خبرنامه"
                    className="flex shrink-0 items-center gap-1.5 rounded-xl bg-gradient-to-r from-amber-400 to-amber-500 px-4 py-2.5 text-xs font-bold text-navy-950 shadow-md shadow-amber-500/15 transition-all duration-200 hover:brightness-105 active:scale-95"
                  >
                    <span>ثبت</span>
                    <Send className="h-3.5 w-3.5" strokeWidth={2} />
                  </button>
                </div>

                {newsletterStatus && (
                  <div
                    className={`mt-2.5 flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-[11px] ${
                      newsletterStatus.type === 'success'
                        ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                        : 'bg-rose-500/10 text-rose-400 border border-rose-500/20'
                    }`}
                  >
                    {newsletterStatus.type === 'success' ? (
                      <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />
                    ) : (
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                    )}
                    <span>{newsletterStatus.message}</span>
                  </div>
                )}
              </form>
            </div>
          </div>
        </div>

        {/* BOTTOM BAR */}
        <div className="mt-10 flex flex-row items-center justify-between gap-4 border-t border-white/[0.07] pt-6 text-xs">
          <p className="text-slate-500">
            &copy; {currentYear} فروشگاه ورزشی ولیعصر. تمامی حقوق محفوظ است.
          </p>

          <div className="flex items-center gap-4 text-slate-500">
            <Link href="/about" className="transition-colors hover:text-slate-300">
              حریم خصوصی
            </Link>
            <span className="h-3.5 w-px bg-white/10" />
            <Link href="/about" className="transition-colors hover:text-slate-300">
              شرایط استفاده
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
