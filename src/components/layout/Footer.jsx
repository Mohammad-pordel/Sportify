import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  const currentYear = new Date().getFullYear();
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterStatus, setNewsletterStatus] = useState(null);

  const categories = [
    { name: 'توپ', path: '/products?category=توپ', icon: '⚽' },
    { name: 'پوشاک', path: '/products?category=پوشاک', icon: '👕' },
    { name: 'مایو', path: '/products?category=مایو', icon: '🏊' },
    { name: 'اسکوتر', path: '/products?category=اسکوتر', icon: '🛴' },
    { name: 'بدنسازی', path: '/products?category=بدنسازی', icon: '💪' },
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
      name: 'instagram',
      icon: '📷',
      url: '#',
      color: 'hover:bg-pink-600',
    },
    {
      name: 'telegram',
      icon: '✈️',
      url: '#',
      color: 'hover:bg-blue-500',
    },
    {
      name: 'whatsapp',
      icon: '💬',
      url: '#',
      color: 'hover:bg-green-500',
    },
    {
      name: 'twitter',
      icon: '🐦',
      url: '#',
      color: 'hover:bg-blue-400',
    },
  ];

  const handleNewsletterSubmit = (e) => {
    e.preventDefault();

    if (!newsletterEmail.trim()) {
      setNewsletterStatus({
        type: 'error',
        message: 'لطفا ایمیل خود را وارد کنید',
      });
      return;
    }

    if (
      !newsletterEmail.includes('@') ||
      !newsletterEmail.includes('.')
    ) {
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
    <footer className="relative overflow-hidden border-t border-amber-500/10 bg-gradient-to-b from-gray-950 via-gray-900 to-gray-950 text-white">

      {/* Decorative Background */}
      <div className="pointer-events-none absolute -right-32 -top-32 h-72 w-72 rounded-full bg-amber-500/[0.035] blur-3xl" />
      <div className="pointer-events-none absolute -bottom-32 -left-32 h-72 w-72 rounded-full bg-amber-500/[0.025] blur-3xl" />

      <div className="relative mx-auto w-full max-w-7xl px-4 py-10 sm:px-6 sm:py-12 lg:px-8 lg:py-16">

        {/* =====================================================
            MAIN FOOTER GRID
        ====================================================== */}

        <div className="
          grid
          grid-cols-2
          gap-x-5
          gap-y-10
          sm:gap-x-8
          sm:gap-y-12
          lg:grid-cols-4
          lg:gap-8
          xl:gap-12
        ">

          {/* =====================================================
              BRAND
          ====================================================== */}

          <div className="
            col-span-2
            flex
            flex-col
            items-center
            text-center
            lg:col-span-1
            lg:items-start
            lg:text-right
          ">

            <div className="mb-4 flex items-center gap-3">

              <div className="
                flex
                h-11
                w-11
                shrink-0
                items-center
                justify-center
                rounded-xl
                bg-gradient-to-br
                from-amber-400
                to-amber-600
                shadow-lg
                shadow-amber-500/20
              ">
                <span className="text-xl font-bold text-black">
                  و
                </span>
              </div>

              <h3 className="
                text-base
                font-bold
                text-white
                sm:text-lg
              ">
                فروشگاه ورزشی ولیعصر
              </h3>

            </div>

            <p className="
              max-w-xs
              text-xs
              leading-6
              text-gray-400
              sm:text-sm
              sm:leading-7
              lg:text-right
          ">
              بهترین فروشگاه محصولات ورزشی با کیفیت عالی و قیمت مناسب
            </p>

            {/* Social Links */}

            <div className="mt-5 flex gap-2.5">

              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.url}
                  aria-label={social.name}
                  className={`
                    flex
                    h-9
                    w-9
                    items-center
                    justify-center
                    rounded-xl
                    border
                    border-gray-700/50
                    bg-gray-800/50
                    backdrop-blur-sm
                    transition-all
                    duration-300
                    hover:-translate-y-1
                    hover:border-transparent
                    hover:shadow-lg
                    active:scale-95
                    sm:h-10
                    sm:w-10
                    ${social.color}
                  `}
                >
                  <span className="text-base sm:text-lg">
                    {social.icon}
                  </span>
                </a>
              ))}

            </div>

          </div>

          {/* =====================================================
              CATEGORIES
          ====================================================== */}

          <div className="
            flex
            flex-col
            items-center
            text-center
            lg:items-start
            lg:text-right
          ">

            <h3 className="
              mb-5
              flex
              items-center
              gap-2
              text-xs
              font-bold
              text-amber-400
              sm:text-sm
            ">

              <span className="
                h-5
                w-1.5
                rounded-full
                bg-amber-400
              " />

              دسته‌بندی‌ها

            </h3>

            <ul className="space-y-3">

              {categories.map((item) => (
                <li key={item.name}>

                  <Link
                    to={item.path}
                    className="
                      group
                      flex
                      items-center
                      justify-center
                      gap-2
                      text-xs
                      text-gray-400
                      transition-colors
                      duration-300
                      hover:text-amber-400
                      sm:text-sm
                      lg:justify-start
                    "
                  >

                    <span className="
                      text-sm
                      transition-transform
                      duration-300
                      group-hover:scale-110
                    ">
                      {item.icon}
                    </span>

                    <span className="
                      transition-transform
                      duration-300
                      group-hover:-translate-x-0.5
                    ">
                      {item.name}
                    </span>

                  </Link>

                </li>
              ))}

            </ul>

          </div>

          {/* =====================================================
              QUICK LINKS
          ====================================================== */}

          <div className="
            flex
            flex-col
            items-center
            text-center
            lg:items-start
            lg:text-right
          ">

            <h3 className="
              mb-5
              flex
              items-center
              gap-2
              text-xs
              font-bold
              text-amber-400
              sm:text-sm
            ">

              <span className="
                h-5
                w-1.5
                rounded-full
                bg-amber-400
              " />

              دسترسی سریع

            </h3>

            <ul className="space-y-3">

              {quickLinks.map((item) => (
                <li key={item.name}>

                  <Link
                    to={item.path}
                    className="
                      group
                      flex
                      items-center
                      justify-center
                      gap-2
                      text-xs
                      text-gray-400
                      transition-colors
                      duration-300
                      hover:text-amber-400
                      sm:text-sm
                      lg:justify-start
                    "
                  >

                    <span className="
                      text-[10px]
                      text-amber-400
                      transition-transform
                      duration-300
                      group-hover:-translate-x-1
                    ">
                      ▸
                    </span>

                    <span>
                      {item.name}
                    </span>

                  </Link>

                </li>
              ))}

            </ul>

          </div>

          {/* =====================================================
              CONTACT + NEWSLETTER
          ====================================================== */}

          <div className="
            col-span-2
            flex
            flex-col
            items-center
            text-center
            lg:col-span-1
            lg:items-start
            lg:text-right
          ">

            <h3 className="
              mb-5
              flex
              items-center
              gap-2
              text-xs
              font-bold
              text-amber-400
              sm:text-sm
            ">

              <span className="
                h-5
                w-1.5
                rounded-full
                bg-amber-400
              " />

              تماس با ما

            </h3>

            <ul className="
              w-full
              space-y-3
              text-xs
              text-gray-400
              sm:text-sm
            ">

              {/* Phone */}

              <li className="
                flex
                items-center
                justify-center
                gap-3
                lg:justify-start
              ">

                <svg
                  className="
                    h-4
                    w-4
                    shrink-0
                    text-amber-400
                    transition-transform
                    group-hover:scale-110
                  "
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                  />
                </svg>

                <span dir="ltr">
                  ۰۵۱-۳۷۲۵۶۴۷
                </span>

              </li>

              {/* Address */}

              <li className="
                flex
                items-center
                justify-center
                gap-3
                lg:justify-start
              ">

                <svg
                  className="h-4 w-4 shrink-0 text-amber-400"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                  />

                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                  />
                </svg>

                <span>
                  مشهد، خیابان سعدی، پلاک ۱۲۳
                </span>

              </li>

              {/* Email */}

              <li className="
                flex
                items-center
                justify-center
                gap-3
                lg:justify-start
              ">

                <svg
                  className="h-4 w-4 shrink-0 text-amber-400"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                  />
                </svg>

                <span
                  dir="ltr"
                  className="break-all"
                >
                  info@varzeshi.com
                </span>

              </li>

            </ul>

            {/* Newsletter */}

            <div className="
              mt-6
              w-full
              max-w-md
              lg:max-w-xs
            ">

              <p className="
                mb-2.5
                flex
                items-center
                justify-center
                gap-1.5
                text-xs
                text-gray-400
                lg:justify-start
              ">
                <span>📧</span>
                عضویت در خبرنامه
              </p>

              <form
                onSubmit={handleNewsletterSubmit}
              >

                <div className="
                  flex
                  flex-col
                  gap-2
                  sm:flex-row
                  lg:flex-row
                ">

                  <input
                    type="email"
                    placeholder="ایمیل خود را وارد کنید"
                    value={newsletterEmail}
                    onChange={(e) =>
                      setNewsletterEmail(e.target.value)
                    }
                    className="
                      min-w-0
                      flex-1
                      rounded-xl
                      border
                      border-gray-700/60
                      bg-gray-800/60
                      px-3.5
                      py-2.5
                      text-xs
                      text-white
                      outline-none
                      transition-all
                      placeholder:text-gray-600
                      focus:border-amber-400
                      focus:ring-2
                      focus:ring-amber-400/20
                      sm:text-sm
                      lg:rounded-l-lg
                      lg:rounded-r-none
                    "
                    dir="ltr"
                  />

                  <button
                    type="submit"
                    className="
                      shrink-0
                      rounded-xl
                      bg-gradient-to-r
                      from-amber-400
                      to-amber-500
                      px-5
                      py-2.5
                      text-xs
                      font-bold
                      text-black
                      transition-all
                      duration-300
                      hover:-translate-y-0.5
                      hover:shadow-lg
                      hover:shadow-amber-500/20
                      active:scale-95
                      sm:text-sm
                      lg:rounded-l-none
                      lg:rounded-r-lg
                    "
                  >
                    ثبت
                  </button>

                </div>

                {newsletterStatus && (
                  <p
                    className={`
                      mt-2
                      rounded-lg
                      bg-black/30
                      px-3
                      py-1.5
                      text-xs
                      ${
                        newsletterStatus.type === 'success'
                          ? 'text-green-400'
                          : 'text-red-400'
                      }
                    `}
                  >
                    {newsletterStatus.message}
                  </p>
                )}

              </form>

            </div>

          </div>
        </div>

        {/* =====================================================
            BOTTOM BAR
        ====================================================== */}

        <div className="
          mt-10
          flex
          flex-col-reverse
          items-center
          gap-4
          border-t
          border-gray-800/50
          pt-6
          text-center
          sm:flex-row
          sm:justify-between
          sm:text-right
          lg:mt-12
        ">

          <p className="
            text-[10px]
            leading-5
            text-gray-500
            sm:text-xs
            md:text-sm
          ">
            &copy; {currentYear} فروشگاه ورزشی ولیعصر.
            تمامی حقوق محفوظ است.
          </p>

          <div className="
            flex
            items-center
            gap-3
            text-[10px]
            text-gray-600
            sm:gap-4
            sm:text-xs
          ">

            <span className="cursor-pointer transition-colors hover:text-gray-400">
              حریم خصوصی
            </span>

            <span className="h-3.5 w-px bg-gray-700" />

            <span className="cursor-pointer transition-colors hover:text-gray-400">
              شرایط استفاده
            </span>

          </div>

        </div>

      </div>
    </footer>
  );
};

export default Footer;