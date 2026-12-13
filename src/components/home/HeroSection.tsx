'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import {
  motion,
  MotionConfig,
  useReducedMotion,
  useScroll,
  useTransform,
  useMotionValueEvent,
} from 'framer-motion';
import './HeroSection.css';

const STAGES = [
  { id: '1', label: '۱ · انرژی', target: 0.05 },
  { id: '2', label: '۲ · حرکت', target: 0.48 },
  { id: '3', label: '۳ · عملکرد', target: 0.9 },
];

const HeroSection: React.FC = () => {
  const trackRef = useRef<HTMLElement>(null);
  const lastStageRef = useRef('1');
  const shouldReduceMotion = useReducedMotion();
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 767px)');
    const update = () => setIsMobile(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ['start start', 'end end'],
  });

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    if (!trackRef.current) return;
    const next = latest < 0.33 ? '1' : latest < 0.66 ? '2' : '3';
    if (next !== lastStageRef.current) {
      lastStageRef.current = next;
      trackRef.current.dataset.stage = next;
    }
  });

  const jumpToStage = (target: number) => {
    const track = trackRef.current;
    if (!track) return;
    const rect = track.getBoundingClientRect();
    const top = rect.top + window.scrollY;
    const dist = Math.max(0, track.offsetHeight - window.innerHeight);
    window.scrollTo({ top: top + dist * target, behavior: 'smooth' });
  };

  /* ---------------- Layer 1: Independent Background Parallax & Lighting ---------------- */
  const bgGridX = useTransform(scrollYProgress, [0, 1], isMobile ? ['0%', '-2%'] : ['2%', '-10%']);
  const bgGridY = useTransform(scrollYProgress, [0, 1], isMobile ? ['0%', '-3%'] : ['0%', '-5%']);

  const amberX = useTransform(
    scrollYProgress,
    [0, 0.35, 0.68, 1],
    isMobile ? ['-4%', '2%', '6%', '0%'] : ['-12%', '4%', '18%', '-4%']
  );
  const amberY = useTransform(scrollYProgress, [0, 0.5, 1], ['5%', '-6%', '2%']);
  const amberOpacity = useTransform(scrollYProgress, [0, 0.22, 0.5, 0.72, 1], [0.8, 1, 0.5, 0.35, 0.2]);

  const navyX = useTransform(scrollYProgress, [0, 0.5, 1], isMobile ? ['3%', '-3%', '-6%'] : ['10%', '-8%', '-16%']);
  const navyOpacity = useTransform(scrollYProgress, [0.12, 0.45, 0.7, 1], [0.25, 0.95, 0.75, 0.35]);

  const diagBandRotate = useTransform(scrollYProgress, [0.24, 0.48, 0.7], [-14, -8, -3]);
  const diagBandX = useTransform(scrollYProgress, [0.24, 0.48, 0.7], ['-16%', '0%', '14%']);
  const diagBandOp = useTransform(scrollYProgress, [0.24, 0.36, 0.58, 0.68], [0, 1, 1, 0]);

  const productSpotOpacity = useTransform(scrollYProgress, [0.58, 0.76, 1], [0, 0.95, 1]);
  const productSpotX = useTransform(scrollYProgress, [0.58, 0.82, 1], isMobile ? ['4%', '0%', '0%'] : ['12%', '0%', '-3%']);
  const productSpotY = useTransform(scrollYProgress, [0.58, 0.82, 1], isMobile ? ['5%', '0%', '-2%'] : ['0%', '0%', '0%']);

  const wm1X = useTransform(scrollYProgress, [0, 0.35], isMobile ? ['3vw', '-5vw'] : ['6vw', '-12vw']);
  const wm1Y = useTransform(scrollYProgress, [0, 0.35], isMobile ? ['-3vh', '4vh'] : ['0vh', '0vh']);
  const wm1Op = useTransform(scrollYProgress, [0, 0.22, 0.33], [0.9, 1, 0]);

  const wm2X = useTransform(scrollYProgress, [0.27, 0.67], isMobile ? ['-6vw', '6vw'] : ['-14vw', '12vw']);
  const wm2Y = useTransform(scrollYProgress, [0.27, 0.67], isMobile ? ['3vh', '-4vh'] : ['0vh', '0vh']);
  const wm2Op = useTransform(scrollYProgress, [0.28, 0.38, 0.57, 0.66], [0, 1, 1, 0]);

  const wm3X = useTransform(scrollYProgress, [0.62, 1], isMobile ? ['4vw', '-3vw'] : ['10vw', '-6vw']);
  const wm3Op = useTransform(scrollYProgress, [0.63, 0.76, 1], [0, 1, 0.95]);

  /* ---------------- Scene 1: ENERGY ---------------- */
  const ath1X = useTransform(
    scrollYProgress,
    [0, 0.16, 0.28, 0.37],
    isMobile ? ['-5vw', '0vw', '2vw', '6vw'] : ['-20vw', '-1vw', '7vw', '18vw']
  );
  const ath1Y = useTransform(
    scrollYProgress,
    [0, 0.16, 0.36],
    isMobile ? ['7vh', '0vh', '-5vh'] : ['3vh', '0vh', '-2vh']
  );
  const ath1Opacity = useTransform(scrollYProgress, [0, 0.06, 0.26, 0.35], [0.88, 1, 1, 0]);
  const ath1Scale = useTransform(
    scrollYProgress,
    [0, 0.25, 0.37],
    isMobile ? [1, 1, 1.01] : [0.97, 1, 1.02]
  );

  const gfx1X = useTransform(scrollYProgress, [0, 0.35], ['-8vw', '20vw']);
  const gfx1Opacity = useTransform(scrollYProgress, [0, 0.22, 0.34], [0.9, 1, 0]);

  const s1EyebrowX = useTransform(scrollYProgress, [0, 0.14, 0.23, 0.31], isMobile ? [0, 0, 0, 20] : [16, 0, 0, -28]);
  const s1EyebrowOp = useTransform(scrollYProgress, [0, 0.22, 0.3], [1, 1, 0]);

  const s1Line1Y = useTransform(scrollYProgress, [0, 0.16, 0.24, 0.32], isMobile ? [0, 0, 0, -22] : [10, 0, 0, -34]);
  const s1Line1Op = useTransform(scrollYProgress, [0, 0.23, 0.32], [1, 1, 0]);

  const s1Line2X = useTransform(scrollYProgress, [0, 0.18, 0.26, 0.34], isMobile ? [0, 0, 0, 24] : [18, 0, -4, -36]);
  const s1Line2Op = useTransform(scrollYProgress, [0, 0.25, 0.34], [1, 1, 0]);

  const s1SubY = useTransform(scrollYProgress, [0, 0.18, 0.27, 0.35], isMobile ? [0, 0, 0, -18] : [18, 0, 0, -22]);
  const s1SubOp = useTransform(scrollYProgress, [0, 0.26, 0.35], [0.95, 1, 0]);

  const fg1X = useTransform(scrollYProgress, [0, 0.34], ['0vw', '-9vw']);
  const fg1Op = useTransform(scrollYProgress, [0, 0.22, 0.33], [0.9, 1, 0]);

  /* ---------------- Scene 2: MOVEMENT ---------------- */
  const ath2X = useTransform(
    scrollYProgress,
    [0.26, 0.42, 0.56, 0.67],
    isMobile ? ['-7vw', '0vw', '3vw', '8vw'] : ['-20vw', '3vw', '13vw', '28vw']
  );
  const ath2Y = useTransform(
    scrollYProgress,
    [0.26, 0.45, 0.67],
    isMobile ? ['9vh', '0vh', '-7vh'] : ['3vh', '-2vh', '-5vh']
  );
  const ath2Opacity = useTransform(scrollYProgress, [0.26, 0.34, 0.56, 0.65], [0, 1, 1, 0]);

  const trailFastX = useTransform(
    scrollYProgress,
    [0.27, 0.48, 0.66],
    isMobile ? ['-14vw', '0vw', '14vw'] : ['-38vw', '4vw', '40vw']
  );
  const trailFastY = useTransform(
    scrollYProgress,
    [0.27, 0.48, 0.66],
    isMobile ? ['6vh', '0vh', '-6vh'] : ['0vh', '0vh', '0vh']
  );
  const trailMedX = useTransform(scrollYProgress, [0.27, 0.48, 0.66], ['-20vw', '0vw', '22vw']);
  const trailOp = useTransform(scrollYProgress, [0.27, 0.36, 0.56, 0.65], [0, 1, 1, 0]);

  const arcScaleX = useTransform(scrollYProgress, [0.3, 0.46, 0.62], [0.25, 1, 0.5]);

  const s2EyebrowX = useTransform(scrollYProgress, [0.29, 0.37, 0.56, 0.63], isMobile ? [24, 0, 0, -24] : [-42, 0, 0, -32]);
  const s2EyebrowOp = useTransform(scrollYProgress, [0.29, 0.37, 0.56, 0.63], [0, 1, 1, 0]);

  const s2Line1Y = useTransform(scrollYProgress, [0.31, 0.39, 0.58, 0.65], [34, 0, 0, -24]);
  const s2Line1Op = useTransform(scrollYProgress, [0.31, 0.39, 0.58, 0.65], [0, 1, 1, 0]);

  const s2Line2X = useTransform(scrollYProgress, [0.33, 0.42, 0.59, 0.66], isMobile ? [28, 0, 0, -26] : [-32, 0, 6, 36]);
  const s2Line2Op = useTransform(scrollYProgress, [0.33, 0.42, 0.59, 0.66], [0, 1, 1, 0]);

  const s2SubY = useTransform(scrollYProgress, [0.35, 0.44, 0.6, 0.67], [28, 0, 0, -20]);
  const s2SubOp = useTransform(scrollYProgress, [0.35, 0.44, 0.6, 0.67], [0, 1, 1, 0]);

  const fg2X = useTransform(scrollYProgress, [0.3, 0.65], ['12vw', '-14vw']);
  const fg2Op = useTransform(scrollYProgress, [0.31, 0.4, 0.58, 0.65], [0, 1, 1, 0]);

  /* ---------------- Scene 3: PERFORMANCE ---------------- */
  const prodX = useTransform(
    scrollYProgress,
    [0.62, 0.79, 0.9, 1],
    isMobile ? ['5vw', '0vw', '0vw', '0vw'] : ['26vw', '0vw', '-1.5vw', '0vw']
  );
  const prodY = useTransform(
    scrollYProgress,
    [0.62, 0.79, 0.89, 1],
    isMobile ? ['11vh', '0vh', '-1.5vh', '0vh'] : ['12vh', '0vh', '-2.2vh', '0.5vh']
  );
  const prodRotate = useTransform(
    scrollYProgress,
    [0.62, 0.79, 0.9, 1],
    isMobile ? [4, 0, -1, 0] : [8, 0, -1.5, 0.5]
  );
  const prodOpacity = useTransform(scrollYProgress, [0.63, 0.74, 1], [0, 1, 1]);

  const ringX = useTransform(scrollYProgress, [0.62, 0.8, 1], ['14vw', '0vw', '-1vw']);
  const ringRotate = useTransform(scrollYProgress, [0.62, 1], [-16, 6]);
  const ringOp = useTransform(scrollYProgress, [0.62, 0.76, 1], [0, 0.95, 1]);

  const spec1Clip = useTransform(scrollYProgress, [0.7, 0.8], ['inset(0% 100% 0% 0%)', 'inset(0% 0% 0% 0%)']);
  const spec2Clip = useTransform(scrollYProgress, [0.73, 0.83], ['inset(0% 100% 0% 0%)', 'inset(0% 0% 0% 0%)']);
  const spec3Clip = useTransform(scrollYProgress, [0.76, 0.86], ['inset(0% 100% 0% 0%)', 'inset(0% 0% 0% 0%)']);
  const maskOp = useTransform(scrollYProgress, [0.7, 0.8], [0, 1]);

  const s3EyebrowX = useTransform(scrollYProgress, [0.64, 0.73], isMobile ? [20, 0] : [-28, 0]);
  const s3EyebrowOp = useTransform(scrollYProgress, [0.64, 0.73], [0, 1]);

  const s3Line1Y = useTransform(scrollYProgress, [0.67, 0.76], [34, 0]);
  const s3Line1Op = useTransform(scrollYProgress, [0.67, 0.76], [0, 1]);

  const s3Line2Clip = useTransform(scrollYProgress, [0.7, 0.8], ['inset(0% 0% 0% 100%)', 'inset(0% 0% 0% 0%)']);
  const s3Line2X = useTransform(scrollYProgress, [0.7, 0.8], [18, 0]);
  const s3Line2Op = useTransform(scrollYProgress, [0.7, 0.79], [0, 1]);

  const s3SubY = useTransform(scrollYProgress, [0.73, 0.82], [24, 0]);
  const s3SubOp = useTransform(scrollYProgress, [0.73, 0.82], [0, 1]);

  const s3CtaY = useTransform(scrollYProgress, [0.77, 0.88], [30, 0]);
  const s3CtaX = useTransform(scrollYProgress, [0.77, 0.88], isMobile ? [0, 0] : [20, 0]);
  const s3CtaScale = useTransform(scrollYProgress, [0.77, 0.88], [0.95, 1]);
  const s3CtaOp = useTransform(scrollYProgress, [0.77, 0.88], [0, 1]);

  const fg3X = useTransform(scrollYProgress, [0.65, 0.92], ['6vw', '0vw']);
  const fg3Op = useTransform(scrollYProgress, [0.66, 0.8], [0, 1]);

  const railScaleX = useTransform(scrollYProgress, [0, 1], [0.05, 1]);
  const scrollHintOp = useTransform(scrollYProgress, [0, 0.1], [0.9, 0]);

  const imgWidth = isMobile ? 600 : 1200;
  const imgHeight = isMobile ? 800 : 900;

  if (shouldReduceMotion) {
    return (
      <section
        ref={trackRef}
        dir="ltr"
        data-stage="3"
        aria-label="معرفی فروشگاه ورزشی ولیعصر"
        className="vs-story-track"
      >
        <div className="vs-story-sticky flex items-center">
          <div className="vs-bg-grid" aria-hidden="true" />
          <div className="vs-bg-product-spot" aria-hidden="true" />
          <div className="vs-reduced-motion-content relative z-10 max-w-[1360px] mx-auto px-6 md:px-10 pt-20 md:pt-24 pb-12 grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-10 items-center">
            <div className="flex justify-center">
              <picture>
                <source media="(max-width: 767px)" srcSet="/images/hero/product-mobile.webp" />
                <img
                  src="/images/hero/product-desktop.webp"
                  alt="تجهیزات ورزشی حرفه‌ای ولیعصر"
                  width={imgWidth}
                  height={imgHeight}
                  className="vs-subject-img max-w-lg"
                />
              </picture>
            </div>
            <div dir="rtl" className="text-right">
              <p className="text-xs font-bold text-amber-400 mb-3">۰۳ · عملکرد</p>
              <h1 className="text-3xl sm:text-5xl font-black text-white leading-[1.25] mb-4">
                برای بهترین عملکرد <span className="text-amber-400">آماده شو</span>
              </h1>
              <p className="text-slate-300 text-base md:text-lg mb-8 max-w-md leading-relaxed">
                انتخاب تجهیزات مناسب، شروع یک عملکرد بهتره.
              </p>
              <Link
                href="/products"
                className="inline-flex items-center justify-center bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-sm sm:text-base px-8 py-4 rounded-full min-h-[48px]"
              >
                ورود به فروشگاه
              </Link>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <MotionConfig reducedMotion="user">
      <section
        ref={trackRef}
        dir="ltr"
        data-stage="1"
        aria-label="معرفی فروشگاه ورزشی ولیعصر"
        className="vs-story-track"
      >
        <div className="vs-story-sticky">
          <motion.div className="vs-bg-grid" style={{ x: bgGridX, y: bgGridY }} aria-hidden="true" />
          <motion.div className="vs-bg-amber-wash" style={{ x: amberX, y: amberY, opacity: amberOpacity }} aria-hidden="true" />
          <motion.div className="vs-bg-navy-wash" style={{ x: navyX, opacity: navyOpacity }} aria-hidden="true" />
          <motion.div
            className="vs-bg-diagonal-band hidden md:block"
            style={{ rotate: diagBandRotate, x: diagBandX, opacity: diagBandOp }}
            aria-hidden="true"
          />
          <motion.div className="vs-bg-product-spot" style={{ x: productSpotX, y: productSpotY, opacity: productSpotOpacity }} aria-hidden="true" />

          <motion.div className="vs-bg-watermark" style={{ x: wm1X, y: wm1Y, opacity: wm1Op }} aria-hidden="true">
            ENERGY
          </motion.div>
          <motion.div className="vs-bg-watermark" style={{ x: wm2X, y: wm2Y, opacity: wm2Op }} aria-hidden="true">
            MOVEMENT
          </motion.div>
          <motion.div className="vs-bg-watermark" style={{ x: wm3X, opacity: wm3Op }} aria-hidden="true">
            PERFORMANCE
          </motion.div>

          {/* Scene 1 Subject */}
          <motion.div className="vs-subject-layer" style={{ x: ath1X, y: ath1Y, opacity: ath1Opacity, scale: ath1Scale }} aria-hidden="true">
            <picture className="w-full flex justify-center md:justify-start">
              <source media="(max-width: 767px)" srcSet="/images/hero/athlete-mobile.webp" />
              <img
                src="/images/hero/athlete-desktop.webp"
                alt="ورزشکار حرفه‌ای در لحظه آغاز حرکت"
                width={imgWidth}
                height={imgHeight}
                fetchPriority="high"
                decoding="async"
                className="vs-subject-img vs-subject-athlete"
              />
            </picture>
          </motion.div>

          {/* Scene 2 Subject */}
          <motion.div className="vs-subject-layer" style={{ x: ath2X, y: ath2Y, opacity: ath2Opacity }} aria-hidden="true">
            <picture className="w-full flex justify-center">
              <source media="(max-width: 767px)" srcSet="/images/hero/motion-mobile.webp" />
              <img
                src="/images/hero/motion-desktop.webp"
                alt="ورزشکار در حال دویدن پرسرعت"
                width={imgWidth}
                height={imgHeight}
                loading="eager"
                decoding="async"
                className="vs-subject-img vs-subject-motion"
              />
            </picture>
          </motion.div>

          {/* Scene 3 Subject */}
          <motion.div className="vs-subject-layer" style={{ x: prodX, y: prodY, rotate: prodRotate, opacity: prodOpacity }} aria-hidden="true">
            <picture className="w-full flex justify-center md:justify-start">
              <source media="(max-width: 767px)" srcSet="/images/hero/product-mobile.webp" />
              <img
                src="/images/hero/product-desktop.webp"
                alt="کفش ورزشی حرفه‌ای ولیعصر"
                width={imgWidth}
                height={imgHeight}
                loading="eager"
                decoding="async"
                className="vs-subject-img vs-subject-product"
              />
            </picture>
          </motion.div>

          {/* Scene 1 Motion Graphics */}
          <motion.div
            className="vs-graphics-layer hidden md:flex items-center justify-center"
            style={{ x: gfx1X, opacity: gfx1Opacity }}
            aria-hidden="true"
          >
            <svg className="w-full h-full max-w-[1440px]" viewBox="0 0 1440 900" fill="none">
              <line x1="60" y1="675" x2="640" y2="675" stroke="#facc5c" strokeOpacity="0.4" strokeWidth="1.5" />
              <line x1="120" y1="696" x2="480" y2="696" stroke="#94a3b8" strokeOpacity="0.25" strokeWidth="1" />
              <circle cx="340" cy="480" r="245" stroke="#facc5c" strokeOpacity="0.14" strokeDasharray="4 10" strokeWidth="1.2" />
            </svg>
          </motion.div>

          {/* Scene 2 Motion Graphics */}
          <motion.div className="vs-graphics-layer flex items-center justify-center" style={{ opacity: trailOp }} aria-hidden="true">
            <motion.svg style={{ x: trailFastX, y: trailFastY }} className="absolute inset-0 w-full h-full max-w-[1440px] mx-auto" viewBox="0 0 1440 900" fill="none">
              <line x1="40" y1="530" x2="820" y2="260" stroke="#facc5c" strokeOpacity="0.6" strokeWidth="2.5" />
              <line x1="140" y1="620" x2="1040" y2="300" stroke="#facc5c" strokeOpacity="0.32" strokeWidth="1.5" />
              <line x1="220" y1="410" x2="860" y2="190" stroke="#e2e8f0" strokeOpacity="0.28" strokeWidth="1.2" />
              <polygon points="840,248 860,256 842,268" fill="#facc5c" fillOpacity="0.55" />
            </motion.svg>

            <motion.svg
              style={{ x: trailMedX, scaleX: arcScaleX }}
              className="hidden md:block absolute inset-0 w-full h-full max-w-[1440px] mx-auto"
              viewBox="0 0 1440 900"
              fill="none"
            >
              <path d="M90 660 Q 620 330 1350 395" stroke="#facc5c" strokeOpacity="0.38" strokeWidth="2" strokeDasharray="10 12" />
              <path d="M180 725 Q 700 430 1300 500" stroke="#38bdf8" strokeOpacity="0.24" strokeWidth="1.4" />
            </motion.svg>
          </motion.div>

          {/* Scene 3 Graphics */}
          <motion.div className="vs-graphics-layer" style={{ opacity: ringOp }} aria-hidden="true">
            <motion.div style={{ x: ringX, rotate: ringRotate }} className="hidden md:flex absolute inset-y-0 left-[6vw] items-center justify-center">
              <div className="w-[460px] h-[460px] rounded-full border border-amber-400/25 flex items-center justify-center">
                <div className="w-[380px] h-[380px] rounded-full border border-dashed border-slate-400/30" />
              </div>
            </motion.div>

            <motion.div dir="rtl" style={{ opacity: maskOp }} className="hidden lg:flex absolute bottom-24 left-[7vw] gap-3">
              <motion.div style={{ clipPath: spec1Clip }} className="vs-spec-badge text-right">
                <span className="block text-[10px] text-amber-400 font-bold">نیروی پیشران</span>
                <span className="text-xs text-slate-200 font-semibold">صفحه کربن مهندسی‌شده</span>
              </motion.div>
              <motion.div style={{ clipPath: spec2Clip }} className="vs-spec-badge text-right">
                <span className="block text-[10px] text-amber-400 font-bold">رویه تنفس‌پذیر</span>
                <span className="text-xs text-slate-200 font-semibold">بافت فوق‌سبک ورزشی</span>
              </motion.div>
              <motion.div style={{ clipPath: spec3Clip }} className="vs-spec-badge text-right">
                <span className="block text-[10px] text-amber-400 font-bold">چسبندگی بالا</span>
                <span className="text-xs text-slate-200 font-semibold">مناسب انواع سطوح تمرینی</span>
              </motion.div>
            </motion.div>
          </motion.div>

          {/* Typography */}
          <div className="vs-typo-stage">
            <div dir="rtl" className="vs-typo-panel vs-typo-right vs-scene1-interactive text-right">
              <motion.div style={{ x: s1EyebrowX, opacity: s1EyebrowOp }} />
              <h1 className="vs-hero-title text-2xl sm:text-5xl lg:text-6xl font-extrabold md:font-black text-white leading-[1.25] md:leading-[1.2] mb-2 md:mb-5">
                <motion.span style={{ y: s1Line1Y, opacity: s1Line1Op }} className="block">
                  انرژی خودت رو
                </motion.span>
                <motion.span style={{ x: s1Line2X, opacity: s1Line2Op }} className="block text-amber-400 mt-1.5 md:mt-2.5">
                  آزاد کن
                </motion.span>
              </h1>
              <motion.p style={{ y: s1SubY, opacity: s1SubOp }} className="vs-hero-desc text-slate-200/90 text-[13px] sm:text-lg lg:text-xl leading-relaxed max-w-md">
                هر مسیر بزرگی با یک حرکت شروع می‌شه.
              </motion.p>
            </div>

            <div dir="rtl" className="vs-typo-panel vs-typo-left vs-scene2-interactive text-right">
              <motion.div style={{ x: s2EyebrowX, opacity: s2EyebrowOp }} />
              <h2 className="vs-hero-title text-2xl sm:text-5xl lg:text-6xl font-extrabold md:font-black text-white leading-[1.25] md:leading-[1.2] mb-2 md:mb-5">
                <motion.span style={{ y: s2Line1Y, opacity: s2Line1Op }} className="block">
                  فراتر از محدودیت‌ها
                </motion.span>
                <motion.span style={{ x: s2Line2X, opacity: s2Line2Op }} className="block text-amber-400 mt-1 md:mt-1.5">
                  حرکت کن
                </motion.span>
              </h2>
              <motion.p style={{ y: s2SubY, opacity: s2SubOp }} className="vs-hero-desc text-slate-200/90 text-[13px] sm:text-lg lg:text-xl leading-relaxed max-w-md">
                سریع‌تر حرکت کن، قوی‌تر ادامه بده.
              </motion.p>
            </div>

            <div dir="rtl" className="vs-typo-panel vs-typo-right vs-scene3-interactive text-right">
              <motion.div style={{ x: s3EyebrowX, opacity: s3EyebrowOp }} />
              <h2 className="vs-hero-title text-2xl sm:text-5xl lg:text-6xl font-extrabold md:font-black text-white leading-[1.25] md:leading-[1.2] mb-2 md:mb-5">
                <motion.span style={{ y: s3Line1Y, opacity: s3Line1Op }} className="block">
                  برای بهترین عملکرد
                </motion.span>
                <motion.span
                  style={{ clipPath: s3Line2Clip, x: s3Line2X, opacity: s3Line2Op }}
                  className="block text-amber-400 mt-1 md:mt-1.5"
                >
                  آماده شو
                </motion.span>
              </h2>
              <motion.p style={{ y: s3SubY, opacity: s3SubOp }} className="vs-hero-desc text-slate-200/90 text-[13px] sm:text-lg lg:text-xl leading-relaxed max-w-md mb-3.5 md:mb-8">
                انتخاب تجهیزات مناسب، شروع یک عملکرد بهتره.
              </motion.p>
              <motion.div style={{ x: s3CtaX, y: s3CtaY, scale: s3CtaScale, opacity: s3CtaOp }} className="flex justify-start">
                <Link
                  href="/products"
                  className="inline-flex items-center justify-center bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-[13px] sm:text-base px-6 py-2.5 sm:px-9 sm:py-4 rounded-full min-h-[42px] sm:min-h-[48px] transition-transform duration-200 hover:scale-[1.03] active:scale-[0.98]"
                >
                  ورود به فروشگاه
                </Link>
              </motion.div>
            </div>
          </div>

          <motion.div
            style={{ x: fg1X, opacity: fg1Op }}
            className="hidden lg:flex pointer-events-none absolute top-24 left-10 items-center gap-3 text-[11px] font-mono tracking-[0.26em] text-slate-400"
            aria-hidden="true"
          >
            <span className="h-px w-10 bg-amber-400/60" />
            <span>VALIASPORT // ENERGY</span>
          </motion.div>

          <motion.div
            style={{ x: fg2X, opacity: fg2Op }}
            className="hidden lg:flex pointer-events-none absolute bottom-24 right-10 items-center gap-3 text-[11px] font-mono tracking-[0.26em] text-slate-400"
            aria-hidden="true"
          >
            <span>VALIASPORT // MOVEMENT</span>
            <span className="h-px w-12 bg-amber-400/60" />
          </motion.div>

          <motion.div
            style={{ x: fg3X, opacity: fg3Op }}
            className="hidden lg:flex pointer-events-none absolute top-24 left-10 items-center gap-3 text-[11px] font-mono tracking-[0.26em] text-slate-400"
            aria-hidden="true"
          >
            <span className="h-px w-10 bg-amber-400/60" />
            <span>VALIASPORT // PERFORMANCE</span>
          </motion.div>

          <div dir="rtl" className="vs-rail">
            <div className="flex items-center justify-between sm:justify-start gap-4 sm:gap-7">
              {STAGES.map((stage) => (
                <button
                  key={stage.id}
                  type="button"
                  data-target={stage.id}
                  onClick={() => jumpToStage(stage.target)}
                  className="vs-rail-btn"
                >
                  <span className="vs-rail-dot" />
                  <span>{stage.label}</span>
                </button>
              ))}
            </div>

            <div className="flex items-center gap-4">
              <motion.span style={{ opacity: scrollHintOp }} className="text-xs text-slate-300/80 hidden sm:inline">
                اسکرول کنید ↓
              </motion.span>
              <div className="vs-rail-bar-track" aria-hidden="true">
                <motion.div className="vs-rail-bar-fill" style={{ scaleX: railScaleX }} />
              </div>
            </div>
          </div>
        </div>
      </section>
    </MotionConfig>
  );
};

export default HeroSection;
