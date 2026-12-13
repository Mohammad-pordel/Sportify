'use client';

import React from 'react';
import { ShieldCheck, Truck, CreditCard, RotateCcw } from 'lucide-react';

const TRUST_ITEMS = [
  { label: 'ضمانت اصالت کالا', Icon: ShieldCheck },
  { label: 'ارسال سریع', Icon: Truck },
  { label: 'پرداخت امن', Icon: CreditCard },
  { label: '۷ روز ضمانت بازگشت', Icon: RotateCcw },
];

const TrustIndicators: React.FC = () => {
  return (
    <div className="grid grid-cols-2 gap-2.5 pt-4 border-t border-white/[0.08]">
      {TRUST_ITEMS.map(({ label, Icon }) => (
        <div
          key={label}
          className="flex items-center gap-2 text-xs sm:text-[13px] text-slate-400"
        >
          <Icon className="w-4 h-4 text-gold-400 shrink-0" strokeWidth={1.75} aria-hidden="true" />
          <span className="leading-snug">{label}</span>
        </div>
      ))}
    </div>
  );
};

export default TrustIndicators;
