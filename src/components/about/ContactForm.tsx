'use client';

import React, { useState } from 'react';
import { Send, CheckCircle2, MessageSquare } from 'lucide-react';

export default function ContactForm() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !message.trim()) return;
    setSubmitted(true);
    setName('');
    setEmail('');
    setSubject('');
    setMessage('');
  };

  return (
    <div className="rounded-2xl border border-white/[0.08] bg-[#17263A]/85 p-5 shadow-2xl backdrop-blur-sm sm:p-7 lg:p-8">
      <div className="mb-6 flex items-center gap-3.5 sm:mb-7">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#FFC83D]/15 text-[#FFC83D] ring-1 ring-[#FFC83D]/30 sm:h-12 sm:w-12">
          <MessageSquare className="h-5 w-5 sm:h-6 sm:w-6" />
        </div>
        <div>
          <h2 className="text-lg font-bold text-white sm:text-xl">ارسال پیام</h2>
          <p className="text-xs text-slate-400 sm:text-sm">همین حالا نظرات و سوالات خود را بنویسید</p>
        </div>
      </div>

      {submitted ? (
        <div className="flex flex-col items-center justify-center rounded-2xl border border-emerald-500/20 bg-emerald-500/10 px-4 py-10 text-center">
          <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-emerald-500/20 text-emerald-400">
            <CheckCircle2 className="h-6 w-6" />
          </div>
          <h3 className="mb-1.5 text-base font-bold text-white sm:text-lg">
            پیام شما با موفقیت ثبت شد
          </h3>
          <p className="mb-5 max-w-sm text-xs leading-relaxed text-slate-300 sm:text-sm">
            کارشناسان فروشگاه ورزشی ولیعصر در کوتاه‌ترین زمان ممکن با شما تماس خواهند گرفت.
          </p>
          <button
            type="button"
            onClick={() => setSubmitted(false)}
            className="rounded-xl bg-[#FFC83D] px-5 py-2.5 text-xs font-semibold text-[#0B1220] transition-colors hover:bg-[#fbd679] sm:text-sm"
          >
            ارسال پیام جدید
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-5">
          <div>
            <label
              htmlFor="contact-name"
              className="mb-1.5 block text-xs font-medium text-slate-300 sm:text-sm"
            >
              نام و نام خانوادگی
            </label>
            <input
              id="contact-name"
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="مثال: علی رضایی"
              dir="rtl"
              className="w-full rounded-xl border border-white/[0.08] bg-[#0B1220]/70 px-4 py-2.5 text-sm text-white placeholder:text-slate-500 transition-colors focus:border-[#FFC83D]/60 focus:outline-none focus:ring-2 focus:ring-[#FFC83D]/20 sm:py-3"
            />
          </div>

          <div>
            <label
              htmlFor="contact-email"
              className="mb-1.5 block text-xs font-medium text-slate-300 sm:text-sm"
            >
              آدرس ایمیل
            </label>
            <input
              id="contact-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="example@email.com"
              dir="ltr"
              className="w-full rounded-xl border border-white/[0.08] bg-[#0B1220]/70 px-4 py-2.5 text-sm text-white placeholder:text-slate-500 transition-colors focus:border-[#FFC83D]/60 focus:outline-none focus:ring-2 focus:ring-[#FFC83D]/20 sm:py-3"
            />
          </div>

          <div>
            <label
              htmlFor="contact-subject"
              className="mb-1.5 block text-xs font-medium text-slate-300 sm:text-sm"
            >
              موضوع
            </label>
            <input
              id="contact-subject"
              type="text"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              placeholder="چطور می‌تونیم کمکتون کنیم؟"
              dir="rtl"
              className="w-full rounded-xl border border-white/[0.08] bg-[#0B1220]/70 px-4 py-2.5 text-sm text-white placeholder:text-slate-500 transition-colors focus:border-[#FFC83D]/60 focus:outline-none focus:ring-2 focus:ring-[#FFC83D]/20 sm:py-3"
            />
          </div>

          <div>
            <label
              htmlFor="contact-message"
              className="mb-1.5 block text-xs font-medium text-slate-300 sm:text-sm"
            >
              پیام شما
            </label>
            <textarea
              id="contact-message"
              rows={4}
              required
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="متن پیام خود را بنویسید..."
              dir="rtl"
              className="min-h-[120px] w-full resize-none rounded-xl border border-white/[0.08] bg-[#0B1220]/70 px-4 py-2.5 text-sm text-white placeholder:text-slate-500 transition-colors focus:border-[#FFC83D]/60 focus:outline-none focus:ring-2 focus:ring-[#FFC83D]/20 sm:py-3"
            />
          </div>

          <button
            type="submit"
            className="group flex w-full items-center justify-center gap-2 rounded-xl bg-[#FFC83D] py-3 text-sm font-bold text-[#0B1220] shadow-lg shadow-[#FFC83D]/15 transition-all hover:bg-[#fbd679] active:scale-[0.99] sm:py-3.5 sm:text-base"
          >
            <span>ارسال پیام</span>
            <Send className="h-4 w-4 transition-transform duration-200 group-hover:-translate-x-1" />
          </button>
        </form>
      )}
    </div>
  );
}
